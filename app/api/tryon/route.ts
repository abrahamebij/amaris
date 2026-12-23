import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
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
    const product = getProduct(String(productId));
    if (!product) return fail("Product not found.", 404);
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
        garmentImageId: await garmentId(
          product.image,
          new URL(request.url).origin,
        ),
        title: product.name,
        consent: true,
      }),
    });
    return NextResponse.json({ id: result.id });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "Try-on failed.", 502);
  }
}
