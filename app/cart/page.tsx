"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCartStore } from "@/lib/cart-store";
import { resolveItem } from "@/lib/cart-product";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const hydrated = useCartStore((state) => state.hydrated);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + (resolveItem(item)?.price ?? 0) * item.quantity,
        0,
      ),
    [items],
  );

  if (!hydrated)
    return (
      <section className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center" role="status">
        <p>Loading your cart…</p>
      </section>
    );

  const validItems = items.filter((item) => resolveItem(item));
  if (!validItems.length) {
    return (
      <section className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center">
        <p className="eyebrow">YOUR BAG</p>
        <h1 className="section-title">Your cart is empty</h1>
        <p className="section-text">
          Find something you love, then add your size.
        </p>
        <Link href="/shop" className="button button-primary cart-shop-link">
          Explore the shop
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page flex flex-col gap-4 mx-auto">
      <div className="page-heading">
        <p className="eyebrow">YOUR BAG</p>
        <h1 className="section-title">Shopping cart</h1>
      </div>
      <div className="cart-layout">
        <div className="cart-items">
          {validItems.map((item) => {
            const product = resolveItem(item)!;
            const { stock } = product;
            return (
              <Card
                key={`${item.productId}-${item.size}`}
                className="cart-item"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={144}
                  height={144}
                  unoptimized={product.isLive}
                  className="cart-item-image"
                />
                <div className="cart-item-copy">
                  <div className="cart-item-heading">
                    <div>
                      <h2 className="product-name">{product.name}</h2>
                      <p className="section-text">Size {item.size}</p>
                    </div>
                    <p className="cart-line-price">
                      ${(product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <p className="section-text">
                    ${product.price.toFixed(2)} each{product.isLive ? "" : ` · ${stock} in stock`}
                  </p>
                  <div className="cart-item-controls">
                    <label
                      className="cart-quantity-label"
                      htmlFor={`quantity-${item.productId}-${item.size}`}
                    >
                      Quantity
                    </label>
                    <input
                      id={`quantity-${item.productId}-${item.size}`}
                      className="cart-quantity"
                      type="number"
                      min={1}
                      max={stock}
                      value={item.quantity}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        if (
                          Number.isInteger(value) &&
                          value >= 1 &&
                          value <= stock
                        )
                          setQuantity(item.productId, item.size, value);
                      }}
                    />
                    <button
                      className="text-link cart-remove"
                      type="button"
                      onClick={() => removeItem(item.productId, item.size)}
                    >
                      Remove
                    </button>
                  </div>
                  {item.quantity > stock && (
                    <p className="form-error">
                      Only {stock} are currently available. Reduce the quantity.
                    </p>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
        <Card className="cart-summary">
          <h2 className="product-name">Order summary</h2>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <div className="cart-summary-row">
            <span>Shipping</span>
            <span>Calculated later</span>
          </div>
          <p className="section-text">
            This is a demo checkout. No payment will be collected.
          </p>
          <Link
            href="/checkout"
            className="button button-primary cart-checkout-link"
          >
            Continue to checkout
          </Link>
          <Link href="/shop" className="text-link">
            Continue shopping
          </Link>
        </Card>
      </div>
    </section>
  );
}
