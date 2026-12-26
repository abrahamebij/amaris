import { FiCamera, FiCheckCircle, FiSearch, FiShoppingBag } from "react-icons/fi";
import { Card } from "@/components/ui/card";

const steps = [
  { Icon: FiSearch, title: "1. Find", text: "Describe what you want and search across retailers." },
  { Icon: FiCamera, title: "2. Try", text: "See the piece on your own photo." },
  { Icon: FiCheckCircle, title: "3. Decide", text: "Check your size, compare and ask a friend." },
  { Icon: FiShoppingBag, title: "4. Buy", text: "Finish your purchase at the retailer." },
];

export function HowItWorks() {
  return (
    <section id="how" className="section">
      <h2 className="section-title text-center">From search to checkout</h2>
      <div className="journey">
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
