"use client";

import Image from "next/image";
import { FiSearch } from "react-icons/fi";
import { useSearchStore } from "@/lib/search-store";
import { useTypewriter } from "@/lib/use-typewriter";

const examples = ["Oversized black hoodie", "White linen shirt", "Wide-leg trousers for work", "Floral summer dress", "Vintage denim jacket"];
const pills = ["Hoodies", "Linen shirts", "Wide-leg trousers", "Summer dresses", "Denim jackets"];
const looks = [
  { label: "Hoodies", image: "/clothes/1.png" },
  { label: "Check shirts", image: "/clothes/4.png" },
  { label: "Knit sweaters", image: "/clothes/3.png" },
  { label: "Knit polos", image: "/clothes/7.png" },
];

export function SearchHero({ busy }: { busy: boolean }) {
  const { input, query, set } = useSearchStore();
  const typed = useTypewriter(examples, !input);
  const search = (value: string) => set({ input: value, query: value, category: "All" });

  return (
    <>
      <div className="shop-hero">
        <h1 className="shop-hero-title">What do you want to wear?</h1>
        <form className="shop-search-bar" onSubmit={(event) => { event.preventDefault(); if (input.trim()) search(input.trim()); }}>
          <FiSearch className="shop-search-icon" aria-hidden="true" />
          <input className="shop-search-input" value={input} onChange={(event) => set({ input: event.target.value })} placeholder={typed} aria-label="Search clothing" />
          <button type="submit" className="button button-primary" disabled={!input.trim() || busy}>Search</button>
        </form>
        <div className="shop-pills">
          {pills.map((pill) => <button key={pill} type="button" className="shop-pill" onClick={() => search(pill)}>{pill}</button>)}
        </div>
      </div>
      {!query && (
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
