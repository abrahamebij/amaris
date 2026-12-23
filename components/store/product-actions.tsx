"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import type { Product } from "@/lib/products";
import { FaCartPlus } from "react-icons/fa6";

export function ProductActions({
  product,
  selectedSize,
  fitSuitable,
}: {
  product: Product;
  selectedSize: string;
  fitSuitable: boolean | null;
}) {
  const addItem = useCartStore((state) => state.addItem);
  const quantityInCart = useCartStore(
    (state) =>
      state.items.find(
        (item) => item.productId === product.id && item.size === selectedSize,
      )?.quantity ?? 0,
  );
  const [warning, setWarning] = useState(false);
  const [added, setAdded] = useState(false);
  const stock =
    product.sizeChart.find((row) => row.size === selectedSize)?.stock ?? 0;

  function addToCart() {
    if (fitSuitable === false && !warning) {
      setWarning(true);
      return;
    }
    addItem(product.id, selectedSize);
    setWarning(false);
    setAdded(true);
  }

  return (
    <div className="product-actions">
      <Button
        variant="secondary"
        className="product-add-button flex gap-2"
        onClick={addToCart}
        disabled={stock < 1 || quantityInCart >= stock}
      >
        {stock < 1
          ? "Sold out"
          : quantityInCart >= stock
            ? "Maximum quantity in cart"
            : "Add to cart"}
        <FaCartPlus size={16} />
      </Button>
      {added && (
        <p className="form-success" role="status">
          Added to your cart.{" "}
          <Link href="/cart" className="text-link">
            View cart
          </Link>
        </p>
      )}
      {warning && (
        <section
          className="fit-warning"
          role="alertdialog"
          aria-labelledby="fit-warning-title"
          aria-describedby="fit-warning-copy"
        >
          <h2 id="fit-warning-title">This size may not fit well</h2>
          <p id="fit-warning-copy">
            Your fit check suggests another size. Would you still like to add
            size {selectedSize}?
          </p>
          <div className="row">
            <Button variant="secondary" onClick={() => setWarning(false)}>
              Choose another size
            </Button>
            <Button onClick={addToCart}>Add anyway</Button>
          </div>
        </section>
      )}
    </div>
  );
}
