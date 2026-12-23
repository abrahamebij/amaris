import { NextResponse } from "next/server";
import { clothsy } from "@/lib/server/clothsy";
import { verifyUser } from "@/lib/server/verify-user";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    if (!(await verifyUser(request)))
      return NextResponse.json({ error: "Sign in again." }, { status: 401 });
    const { id } = await params;
    const { status, resultUrl } = await clothsy(
      `/tryons/${encodeURIComponent(id)}`,
    );
    return NextResponse.json({ status, resultUrl });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Try-on failed.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
