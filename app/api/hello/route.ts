import { NextResponse } from "next/server";
import { getRedis } from "@/lib/redis";

export async function GET(request: Request) {
  const redis = await getRedis();

  await redis.set("hello", "world");
  const value1 = await redis.get("hello");
  console.log("value1: " + value1);

  const value2 = await redis.get("key");
  console.log("value2: " + value2);

  const value3 = await redis.get("test");
  console.log("value3: " + value3);

  return NextResponse.json({ message: "Hello from Next.js!" }, { status: 200 });
}

export async function POST(request: Request) {
  const body = await request.json();
  // Process the body, interact with a database, etc.
  return NextResponse.json(
    { message: `Received: ${body.name}` },
    { status: 201 },
  );
}
