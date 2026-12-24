"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaBagShopping, FaCartPlus } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { useCartStore, type CartSnapshot } from "@/lib/cart-store";

type Props = { id: string; size: string; soldOut: boolean; snapshot: CartSnapshot | null };

export function PurchaseActions({ id, size, soldOut, snapshot }: Props) {
  const addItem = useCartStore((state) => state.addItem);
  const [added, setAdded] = useState(false);
  const router = useRouter();
  const disabled = soldOut || !snapshot || !size;

  function add() {
    if (!snapshot) return;
    addItem(id, size, snapshot);
    setAdded(true);
  }

  return (
    <div className="product-actions">
      <Button className="flex gap-2" disabled={disabled} onClick={() => { add(); router.push("/checkout"); }}>
        {soldOut ? "Sold out" : size ? "Buy now" : "Choose a size"}
        <FaBagShopping aria-hidden="true" />
      </Button>
      <Button variant="secondary" className="flex gap-2" disabled={disabled} onClick={add}>
        Add to cart <FaCartPlus aria-hidden="true" />
      </Button>
      {added && <Link href="/cart" className="text-link" role="status">Added. View cart</Link>}
    </div>
  );
}
