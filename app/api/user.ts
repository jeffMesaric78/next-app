import "server-only";

import { query, query2 } from "@/lib/db";
import { revalidatePath } from "next/cache";
import crypto from "crypto";
import { getRedis } from "@/lib/redis";
import { cookies } from "next/headers";

///user will have a lot more, eg portal subdomain etc
export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  portal_id: string | null;
}

const COOKIE_SESSION_KEY = "session-id";
const SESSION_EXPIRATION_SECONDS = 60 * 60 * 24;
export interface SessionSchema {
  id: number;
  role: string;
}

export async function getCurrentUser(): Promise<
  SessionSchema | null | undefined
> {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(COOKIE_SESSION_KEY)?.value;

  if (sessionId) {
    const redis = await getRedis();

    const rawUser = await redis.get(`session:${sessionId}`);

    if (rawUser) {
      let user: SessionSchema | undefined;

      try {
        const data: unknown = JSON.parse(rawUser);
        user = data as SessionSchema;

        return user;
        ///then can use this to get more info from the db...
      } catch (error) {
        console.error("Failed to parse user data:", error);
        return null;
      }
    }
  }
}

export async function getUsers(): Promise<User[]> {
  try {
    //revalidatePath('/users'); // Re-fetches data for the /posts page

    const text = "SELECT * FROM user_account";
    const { rows } = await query2<User>(text);

    return rows;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user data.");
  }
}

export async function getUsers2(): Promise<User[]> {
  // Fetch data from your backend API
  // Use a full URL if calling an external API, or a relative path for internal API Routes
  const res = await fetch("http://localhost:8080/users", {
    // Next.js caches fetch requests by default.
    // Use { cache: 'no-store' } to opt out of caching and fetch on every request.
    // Use { next: { revalidate: 60 } } to revalidate the cache every 60 seconds.
  });

  if (!res.ok) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  const users: User[] = (await res.json()) as User[];
  return users;
}

export async function getUser(id: Number): Promise<User> {
  try {
    const { rows } = await query("SELECT * FROM user_account WHERE id = $1", [
      id,
    ]);

    return rows[0];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user data.");
  }
}

export async function checkUser(
  email: String,
  password: String,
): Promise<User> {
  try {
    const { rows } = await query(
      "SELECT * FROM user_account WHERE email = $1 and password = $2",
      [email, password],
    );

    return rows[0];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user data.");
  }
}

export async function checkEmail(email: String): Promise<Boolean> {
  try {
    const result = await query("SELECT * FROM user_account WHERE email = $1", [
      email,
    ]);

    if (result.rowCount && result.rowCount > 0) {
      return true;
    }

    return false;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user data.");
  }
}

export async function addUser(
  email: string,
  password: string,
  name: string,
  salt: string,
): Promise<number> {
  try {
    const result = await query(
      "insert into user_account (email,password,name,salt) values ($1,$2,$3,$4) RETURNING id",
      [email, password, name, salt],
    );

    console.log(result);

    if (result.rowCount && result.rowCount > 0) {
      return result.rows[0].id;
    }

    return -1;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user data.");
  }
}

export async function createUserSession(id: number) {
  const user = await getUser(id);
  const redis = await getRedis();

  const sessionId = crypto.randomBytes(512).toString("hex").normalize();

  const sessionInfo: SessionSchema = { id: user.id, role: user.role };

  await redis.set(`session:${sessionId}`, JSON.stringify(sessionInfo), {
    EX: SESSION_EXPIRATION_SECONDS,
  });

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_SESSION_KEY, sessionId, {
    secure: true,
    httpOnly: true,
    sameSite: "lax",
    expires: Date.now() + SESSION_EXPIRATION_SECONDS * 1000,
  });
}
