import { NextRequest, NextResponse } from "next/server";

const CHANNEL3_URL = "https://api.trychannel3.com/v1/search";
const FASHION_CATEGORY_ID = "xoN";

export async function POST(request: NextRequest) {
  const apiKey = process.env.CHANNEL3_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Product search is not configured yet. Add CHANNEL3_API_KEY to the server environment." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const input = body as {
    query?: unknown;
    minPrice?: unknown;
    maxPrice?: unknown;
    pageToken?: unknown;
  };
  const query = typeof input.query === "string" ? input.query.trim() : "";
  const minPrice = typeof input.minPrice === "number" ? input.minPrice : undefined;
  const maxPrice = typeof input.maxPrice === "number" ? input.maxPrice : undefined;
  const pageToken = typeof input.pageToken === "string" ? input.pageToken : undefined;

  if (!query && !pageToken) {
    return NextResponse.json({ error: "Enter something to search for." }, { status: 400 });
  }
  if (query.length > 180) {
    return NextResponse.json({ error: "Search must be 180 characters or fewer." }, { status: 400 });
  }
  if ((minPrice !== undefined && minPrice < 0) || (maxPrice !== undefined && maxPrice < 0) || (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice)) {
    return NextResponse.json({ error: "Enter a valid price range." }, { status: 400 });
  }

  const filters: Record<string, unknown> = { category_ids: [FASHION_CATEGORY_ID] };
  if (minPrice !== undefined || maxPrice !== undefined) {
    filters.price = {
      ...(minPrice !== undefined ? { min_price: minPrice } : {}),
      ...(maxPrice !== undefined ? { max_price: maxPrice } : {}),
    };
  }

  try {
    const response = await fetch(CHANNEL3_URL, {
      method: "POST",
      headers: {
        "x-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...(query ? { query } : {}),
        filters,
        limit: 20,
        ...(pageToken ? { page_token: pageToken } : {}),
      }),
      cache: "no-store",
    });

    const data: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      if (response.status === 429) {
        return NextResponse.json(
          { error: "Search limit reached. Please wait a moment and try again." },
          { status: 429, headers: { "Retry-After": response.headers.get("Retry-After") ?? "5" } },
        );
      }
      console.error("Channel3 search failed:", response.status, data);
      return NextResponse.json(
        { error: response.status >= 500 ? "The product search service is temporarily unavailable." : "We couldn't complete that search. Try a different phrase." },
        { status: response.status >= 500 ? 502 : response.status },
      );
    }

    return NextResponse.json(data, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (error) {
    console.error("Channel3 request error:", error);
    return NextResponse.json(
      { error: "Unable to reach the product search service. Check your connection and try again." },
      { status: 502 },
    );
  }
}
