"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/components/auth/auth-provider";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCartStore } from "@/lib/cart-store";
import { getProduct } from "@/lib/products";

type MockOrder = { orderId: string; createdAt: string };

async function createMockOrder(): Promise<MockOrder> {
  await new Promise((resolve) => window.setTimeout(resolve, 500));
  return {
    orderId: `AM-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
}

export default function CheckoutPage() {
  const { user } = useAuth();
  const items = useCartStore((state) => state.items);
  const hydrated = useCartStore((state) => state.hydrated);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) =>
          sum + (getProduct(item.productId)?.price ?? 0) * item.quantity,
        0,
      ),
    [items],
  );
  const mutation = useMutation({
    mutationFn: createMockOrder,
    onSuccess: () => clearCart(),
  });

  if (!hydrated)
    return (
      <section className="page-heading">
        <p role="status">Preparing checkout…</p>
      </section>
    );
  if (mutation.data) {
    return (
      <section className="checkout-page">
        <Card className="checkout-confirmation">
          <p className="eyebrow">DEMO ORDER PLACED</p>
          <h1 className="section-title">You’re all set.</h1>
          <p>
            Your mock order has been created successfully. No payment was taken.
          </p>
          <p className="checkout-order-id">
            Order reference: <strong>{mutation.data.orderId}</strong>
          </p>
          <Link
            href="/shop"
            className="button button-primary cart-checkout-link"
          >
            Back to the shop
          </Link>
        </Card>
      </section>
    );
  }
  if (!items.length) {
    return (
      <section className="page-heading">
        <h1 className="section-title">Nothing to check out</h1>
        <p className="section-text">Your cart is empty.</p>
        <Link href="/shop" className="text-link">
          Browse the shop
        </Link>
      </section>
    );
  }

  const hasInvalidStock = items.some((item) => {
    const product = getProduct(item.productId);
    const stock =
      product?.sizeChart.find((row) => row.size === item.size)?.stock ?? 0;
    return !product || stock < item.quantity;
  });

  return (
    <section className="checkout-page">
      <div className="page-heading">
        <p className="eyebrow">FINAL STEP</p>
        <h1 className="section-title">Review your order</h1>
      </div>
      <div className="checkout-layout">
        <Card className="checkout-details">
          <h2 className="product-name">Customer</h2>
          <p>{user?.displayName || "Guest"}</p>
          <p className="section-text">
            {user?.email || "No email associated with this session"}
          </p>
          <div className="divider-line" />
          <h2 className="product-name">Items</h2>
          {items.map((item) => {
            const product = getProduct(item.productId);
            if (!product) return null;
            return (
              <div
                className="cart-summary-row"
                key={`${item.productId}-${item.size}`}
              >
                <span>
                  {product.name} · {item.size} × {item.quantity}
                </span>
                <strong>${(product.price * item.quantity).toFixed(2)}</strong>
              </div>
            );
          })}
        </Card>
        <Card className="cart-summary">
          <h2 className="product-name">Total</h2>
          <div className="cart-summary-row">
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
          <p className="section-text">
            Demo only. No real payment, delivery or fulfilment is involved.
          </p>
          {hasInvalidStock && (
            <p className="form-error" role="alert">
              One or more items exceed available stock. Return to your cart to
              update them.
            </p>
          )}
          {mutation.isError && (
            <p className="form-error" role="alert">
              We couldn’t create the demo order. Please try again.
            </p>
          )}
          <Button
            onClick={() => mutation.mutate()}
            disabled={hasInvalidStock || mutation.isPending}
          >
            {mutation.isPending ? "Placing demo order…" : "Place demo order"}
          </Button>
          <Link href="/cart" className="text-link">
            Back to cart
          </Link>
        </Card>
      </div>
    </section>
  );
}
