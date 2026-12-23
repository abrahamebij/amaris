import type { FieldKey } from "@/lib/measurements";

export const categories = ["Shirts", "Knitwear", "Sweatshirts"] as const;

export type Category = (typeof categories)[number];
export type SizeChartRow = {
  size: string;
  measurements: Partial<Record<FieldKey, number>>;
  stock: number;
};

export type Product = {
  id: string;
  name: string;
  category: Category;
  image: string;
  price: number;
  description: string;
  sizeChart: SizeChartRow[];
};

const shirtSizes: SizeChartRow[] = [
  {
    size: "S",
    measurements: { chest: 96, waist: 92, hips: 98, shoulder: 42, sleeve: 61 },
    stock: 7,
  },
  {
    size: "M",
    measurements: {
      chest: 102,
      waist: 98,
      hips: 104,
      shoulder: 44,
      sleeve: 62,
    },
    stock: 12,
  },
  {
    size: "L",
    measurements: {
      chest: 108,
      waist: 104,
      hips: 110,
      shoulder: 46,
      sleeve: 63,
    },
    stock: 8,
  },
  {
    size: "XL",
    measurements: {
      chest: 116,
      waist: 112,
      hips: 118,
      shoulder: 48,
      sleeve: 64,
    },
    stock: 4,
  },
];

const relaxedSizes: SizeChartRow[] = [
  {
    size: "S",
    measurements: {
      chest: 104,
      waist: 100,
      hips: 106,
      shoulder: 44,
      sleeve: 61,
    },
    stock: 5,
  },
  {
    size: "M",
    measurements: {
      chest: 110,
      waist: 106,
      hips: 112,
      shoulder: 46,
      sleeve: 62,
    },
    stock: 9,
  },
  {
    size: "L",
    measurements: {
      chest: 116,
      waist: 112,
      hips: 118,
      shoulder: 48,
      sleeve: 63,
    },
    stock: 6,
  },
  {
    size: "XL",
    measurements: {
      chest: 124,
      waist: 120,
      hips: 126,
      shoulder: 50,
      sleeve: 64,
    },
    stock: 3,
  },
];

export const products: Product[] = [
  {
    id: "style-1",
    name: "Everyday Hoodie",
    category: "Sweatshirts",
    image: "/clothes/1.png",
    price: 32,
    description:
      "A relaxed pullover hoodie with a soft feel and an easy everyday shape.",
    sizeChart: relaxedSizes,
  },
  {
    id: "style-2",
    name: "Heritage Stripe Polo",
    category: "Knitwear",
    image: "/clothes/2.png",
    price: 79,
    description:
      "A long-sleeve striped knit polo with a clean, classic collar.",
    sizeChart: shirtSizes,
  },
  {
    id: "style-3",
    name: "Colourblock Knit",
    category: "Knitwear",
    image: "/clothes/3.png",
    price: 45,
    description:
      "A colourblock crew-neck knit designed for comfortable layering.",
    sizeChart: relaxedSizes,
  },
  {
    id: "style-4",
    name: "Check Short-Sleeve Shirt",
    category: "Shirts",
    image: "/clothes/4.png",
    price: 58,
    description:
      "A short-sleeve checked shirt that works on its own or layered.",
    sizeChart: shirtSizes.map((row) => ({
      ...row,
      measurements: { ...row.measurements, sleeve: 24 },
    })),
  },
  {
    id: "style-5",
    name: "Forest Crewneck",
    category: "Sweatshirts",
    image: "/clothes/5.png",
    price: 36,
    description: "A simple crewneck sweatshirt in a deep forest-green shade.",
    sizeChart: relaxedSizes,
  },
  {
    id: "style-6",
    name: "Varsity Graphic Tee",
    category: "Shirts",
    image: "/clothes/6.png",
    price: 64,
    description: "A sporty graphic top with contrast trim and a relaxed fit.",
    sizeChart: shirtSizes.map((row) => ({
      ...row,
      measurements: { ...row.measurements, sleeve: 24 },
    })),
  },
  {
    id: "style-7",
    name: "Textured Knit Polo",
    category: "Knitwear",
    image: "/clothes/7.png",
    price: 28,
    description: "A textured short-sleeve polo with a subtle, refined finish.",
    sizeChart: shirtSizes.map((row) => ({
      ...row,
      measurements: { ...row.measurements, sleeve: 24 },
    })),
  },
  {
    id: "style-8",
    name: "Green Stripe Rugby",
    category: "Shirts",
    image: "/clothes/8.png",
    price: 70,
    description:
      "A bold striped long-sleeve rugby shirt with a classic sporty feel.",
    sizeChart: shirtSizes,
  },
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}
