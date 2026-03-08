import { NextResponse } from "next/server";

export async function GET(request: Request) {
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
