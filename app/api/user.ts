import "server-only";

import { query, query2 } from "@/lib/db";
import { revalidatePath } from "next/cache";

///user will have a lot more, eg portal subdomain etc
export interface User {
  id: number;
  username: string;
  email: string;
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
  username: String,
  password: String,
): Promise<User> {
  try {
    const { rows } = await query(
      "SELECT * FROM user_account WHERE username = $1 and password = $2",
      [username, password],
    );

    return rows[0];
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error("Failed to fetch user data.");
  }
}
