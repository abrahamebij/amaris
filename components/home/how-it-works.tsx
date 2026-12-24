import { FiCamera, FiSearch, FiSliders } from "react-icons/fi";
import { Card } from "@/components/ui/card";

const steps = [
  { Icon: FiSearch, title: "Describe it", text: "Type what you want, with a budget if you have one." },
  { Icon: FiSliders, title: "Check your size", text: "Your measurements suggest the size to pick." },
  { Icon: FiCamera, title: "Try it on", text: "See the piece on your own photo before buying." },
];

export function HowItWorks() {
  return (
    <section id="how" className="section">
      <h2 className="section-title text-center">From search to mirror</h2>
      <div className="grid-three">
        {steps.map(({ Icon, title, text }) => (
          <Card key={title}>
            <Icon className="step-icon" aria-hidden="true" />
            <h3 className="step-title">{title}</h3>
            <p className="section-text">{text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
