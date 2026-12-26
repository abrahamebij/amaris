"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FiExternalLink } from "react-icons/fi";
import { ProductSkeleton } from "@/components/shop/product-skeleton";
import { FitCard } from "@/components/shop/fit-card";
import { BuyButton } from "@/components/shop/buy-button";
import { SizeGuide } from "@/components/shop/size-guide";
import { garmentType } from "@/lib/size-estimator";
import { TryOn } from "@/components/store/try-on";
import { formatOfferPrice, getBestOffer, getImageUrl, getMerchantName, type Channel3Product } from "@/lib/channel3";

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

  const title = query.data ? `${query.data.title} ${query.data.category?.title ?? ""}` : "";
  const garment = garmentType(title);

  if (query.isPending) return <ProductSkeleton />;
  if (query.isError) return <p className="form-error" role="alert">{query.error.message} <Link href="/shop" className="text-link">Back to search</Link></p>;

  const product = query.data;
  const images = (product.images ?? []).map(getImageUrl).filter(Boolean).slice(0, 5);
  const image = images[imageIndex] ?? images[0] ?? "";
  const offer = getBestOffer(product);
  const sizes = product.variants?.options?.find((option) => /size/i.test(option.name))?.values ?? [];
  const stockLabel = offer?.availability === "OutOfStock" ? "Sold out" : offer?.availability === "InStock" ? "In stock" : "";
  const soldOut = offer?.availability === "OutOfStock";

  return (
    <section className="section product-detail">
      <div className="product-detail-grid">
        <div className="product-detail-media">
          <div className="product-detail-image-wrap overlay-anchor">
            {image ? <Image src={image} alt={product.title} width={900} height={900} unoptimized className="product-detail-image" /> : <div className="product-detail-image image-fallback">Image unavailable</div>}
            {stockLabel && <span className={soldOut ? "overlay-badge stock-empty" : "overlay-badge"}>{stockLabel}</span>}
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
        </div>
        <div className="product-detail-copy">
          <div className="product-byline">
            <p className="product-category">{product.brands?.[0]?.name ?? product.category?.title}</p>
            {offer?.url && (
              <>
                {(product.brands?.[0]?.name ?? product.category?.title) && <span aria-hidden="true">•</span>}
                <a href={offer.url} target="_blank" rel="noopener noreferrer" className="product-site">
                  {getMerchantName(offer)} <FiExternalLink aria-hidden="true" />
                </a>
              </>
            )}
          </div>
          <h1 className="product-detail-title">{product.title}</h1>
          <p className="product-detail-price">{formatOfferPrice(offer)}</p>
          {product.description && <p className="product-description">{product.description}</p>}
          <FitCard garment={garment} sizes={sizes} picked={size} onPick={setSize} />
          {image && <TryOn product={{ id: product.id, name: product.title }} />}
          {offer?.url && (
            <BuyButton url={offer.url} retailer={getMerchantName(offer)} productId={product.id} soldOut={soldOut} />
          )}
        </div>
      </div>
      {garment && <SizeGuide garment={garment} sizes={sizes} />}
    </section>
  );
}
