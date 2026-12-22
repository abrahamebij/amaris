import Image from "next/image";
import { Card } from "@/components/ui/card";
import { products } from "@/lib/products";

export function PopularProducts() {
  return (
    <section id="products" className="section">
      <h2 className="section-title">Popular pieces</h2>
      <p className="section-text">
        A first look at what’s coming to the store.
      </p>
      <div className="product-grid">
        {products.map((product) => (
          <Card key={product.id} className="product">
            <Image
              src={product.image}
              alt={product.name}
              width={400}
              height={400}
              className="clothing-image"
            />
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">${product.price}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
