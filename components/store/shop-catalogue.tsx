"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchStore } from "@/lib/search-store";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import {
  formatOfferPrice,
  getBestOffer,
  getMerchantName,
  getProductImage,
  getOfferPrice,
  type Channel3Product,
  type Channel3SearchResponse,
} from "@/lib/channel3";

const suggestions = [
  "Oversized black hoodie",
  "White sneakers under $100",
  "Minimalist summer outfits",
  "Brown leather shoulder bag",
  "Wide-leg trousers for work",
];

async function searchProducts(query: string, minPrice: string, maxPrice: string, pageToken?: string) {
  const response = await fetch("/api/products/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query,
      ...(minPrice ? { minPrice: Number(minPrice) } : {}),
      ...(maxPrice ? { maxPrice: Number(maxPrice) } : {}),
      ...(pageToken ? { pageToken } : {}),
    }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? "Search failed.");
  return data as Channel3SearchResponse;
}

export function ShopCatalogue({ initialCategory = "All" }: { initialCategory?: string }) {
  const { input, query, minPrice, maxPrice, sort, category, set } = useSearchStore();
  const setInput = (value: string) => set({ input: value });
  const setQuery = (value: string) => set({ query: value });
  const setMinPrice = (value: string) => set({ minPrice: value });
  const setMaxPrice = (value: string) => set({ maxPrice: value });
  const setSort = (value: string) => set({ sort: value });
  const setCategory = (value: string) => set({ category: value });
  const [suggestionIndex, setSuggestionIndex] = useState(0);

  useEffect(() => {
    if (initialCategory !== "All") set({ category: initialCategory });
  }, [initialCategory, set]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSuggestionIndex((current) => (current + 1) % suggestions.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const search = useInfiniteQuery({
    queryKey: ["channel3-search", query, minPrice, maxPrice],
    queryFn: ({ pageParam }) => searchProducts(query, minPrice, maxPrice, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.next_page_token ?? undefined,
    enabled: query.length > 0,
    staleTime: 300_000,
    retry: false,
  });

  const allProducts = search.data?.pages.flatMap((page) => page.products) ?? [];
  const products = useMemo(() => {
    const all = allProducts;
    const filtered = category === "All"
      ? all
      : all.filter((product) => product.category?.title?.toLowerCase() === category.toLowerCase());
    if (sort === "price-low" || sort === "price-high") {
      return [...filtered].sort((a, b) => {
        const aPrice = getOfferPrice(getBestOffer(a)) ?? Number.POSITIVE_INFINITY;
        const bPrice = getOfferPrice(getBestOffer(b)) ?? Number.POSITIVE_INFINITY;
        return sort === "price-low" ? aPrice - bPrice : bPrice - aPrice;
      });
    }
    return filtered;
  }, [allProducts, category, sort]);

  const availableCategories = Array.from(new Set(allProducts.map((product) => product.category?.title).filter((value): value is string => Boolean(value))));

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextQuery = input.trim();
    if (nextQuery) {
      setCategory("All");
      setQuery(nextQuery);
    }
  }

  return (
    <section className="section shop-section">
      <form className="discovery-search" onSubmit={submitSearch}>
        <label className="discovery-search-label" htmlFor="product-search">What are you looking for?</label>
        <div className="discovery-search-row">
          <input
            id="product-search"
            className="input discovery-search-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={input ? "" : `Try “${suggestions[suggestionIndex]}”`}
            aria-label="Search fashion products"
          />
          <button className="button button-primary discovery-search-button" type="submit" disabled={!input.trim() || search.isFetching}>
            {search.isFetching ? "Searching…" : "Search"}
          </button>
        </div>
        <div className="search-suggestions" aria-label="Suggested searches">
          {suggestions.slice(0, 4).map((suggestion) => (
            <button key={suggestion} type="button" className="suggestion-chip" onClick={() => { setInput(suggestion); setQuery(suggestion); setCategory("All"); }}>
              {suggestion}
            </button>
          ))}
        </div>
      </form>

      {query ? (
        <div className="shop-results-heading">
          <div>
            <p className="eyebrow">SEARCH RESULTS</p>
            <h2 className="section-title">{query}</h2>
          </div>
          <button className="text-link" type="button" onClick={() => { setQuery(""); setInput(""); }}>Clear search</button>
        </div>
      ) : (
        <Card className="discovery-empty-state">
          <p className="eyebrow">DISCOVER MORE</p>
          <h2 className="section-title">One search. Multiple stores.</h2>
          <p className="section-text">Search for a style, item, brand or budget to explore products from retailers in one place.</p>
        </Card>
      )}

      {query && (
        <>
          {availableCategories.length > 1 && <div className="category-filters" aria-label="Filter by category"><button type="button" className={category === "All" ? "filter-chip filter-chip-active" : "filter-chip"} onClick={() => setCategory("All")}>All</button>{availableCategories.map((item) => <button key={item} type="button" className={category === item ? "filter-chip filter-chip-active" : "filter-chip"} onClick={() => setCategory(item)}>{item}</button>)}</div>}
          <div className="discovery-filters">
            <label className="field"><span>Min price</span><input className="input" type="number" min="0" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="No minimum" /></label>
            <label className="field"><span>Max price</span><input className="input" type="number" min="0" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="No maximum" /></label>
            <label className="field"><span>Sort by</span><select className="input" value={sort} onChange={(event) => setSort(event.target.value)}><option value="relevance">Relevance</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label>
            <p className="shop-count">{products.length} products</p>
          </div>

          {search.isFetching && <div className="search-state"><span className="search-spinner" />Finding pieces across stores…</div>}
          {search.isError && <Card className="empty-products"><h2 className="product-name">Search unavailable</h2><p className="section-text">{search.error.message}</p><button className="button button-secondary mt-4" type="button" onClick={() => void search.refetch()}>Try again</button></Card>}
          {search.isSuccess && products.length === 0 && <Card className="empty-products"><h2 className="product-name">No pieces found</h2><p className="section-text">Try a broader search or adjust your price range.</p></Card>}
          {products.length > 0 && (
            <div className="product-grid">
              {products.map((product: Channel3Product) => {
                const offer = getBestOffer(product);
                const image = getProductImage(product);
                return (
                  <Link key={product.id} href={`/shop/${encodeURIComponent(product.id)}`} className="product-link">
                  <Card className="product discovery-product">
                    <div className="product-media">{image ? <Image src={image} alt={product.title} width={480} height={480} unoptimized className="clothing-image" /> : <div className="clothing-image image-fallback">Image unavailable</div>}</div>
                    <div className="product-info">
                      <p className="product-category">{product.brands?.[0]?.name ?? product.category?.title ?? "Fashion"}</p>
                      <h3 className="product-name">{product.title}</h3>
                      <p className="product-price">{formatOfferPrice(offer)}</p>
                      <p className="merchant-name">{getMerchantName(offer)}</p>
                      </div>
                  </Card>
                  </Link>
                );
              })}
            </div>
          )}
          {search.hasNextPage && <div className="load-more-wrap"><button className="button button-secondary" type="button" onClick={() => void search.fetchNextPage()} disabled={search.isFetchingNextPage}>{search.isFetchingNextPage ? "Loading…" : "Load more"}</button></div>}
        </>
      )}
    </section>
  );
}
