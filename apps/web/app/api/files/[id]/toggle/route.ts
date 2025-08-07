import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const token = req.headers.get("authorization");

  if (!token) {
    return NextResponse.json({ error: "Missing auth token" }, { status: 401 });
  }

  try {
    // First, get the current file info to know current `isPrivate`
    const fileRes = await fetch(`http://localhost:4000/api/files`, {
      headers: {
        Authorization: token,
      },
    });

    const fileList = await fileRes.json();
    const file = fileList.find((f: any) => f.id === id);

    if (!file) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const toggledVisibility = !file.isPrivate;

    // Now send PATCH to update visibility
    const res = await fetch(`http://localhost:4000/api/files/${id}`, {
      method: "PATCH",
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isPrivate: toggledVisibility }),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Toggle error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
