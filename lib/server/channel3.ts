import type { Channel3Product } from "@/lib/channel3";

export async function getChannel3Product(id: string): Promise<Channel3Product | null> {
  const key = process.env.CHANNEL3_API_KEY;
  if (!key) throw new Error("Product search is not configured.");
  if (!/^[\w-]{1,80}$/.test(id)) return null;
  const response = await fetch(`https://api.trychannel3.com/v1/products/${id}`, {
    headers: { "x-api-key": key },
    cache: "no-store",
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    console.error("Channel3 product failed:", response.status);
    throw new Error("This product could not be loaded. Please try again.");
  }
  return response.json();
}
