import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const steps = [
  { title: "Add your measurements", text: "Use the numbers from your tailor." },
  { title: "Check the fit", text: "See which size suits you and why." },
  { title: "Try it on", text: "See the piece on your own photo." },
];

export function HowItWorks() {
  return (
    <section id="how" className="section">
      <h2 className="section-title">How it works</h2>
      <div className="grid-three">
        {steps.map((step, index) => (
          <Card key={step.title}>
            <Badge>{index + 1}</Badge>
            <h3 className="step-title">{step.title}</h3>
            <p className="section-text">{step.text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
