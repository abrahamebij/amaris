import { Suspense } from "react";
import { ProductSkeleton } from "@/components/shop/product-skeleton";
import { LiveProduct } from "@/components/shop/live-product";

type Props = { params: Promise<{ id: string }> };

async function Resolved({ params }: Props) {
  const { id } = await params;
  return <LiveProduct key={id} id={id} />;
}

export default function LiveProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <Resolved params={params} />
    </Suspense>
  );
}
