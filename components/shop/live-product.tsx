"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiExternalLink } from "react-icons/fi";
import { ProductSkeleton } from "@/components/shop/product-skeleton";
import { PurchaseActions } from "@/components/shop/purchase-actions";
import { SizeGuide } from "@/components/shop/size-guide";
import { garmentType } from "@/lib/size-estimator";
import { TryOn } from "@/components/store/try-on";
import { formatOfferPrice, getBestOffer, getImageUrl, getMerchantName, getOfferCurrency, getOfferPrice, type Channel3Product } from "@/lib/channel3";

async function loadProduct(id: string): Promise<Channel3Product> {
  const response = await fetch(`/api/products/${encodeURIComponent(id)}`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Could not load the product.");
  return data;
}

export function LiveProduct({ id }: { id: string }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [size, setSize] = useState("");
  const query = useQuery({ queryKey: ["channel3-product", id], queryFn: () => loadProduct(id), staleTime: 300_000, retry: false });

  if (query.isPending) return <ProductSkeleton />;
  if (query.isError) return <p className="form-error" role="alert">{query.error.message} <Link href="/shop" className="text-link">Back to search</Link></p>;

  const product = query.data;
  const images = (product.images ?? []).map(getImageUrl).filter(Boolean).slice(0, 5);
  const image = images[imageIndex] ?? images[0] ?? "";
  const offer = getBestOffer(product);
  const sizes = product.variants?.options?.find((option) => /size/i.test(option.name))?.values ?? [];
  const price = getOfferPrice(offer);
  const garment = garmentType(`${product.title} ${product.category?.title ?? ""}`);
  const soldOut = offer?.availability === "OutOfStock";

  return (
    <section className="section product-detail">
      <div className="product-detail-grid">
        <div className="product-detail-media">
          <div className="product-detail-image-wrap">
            {image ? <Image src={image} alt={product.title} width={900} height={900} unoptimized className="product-detail-image" /> : <div className="product-detail-image image-fallback">Image unavailable</div>}
          </div>
          {images.length > 1 && (
            <div className="thumb-row">
              {images.map((url, index) => (
                <button key={url} type="button" aria-label={`Image ${index + 1}`} aria-pressed={url === image} className={url === image ? "thumb thumb-active" : "thumb"} onClick={() => setImageIndex(index)}>
                  <Image src={url} alt="" width={96} height={96} unoptimized />
                </button>
              ))}
            </div>
          )}
          <PurchaseActions
            id={product.id}
            size={sizes.length ? size : "One size"}
            soldOut={soldOut}
            snapshot={price === null ? null : { name: product.title, image, price, currency: getOfferCurrency(offer) }}
          />
        </div>
        <div className="product-detail-copy">
          <p className="product-category">{product.brands?.[0]?.name ?? product.category?.title}</p>
          <h1 className="product-detail-title">{product.title}</h1>
          <p className="product-detail-price">{formatOfferPrice(offer)}</p>
          {product.description && <p className="product-description">{product.description}</p>}
          {sizes.length > 0 && (
            <div className="row" aria-label="Size">
              {sizes.map(({ label, available }) => (
                <button key={label} type="button" disabled={available === "OutOfStock"} aria-pressed={size === label} className={size === label ? "filter-chip filter-chip-active" : "filter-chip"} onClick={() => setSize(label)}>
                  {label}
                </button>
              ))}
            </div>
          )}
          {image && <TryOn product={{ id: product.id, name: product.title }} />}
          {offer?.url && (
            <a href={offer.url} target="_blank" rel="noopener noreferrer" className="text-link back-link">
              {getMerchantName(offer)} <FiExternalLink aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      {garment && <SizeGuide garment={garment} offered={sizes.map((value) => value.label)} />}
    </section>
  );
}
