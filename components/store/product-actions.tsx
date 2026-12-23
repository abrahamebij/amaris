import { TryOn } from "@/components/store/try-on";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/products";

export function ProductActions({ product }: { product: Product }) {
  return (
    <div className="product-actions">
      <TryOn product={product} />
      <Button
        variant="secondary"
        disabled
        title="Cart and checkout are coming in Phase 6"
      >
        Buy
      </Button>
      <p className="form-note">Checkout arrives in the next phase.</p>
    </div>
  );
}
