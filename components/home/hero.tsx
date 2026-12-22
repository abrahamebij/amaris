import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { products } from "@/lib/products";

export function Hero() {
  return (
    <Card className="hero">
      <div className="hero-copy">
        <h1 className="hero-title">Know it fits before you pay.</h1>
        <p className="hero-text">
          Shop with your tailor’s measurements. Amaris finds your size and shows
          the piece on you.
        </p>
        <div className="row">
          <Badge>Tailor measurements</Badge>
          <Badge>Fit verdict</Badge>
          <Badge>Virtual try-on</Badge>
        </div>
        <div className="row">
          <a href="#products" className="button button-primary">
            Browse clothes
          </a>
          <a href="#how" className="button button-secondary">
            How it works
          </a>
        </div>
      </div>
      <div className="hero-grid">
        {products.slice(0, 4).map((product) => (
          <Image
            key={product.id}
            src={product.image}
            alt={product.name}
            width={400}
            height={400}
            loading="eager"
            className="clothing-image"
          />
        ))}
      </div>
    </Card>
  );
}
