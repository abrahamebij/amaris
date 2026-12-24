import { NextResponse } from "next/server";
import { getProductImage } from "@/lib/channel3";
import { getProduct } from "@/lib/products";
import { getChannel3Product } from "@/lib/server/channel3";
import { clothsy } from "@/lib/server/clothsy";
import { verifyUser } from "@/lib/server/verify-user";

// Best-effort limits and caching: both reset when the server instance restarts.
const lastStart = new Map<string, number>();
const garments = new Map<string, { id: string; expires: number }>();

async function garmentId(path: string, origin: string) {
  const cached = garments.get(path);
  if (cached && cached.expires > Date.now()) return cached.id;
  const image = await fetch(new URL(path, origin));
  if (!image.ok) throw new Error("The garment image could not be read.");
  const form = new FormData();
  form.append(
    "file",
    new Blob([await image.arrayBuffer()], { type: "image/png" }),
    "garment.png",
  );
  const { id } = await clothsy("/images", { method: "POST", body: form });
  garments.set(path, { id, expires: Date.now() + 23 * 60 * 60 * 1000 });
  return id as string;
}

const fail = (error: string, status: number) =>
  NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  try {
    const uid = await verifyUser(request);
    if (!uid) return fail("Sign in again to try this on.", 401);

    const { productId, photoUrl, consent, requestId } = await request.json();
    const local = getProduct(String(productId));
    const live = local ? null : await getChannel3Product(String(productId));
    const title = local?.name ?? live?.title;
    const liveImage = live ? getProductImage(live) : "";
    if (!title || (!local && !liveImage.startsWith("https://"))) return fail("This product cannot be tried on.", 404);
    if (consent !== true) return fail("Consent is required.", 403);
    const photo = URL.canParse(photoUrl) ? new URL(photoUrl) : null;
    if (photo?.protocol !== "https:" || photo.hostname !== "i.ibb.co")
      return fail("Add a reference picture on your profile.", 400);
    if (Date.now() - (lastStart.get(uid) ?? 0) < 15_000)
      return fail("Please wait a few seconds before trying again.", 429);
    lastStart.set(uid, Date.now());

    const result = await clothsy("/tryons", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": String(requestId),
      },
      body: JSON.stringify({
        personImageUrl: photo.href,
        ...(local
          ? { garmentImageId: await garmentId(local.image, new URL(request.url).origin) }
          : { garmentImageUrl: liveImage }),
        title: title.slice(0, 120),
        consent: true,
      }),
    });
    return NextResponse.json({ id: result.id });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Try-on failed.", 502);
  }
}
