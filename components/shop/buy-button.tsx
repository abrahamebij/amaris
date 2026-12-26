"use client";

import { FiArrowUpRight } from "react-icons/fi";
import { track } from "@/lib/track";

type Props = { url: string; retailer: string; productId: string; soldOut: boolean };

export function BuyButton({ url, retailer, productId, soldOut }: Props) {
  if (soldOut) return <p className="section-text">Sold out at {retailer}.</p>;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="button button-primary buy-button"
      onClick={() => track("buy_click", productId)}
    >
      Buy at {retailer} <FiArrowUpRight aria-hidden="true" />
    </a>
  );
}
