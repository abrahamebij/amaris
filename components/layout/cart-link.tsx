"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";

export function CartLink() {
  const count = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  );
  const hydrated = useCartStore((state) => state.hydrated);

  return (
    <Link
      href="/cart"
      className="cart-nav-link"
      aria-label={`Cart, ${count} items`}
    >
      Cart <span className="cart-count">{hydrated ? count : "–"}</span>
    </Link>
  );
}
