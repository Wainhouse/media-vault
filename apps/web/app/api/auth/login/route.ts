import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  try {
    const res = await fetch("http://localhost:4000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const { error } = await res.json();
      return NextResponse.json({ error }, { status: res.status });
    }

    const { token } = await res.json();

    // Optionally set the token in a cookie
    // cookies().set("token", token, { httpOnly: true });
    console.log("TAG: token", token);
    return NextResponse.json({ token });
  } catch (err) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
