import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { FitVerdict } from "@/components/store/fit-verdict";
import { ProductActions } from "@/components/store/product-actions";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

type ProductPageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return { title: product ? `${product.name} | Amaris` : "Product | Amaris" };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <section className="section product-detail">
      <Link href="/shop" className="back-link">
        ← Back to shop
      </Link>
      <div className="product-detail-grid">
        <div className="product-detail-image-wrap">
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={900}
            priority
            className="product-detail-image"
          />
        </div>
        <div className="product-detail-copy">
          <Badge>{product.category}</Badge>
          <h1 className="product-detail-title">{product.name}</h1>
          <p className="product-detail-price">${product.price}</p>
          <p className="product-description">{product.description}</p>
          <FitVerdict key={product.id} product={product} />
          <ProductActions key={`actions-${product.id}`} product={product} />
        </div>
      </div>
      <Card className="size-chart-card">
        <div className="size-chart-heading">
          <div>
            <h2 className="section-title">Size guide</h2>
            <p className="section-text">
              Garment measurements in centimetres. Stock is updated with this
              sample catalogue.
            </p>
          </div>
          <Badge>Size & stock</Badge>
        </div>
        <div className="table-scroll">
          <table className="size-chart">
            <thead>
              <tr>
                <th>Size</th>
                <th>Chest</th>
                <th>Waist</th>
                <th>Hips</th>
                <th>Shoulder</th>
                <th>Sleeve</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {product.sizeChart.map((row) => (
                <tr key={row.size}>
                  <th scope="row">{row.size}</th>
                  <td>{row.measurements.chest ?? "—"}</td>
                  <td>{row.measurements.waist ?? "—"}</td>
                  <td>{row.measurements.hips ?? "—"}</td>
                  <td>{row.measurements.shoulder ?? "—"}</td>
                  <td>{row.measurements.sleeve ?? "—"}</td>
                  <td>
                    <span
                      className={
                        row.stock > 0 ? "stock-available" : "stock-empty"
                      }
                    >
                      {row.stock > 0 ? `${row.stock} available` : "Sold out"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  );
}
