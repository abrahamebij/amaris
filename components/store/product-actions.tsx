import { Button } from "@/components/ui/button";

export function ProductActions() {
  return (
    <div className="product-actions">
      <Button disabled title="Virtual try-on is coming in Phase 5">
        Try on
      </Button>
      <Button
        variant="secondary"
        disabled
        title="Cart and checkout are coming in Phase 6"
      >
        Buy
      </Button>
      <p className="form-note">
        Try-on and checkout will be enabled in the next phases.
      </p>
    </div>
  );
}
