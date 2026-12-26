"use client";

import Image from "next/image";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CompareSlider } from "@/components/store/compare-slider";
import { FiArrowUpRight, FiSearch } from "react-icons/fi";
import { useSearchStore } from "@/lib/search-store";
import { useTypewriter } from "@/lib/use-typewriter";

const examples = [
  "A relaxed outfit for the weekend",
  "Black shirts for men under $100",
  "A dress for a summer wedding",
  "Minimal trainers in neutral colours",
  "An oversized knit for cooler days",
];

const editorialLooks = [
  {
    image: "/clothes/2.png",
    alt: "Burgundy and cream striped knit top",
    className: "landing-look landing-look-main",
  },
  {
    image: "/clothes/3.png",
    alt: "Colour-block knit sweater",
    className: "landing-look landing-look-side",
  },
  {
    image: "/clothes/4.png",
    alt: "Neutral checked shirt",
    className: "landing-look landing-look-bottom",
  },
];

export function Hero({ showcase }: { showcase: boolean }) {
  const router = useRouter();
  const { input, set } = useSearchStore();
  const placeholder = useTypewriter(examples, !input);

  const search = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = input.trim();
    if (!value) return;

    const limit = value.match(/under \$\s?(\d+)/i)?.[1] ?? "";
    set({ input: value, query: value, category: "All", minPrice: "", maxPrice: limit });
    router.push("/shop");
  };

  return (
    <section className="landing-hero" aria-labelledby="landing-hero-title">
      <div className="landing-hero-copy">
        <h1 id="landing-hero-title" className="landing-hero-title">
          See it on you
          <br />
          <span>before you buy.</span>
        </h1>
        <p className="section-text">Find it, try it on, decide, then buy from the store.</p>
        <form className="landing-search" onSubmit={search} role="search">
          <FiSearch className="landing-search-icon" aria-hidden="true" />
          <input
            className="landing-search-input"
            value={input}
            onChange={(event) => set({ input: event.target.value })}
            placeholder={placeholder}
            aria-label="Search for clothes"
          />
          <button className="landing-search-button" type="submit" disabled={!input.trim()} aria-label="Search">
            <FiArrowUpRight aria-hidden="true" />
          </button>
        </form>
        <Link href="/shop" className="button button-primary mt-4">Try it on</Link>
      </div>

      {showcase ? (
        <div className="landing-compare">
          <CompareSlider before="/showcase/before.jpg" after="/showcase/after.jpg" alt="AI try-on preview on the same person" />
          <p className="section-text text-center">Drag to compare. The result is an AI preview.</p>
        </div>
      ) : (
        <div className="landing-hero-art" aria-label="A selection of fashion pieces">
          <div className="landing-art-orbit" />
          {editorialLooks.map((look) => (
            <div className={look.className} key={look.image}>
              <Image src={look.image} alt={look.alt} fill sizes="(max-width: 767px) 42vw, 22vw" priority />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
