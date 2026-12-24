import type { Metadata } from "next";
import { ShopCatalogue } from "@/components/store/shop-catalogue";

export const metadata: Metadata = {
  title: "Shop | Amaris",
  description: "Search fashion across multiple retailers with Amaris.",
};

type ShopPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const initialCategory =
    typeof params.category === "string" ? params.category : "All";
  return (
    <>
      <section className="page-heading">
        <p className="eyebrow">THE AMARIS DISCOVERY EDIT</p>
        <h1 className="section-title">Find it across stores.</h1>
        <p className="section-text">
          Explore the collection and open a piece to see its size chart and
          availability.
        </p>
      </section>
      <ShopCatalogue initialCategory={initialCategory} />
    </>
  );
}
