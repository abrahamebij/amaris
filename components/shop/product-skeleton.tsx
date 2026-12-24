export function ProductSkeleton() {
  return (
    <section className="section product-detail" role="status" aria-label="Loading product">
      <div className="product-detail-grid">
        <div className="skeleton aspect-square" />
        <div className="product-detail-copy">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-9 w-full" />
          <div className="skeleton h-7 w-28" />
          <div className="skeleton h-20 w-full" />
          <div className="skeleton h-11 w-full max-w-sm" />
        </div>
      </div>
    </section>
  );
}
