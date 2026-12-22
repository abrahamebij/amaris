import { Card } from "@/components/ui/card";

const sizes = [
  { size: "S", verdict: "Too small at the chest and shoulders" },
  { size: "M", verdict: "Tight at the chest by 2 in" },
  { size: "L", verdict: "Fits you well", best: true },
];

export function FitPreview() {
  return (
    <section id="fit" className="section split">
      <div>
        <h2 className="section-title">A clear answer for every size</h2>
        <p className="section-text">
          A photo shows the look. Your measurements show the fit. Amaris gives
          you both before you buy.
        </p>
      </div>
      <Card>
        <p className="product-name">Example: Oxford Shirt</p>
        <ul>
          {sizes.map((item) => (
            <li
              key={item.size}
              className={item.best ? "size-row size-row-best" : "size-row"}
            >
              <span className="size-label">{item.size}</span>
              <span>{item.verdict}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
