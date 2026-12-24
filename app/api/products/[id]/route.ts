import { NextResponse } from "next/server";
import { getChannel3Product } from "@/lib/server/channel3";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const product = await getChannel3Product(id);
    if (!product) return NextResponse.json({ error: "Product not found." }, { status: 404 });
    return NextResponse.json(product);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load the product.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
