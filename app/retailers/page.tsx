import type { Metadata } from "next";
import { PilotForm } from "@/components/retailers/pilot-form";
import { PilotInfo } from "@/components/retailers/pilot-info";

export const metadata: Metadata = {
  title: "For retailers | Amaris",
  description: "Pilot AI try-on on your product pages.",
};

export default function RetailersPage() {
  return (
    <section className="section">
      <div className="flex items-center gap-2">
        <h1 className="section-title">Try-on for your store</h1>
        <PilotInfo />
      </div>
      <p className="section-text">We’re looking for fashion retailers to pilot the Amaris widget. It’s in development.</p>
      <div className="mt-6 max-w-md">
        <PilotForm />
      </div>
    </section>
  );
}
