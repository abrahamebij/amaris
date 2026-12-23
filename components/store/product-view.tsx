"use client";

import Image from "next/image";
import { useState } from "react";
import { useAuth } from "@/components/auth/auth-provider";
import { FitVerdict } from "@/components/store/fit-verdict";
import { ProductActions } from "@/components/store/product-actions";
import { TryOn } from "@/components/store/try-on";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/products";

export function ProductView({ product }: { product: Product }) {
  const { user } = useAuth();
  const [picked, setPicked] = useState<string | null>(null);
  const [closest, setClosest] = useState<{ uid: string; size: string } | null>(
    null,
  );
  const [fitSuitable, setFitSuitable] = useState<boolean | null>(null);

  const fitted = closest && closest.uid === user?.uid ? closest.size : null;
  const selected = picked ?? fitted ?? product.sizeChart[0].size;
  const stock =
    product.sizeChart.find((row) => row.size === selected)?.stock ?? 0;

  return (
    <div className="product-detail-grid">
      <div className="product-detail-media">
        <div className="product-detail-image-wrap overlay-anchor">
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={900}
            priority
            className="product-detail-image"
          />
          <span
            className={
              stock > 0 ? "overlay-badge" : "overlay-badge stock-empty"
            }
          >
            {stock > 0 ? `${stock} in stock` : "Sold out"}
          </span>
        </div>
        <ProductActions
          product={product}
          selectedSize={selected}
          fitSuitable={fitSuitable}
        />
      </div>
      <div className="product-detail-copy">
        <Badge>{product.category}</Badge>
        <h1 className="product-detail-title">{product.name}</h1>
        <p className="product-detail-price">${product.price}</p>
        <p className="product-description">{product.description}</p>
        <FitVerdict
          product={product}
          picked={picked}
          onPick={setPicked}
          onFit={setClosest}
          onSelectionFit={setFitSuitable}
        />
        <TryOn product={product} />
      </div>
    </div>
  );
}
