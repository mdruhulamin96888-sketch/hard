import { NextResponse } from "next/server";
import { users } from "@/lib/store";
import { verifyPassword, createSession } from "@/lib/auth";

export async function POST(req: Request) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const key = String(body.email ?? "").trim().toLowerCase();
  const password = body.password;

  if (!key || typeof password !== "string" || !password) {
    return NextResponse.json(
      { error: "Email or password is incorrect." },
      { status: 401 }
    );
  }

  let user = users.get(key);

  // Optional seeded administrator: set ADMIN_EMAIL and ADMIN_PASSWORD_HASH in .env.local
  const adminEmail = (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  if (
    !user &&
    adminEmail &&
    key === adminEmail &&
    process.env.ADMIN_PASSWORD_HASH
  ) {
    user = { email: key, passwordHash: process.env.ADMIN_PASSWORD_HASH };
    users.set(key, user);
  }

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return NextResponse.json(
      { error: "Email or password is incorrect." },
      { status: 401 }
    );
  }

  await createSession(key);
  return NextResponse.json({ ok: true });
}