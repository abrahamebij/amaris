import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Placeholder } from "@/components/ui/placeholder";
import { categories, products } from "@/lib/products";

export function Categories() {
  return (
    <section id="categories" className="section">
      <Card>
        <h2 className="section-title">Explore categories</h2>
        <p className="section-text">Start with what you want to wear.</p>
        <ul className="category-list">
          {categories.map((name) => {
            const product = products.find((item) => item.category === name);
            return (
              <li key={name}>
                <Link
                  href={`/shop?category=${encodeURIComponent(name)}`}
                  className="category"
                >
                  {product ? (
                    <Image
                      src={product.image}
                      alt=""
                      width={112}
                      height={112}
                      className="category-image"
                    />
                  ) : (
                    <Placeholder className="category-image" />
                  )}
                  <span>{name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>
    </section>
  );
}
