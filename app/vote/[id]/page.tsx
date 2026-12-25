import type { Metadata } from "next";
import { Suspense } from "react";
import { VoteView } from "@/components/vote/vote-view";

export const metadata: Metadata = { title: "Which one? | Amaris", robots: { index: false } };

async function Vote({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <VoteView id={id} />;
}

export default function VotePage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="section section-text">Loading…</p>}>
      <Vote params={params} />
    </Suspense>
  );
}
