import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const authHeader = req.headers.get("authorization");

  const res = await fetch(
    `http://localhost:4000/api/files/${params.id}/download`,
    {
      headers: {
        Authorization: authHeader ?? "",
      },
    }
  );

  if (!res.ok) {
    const error = await res.json();
    return NextResponse.json(error, { status: res.status });
  }

  const { url } = await res.json();
  return NextResponse.json({ url });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  console.log("TAG: params", params);
  const token = req.headers.get("authorization");
  console.log("TAG: id", params.id);
  if (!token) {
    return NextResponse.json({ error: "Missing auth token" }, { status: 401 });
  }

  try {
    const res = await fetch(`http://localhost:4000/api/files/${params.id}`, {
      method: "DELETE",
      headers: {
        Authorization: token,
      },
    });
    console.log("TAG: res", res);
    const data = await res.json();
    console.log("TAG: data", data);
    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Delete error:", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
