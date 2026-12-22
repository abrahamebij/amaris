import { Card } from "@/components/ui/card";
import { Placeholder } from "@/components/ui/placeholder";
import { products } from "@/lib/products";

export function PopularProducts() {
  return (
    <section id="products" className="section">
      <h2 className="section-title">Popular pieces</h2>
      <p className="section-text">
        A first look at what’s coming to the store.
      </p>
      <div className="grid-three">
        {products.map((product) => (
          <Card key={product.id} className="product">
            <Placeholder />
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="section-text">{product.category}</p>
              <p className="product-price">${product.price}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
