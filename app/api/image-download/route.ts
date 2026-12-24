import { NextResponse } from "next/server";
import { verifyUser } from "@/lib/server/verify-user";

export async function GET(request: Request) {
  if (!(await verifyUser(request))) {
    return NextResponse.json({ error: "Sign in to download this image." }, { status: 401 });
  }

  const source = new URL(request.url).searchParams.get("url");
  if (!source || !URL.canParse(source)) {
    return NextResponse.json({ error: "A valid image URL is required." }, { status: 400 });
  }

  const imageUrl = new URL(source);
  if (imageUrl.protocol !== "https:" || imageUrl.username || imageUrl.password ||
      imageUrl.hostname === "localhost" || imageUrl.hostname.endsWith(".localhost") ||
      imageUrl.hostname.endsWith(".local") || /^\d{1,3}(\.\d{1,3}){3}$/.test(imageUrl.hostname)) {
    return NextResponse.json({ error: "This image URL cannot be downloaded." }, { status: 400 });
  }

  try {
    const upstream = await fetch(imageUrl, { redirect: "error", signal: AbortSignal.timeout(15000) });
    const contentType = upstream.headers.get("content-type") ?? "";
    if (!upstream.ok || !contentType.startsWith("image/")) {
      return NextResponse.json({ error: "The image host could not provide this image." }, { status: 502 });
    }
    return new Response(upstream.body, {
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": 'attachment; filename="amaris-try-on.jpg"',
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image download failed. Please try again." }, { status: 502 });
  }
}
