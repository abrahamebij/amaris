"use client";

import Link from "next/link";
import { FaShoppingCart } from "react-icons/fa";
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
      aria-label={`Shopping cart, ${count} items`}
    >
      <FaShoppingCart aria-hidden="true" />
      <span className="cart-count">{hydrated ? count : "–"}</span>
    </Link>
  );
}
