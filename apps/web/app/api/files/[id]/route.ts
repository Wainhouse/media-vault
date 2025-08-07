import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params;
  const token = req.headers.get("authorization");

  if (!token) {
    return NextResponse.json({ error: "Missing auth token" }, { status: 401 });
  }

  try {
    const res = await fetch(`http://localhost:4000/api/files/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: token,
      },
    });

    if (res.status === 204) {
      return NextResponse.json({ success: true });
    }

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Delete error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
