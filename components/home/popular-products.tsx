import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { products } from "@/lib/products";

export function PopularProducts() {
  return (
    <section id="products" className="section">
      <div className="section-heading-row">
        <div>
          <h2 className="section-title">Popular pieces</h2>
          <p className="section-text">
            A few pieces from the Amaris collection.
          </p>
        </div>
        <Link href="/shop" className="text-link">
          View all pieces →
        </Link>
      </div>
      <div className="product-grid">
        {products.slice(0, 4).map((product) => (
          <Link
            href={`/product/${product.id}`}
            key={product.id}
            className="product-link"
          >
            <Card className="product">
              <div className="product-media">
<Image
                src={product.image}
                alt={product.name}
                width={480}
                height={480}
                className="clothing-image"
              />
</div>
              <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
