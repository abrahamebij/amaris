import type { CartItem } from "@/lib/cart-store";
import { getProduct } from "@/lib/products";

// Channel3 gives no stock counts, so live items are capped per line.
const LIVE_LIMIT = 10;

export function resolveItem(item: CartItem) {
  if (item.live) return { ...item.live, stock: LIVE_LIMIT, isLive: true };
  const product = getProduct(item.productId);
  if (!product) return null;
  const stock = product.sizeChart.find((row) => row.size === item.size)?.stock ?? 0;
  return { name: product.name, image: product.image, price: product.price, currency: "USD", stock, isLive: false };
}
