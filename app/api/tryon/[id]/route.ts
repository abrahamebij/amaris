import { NextResponse } from "next/server";
import { clothsy } from "@/lib/server/clothsy";
import { copyToImgbb } from "@/lib/server/imgbb";
import { verifyUser } from "@/lib/server/verify-user";

// Avoids uploading the same result twice while this server instance is alive.
const copies = new Map<string, Promise<string>>();

async function permanentUrl(id: string, source: string) {
  let copy = copies.get(id);
  if (!copy) {
    copy = copyToImgbb(source);
    copies.set(id, copy);
  }
  try {
    return await copy;
  } catch (error) {
    // Still show the result; this link is temporary.
    copies.delete(id);
    console.error("Try-on copy to ImgBB failed:", error);
    return source;
  }
}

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
    return NextResponse.json({
      status,
      resultUrl: status === "success" ? await permanentUrl(id, resultUrl) : resultUrl,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Try-on failed.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
