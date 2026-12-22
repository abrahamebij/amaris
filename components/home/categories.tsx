import { Card } from "@/components/ui/card";
import { Placeholder } from "@/components/ui/placeholder";
import { categories } from "@/lib/products";

export function Categories() {
  return (
    <section id="categories" className="section">
      <Card>
        <h2 className="section-title">Explore categories</h2>
        <p className="section-text">Start with what you want to wear.</p>
        <ul className="category-list">
          {categories.map((name) => (
            <li key={name} className="category">
              <Placeholder className="category-image" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  );
}
