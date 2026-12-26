import type { Metadata } from "next";
import { PilotForm } from "@/components/retailers/pilot-form";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "For retailers | Amaris",
  description: "Pilot AI try-on on your product pages.",
};

const points = [
  { title: "Show it on the shopper", text: "Let people see a piece on their own photo before they decide." },
  { title: "Learn what puts them off", text: "Collect a yes, no or “looks off” answer on each preview." },
  { title: "Measure the difference", text: "A pilot compares purchases with and without try-on." },
];

export default function RetailersPage() {
  return (
    <section className="section">
      <h1 className="section-title">Try-on for your store</h1>
      <p className="section-text">We’re looking for fashion retailers to pilot the Amaris widget. It’s in development.</p>
      <div className="grid-three">
        {points.map((point) => (
          <Card key={point.title}>
            <h2 className="step-title">{point.title}</h2>
            <p className="section-text">{point.text}</p>
          </Card>
        ))}
      </div>
      <div className="mt-10 max-w-md">
        <PilotForm />
      </div>
    </section>
  );
}
