import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalogue } from "@/components/store/shop-catalogue";

export const metadata: Metadata = {
  title: "Shop | Amaris",
  description: "Search fashion across multiple retailers with Amaris.",
};

type ShopPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

async function Catalogue({ searchParams }: ShopPageProps) {
  const { category } = await searchParams;
  return <ShopCatalogue initialCategory={typeof category === "string" ? category : "All"} />;
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <>
      <Suspense fallback={<p className="section-text">Loading…</p>}>
        <Catalogue searchParams={searchParams} />
      </Suspense>
    </>
  );
}
