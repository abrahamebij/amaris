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
      <Suspense fallback={<div className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center" role="status">Loading…</div>}>
        <Catalogue searchParams={searchParams} />
      </Suspense>
    </>
  );
}
