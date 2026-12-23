"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { categories, products } from "@/lib/products";

export function ShopCatalogue({
  initialCategory = "All",
}: {
  initialCategory?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory =
          category === "All" || product.category === category;
        const matchesQuery = `${product.name} ${product.category}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [category, query],
  );

  return (
    <section className="section shop-section">
      <div className="shop-toolbar">
        <label className="field shop-search">
          <span>Search pieces</span>
          <input
            className="input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try hoodie or shirt"
          />
        </label>
        <p className="shop-count">{visibleProducts.length} pieces</p>
      </div>
      <div className="category-filters" aria-label="Filter by category">
        {["All", ...categories].map((item) => (
          <button
            key={item}
            type="button"
            className={
              category === item
                ? "filter-chip filter-chip-active"
                : "filter-chip"
            }
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </div>
      {visibleProducts.length ? (
        <div className="product-grid">
          {visibleProducts.map((product) => (
            <Link
              href={`/product/${product.id}`}
              key={product.id}
              className="product-link"
            >
              <Card className="product">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={480}
                  height={480}
                  className="clothing-image"
                />
                <div className="product-info">
                  <p className="product-category">{product.category}</p>
                  <h2 className="product-name">{product.name}</h2>
                  <p className="product-price">${product.price}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card className="empty-products">
          <h2 className="product-name">No pieces found</h2>
          <p className="section-text">Try another search or category.</p>
        </Card>
      )}
    </section>
  );
}
