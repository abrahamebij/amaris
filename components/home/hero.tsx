"use client";

import { useRouter } from "next/navigation";
import { SearchHero } from "@/components/shop/search-hero";

export function Hero() {
  const router = useRouter();
  return <SearchHero title="Search every store. See it on you." onSearched={() => router.push("/shop")} />;
}
