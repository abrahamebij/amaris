"use client";

import Image from "next/image";
import { FiSearch } from "react-icons/fi";
import { useSearchStore } from "@/lib/search-store";
import { useTypewriter } from "@/lib/use-typewriter";

const examples = [
  "Black shirts for men under $100",
  "Floral midi dress for a wedding guest under $60",
  "Oversized grey hoodie for men under $50",
  "Linen wide-leg trousers for work",
  "Brown leather jacket for men under $150",
];
const pills = ["Black shirts for men under $100", "Floral midi dresses under $60", "Men’s oversized hoodies", "Women’s wide-leg trousers"];
const looks = [
  { label: "Men’s hoodies", image: "/clothes/1.png" },
  { label: "Men’s check shirts", image: "/clothes/4.png" },
  { label: "Knit sweaters", image: "/clothes/3.png" },
  { label: "Men’s knit polos", image: "/clothes/7.png" },
];

type Props = { busy?: boolean; title?: string; onSearched?: () => void };

export function SearchHero({ busy = false, title = "What do you want to wear?", onSearched }: Props) {
  const { input, query, set } = useSearchStore();
  const typed = useTypewriter(examples, !input);
  // "under $100" in the text also sets the price filter.
  const search = (value: string) => {
    const limit = value.match(/under \$\s?(\d+)/i)?.[1] ?? "";
    set({ input: value, query: value, category: "All", minPrice: "", maxPrice: limit });
    onSearched?.();
  };

  return (
    <>
      <div className="shop-hero">
        <h1 className="shop-hero-title">{title}</h1>
        <form className="shop-search-bar" onSubmit={(event) => { event.preventDefault(); if (input.trim()) search(input.trim()); }}>
          <FiSearch className="shop-search-icon" aria-hidden="true" />
          <input className="shop-search-input" value={input} onChange={(event) => set({ input: event.target.value })} placeholder={typed} aria-label="Search clothing" />
          <button type="submit" className="button button-primary" disabled={!input.trim() || busy}>Search</button>
        </form>
        <div className="shop-pills">
          {pills.map((pill) => <button key={pill} type="button" className="shop-pill" onClick={() => search(pill)}>{pill}</button>)}
        </div>
      </div>
      {(onSearched || !query) && (
        <div className="product-grid">
          {looks.map((look) => (
            <button key={look.label} type="button" className="look-tile" onClick={() => search(look.label)}>
              <Image src={look.image} alt="" width={480} height={480} className="look-image" />
              <span className="look-label">{look.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
