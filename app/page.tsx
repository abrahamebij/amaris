import { Categories } from "@/components/home/categories";
import { CallToAction } from "@/components/home/cta";
import { FitPreview } from "@/components/home/fit-preview";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PopularProducts } from "@/components/home/popular-products";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <PopularProducts />
      <FitPreview />
      <HowItWorks />
      <CallToAction />
    </>
  );
}
