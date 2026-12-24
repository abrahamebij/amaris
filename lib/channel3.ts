export type Channel3Price = {
  price?: number;
  amount?: number;
  currency?: string;
  compare_at_price?: number;
};

export type Channel3Offer = {
  url?: string;
  domain?: string;
  price?: Channel3Price | number;
  availability?: string;
};

export type Channel3Image = string | { url?: string; src?: string; is_main_image?: boolean };

export type Channel3Product = {
  id: string;
  title: string;
  description?: string;
  images?: Channel3Image[];
  brands?: { id?: string; name?: string }[];
  category?: { slug?: string; title?: string };
  offers?: Channel3Offer[];
  variants?: {
    options?: { name: string; values: { label: string; exists?: boolean; available?: string }[] }[];
  };
  structured_attributes?: Record<string, unknown>;
};

export type Channel3SearchResponse = {
  products: Channel3Product[];
  next_page_token?: string | null;
};

export function getImageUrl(image?: Channel3Image) {
  if (typeof image === "string") return image;
  return image?.url ?? image?.src ?? "";
}

export function getProductImage(product: Channel3Product) {
  const main = product.images?.find((image) => typeof image !== "string" && image.is_main_image);
  return getImageUrl(main ?? product.images?.[0]);
}

export function getBestOffer(product: Channel3Product) {
  return [...(product.offers ?? [])].sort((a, b) => {
    const stockOrder = Number(a.availability === "OutOfStock") - Number(b.availability === "OutOfStock");
    if (stockOrder) return stockOrder;
    const aPrice = getOfferPrice(a);
    const bPrice = getOfferPrice(b);
    if (aPrice === null) return 1;
    if (bPrice === null) return -1;
    return aPrice - bPrice;
  })[0];
}

export function getOfferPrice(offer?: Channel3Offer) {
  if (!offer) return null;
  if (typeof offer.price === "number") return offer.price;
  return offer.price?.price ?? offer.price?.amount ?? null;
}

export function getOfferCurrency(offer?: Channel3Offer) {
  return typeof offer?.price === "object" ? offer.price.currency ?? "USD" : "USD";
}

export function formatOfferPrice(offer?: Channel3Offer) {
  const price = getOfferPrice(offer);
  if (price === null) return "Price unavailable";
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: getOfferCurrency(offer),
      maximumFractionDigits: 2,
    }).format(price);
  } catch {
    return `${getOfferCurrency(offer)} ${price}`;
  }
}

export function getMerchantName(offer?: Channel3Offer) {
  if (!offer?.domain) return "Retailer";
  return offer.domain.replace(/^www\./, "");
}
