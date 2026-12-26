import { existsSync } from "node:fs";
import path from "node:path";
import { CallToAction } from "@/components/home/cta";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";

// The before-and-after appears once both real photos are added to public/showcase/.
const showcase = ["before.jpg", "after.jpg"].every((file) =>
  existsSync(path.join(process.cwd(), "public", "showcase", file)),
);

export default function Home() {
  return (
    <>
      <Hero showcase={showcase} />
      <HowItWorks />
      <CallToAction />
    </>
  );
}
