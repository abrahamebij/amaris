"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiDownload, FiLoader, FiTrash2 } from "react-icons/fi";
import { useAuth } from "@/components/auth/auth-provider";
import { FittingRoom } from "@/components/store/fitting-room";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/products";
import {
  deleteTryOnImage,
  downloadTryOnImage,
  loadTryOnGallery,
  type TryOnGalleryItem,
} from "@/lib/tryon-gallery";

export default function GalleryPage() {
  const { user, loading, signIn } = useAuth();
  const [gallery, setGallery] = useState<{ uid: string; items: TryOnGalleryItem[] } | null>(null);
  const [error, setError] = useState("");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    loadTryOnGallery(user.uid)
      .then((items) => active && setGallery({ uid: user.uid, items }))
      .catch(() => {
        if (!active) return;
        setError("Your gallery couldn’t be loaded. Please refresh and try again.");
        setGallery({ uid: user.uid, items: [] });
      });
    return () => {
      active = false;
    };
  }, [user]);

  // Derived, so another account's images never show while loading.
  const items = user && gallery?.uid === user.uid ? gallery.items : [];
  const busy = Boolean(user) && gallery?.uid !== user?.uid;

  async function download(item: TryOnGalleryItem) {
    if (downloadingId || !user) return;
    setError("");
    setDownloadingId(item.id);
    try {
      await downloadTryOnImage(item.imageUrl, `amaris-try-on-${item.productId}.jpg`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Download failed.");
    } finally {
      setDownloadingId(null);
    }
  }

  async function remove(item: TryOnGalleryItem) {
    if (!user || deletingId) return;
    setError("");
    setDeletingId(item.id);
    try {
      await deleteTryOnImage(user.uid, item.id);
      setGallery((current) =>
        current && { ...current, items: current.items.filter((saved) => saved.id !== item.id) },
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not delete this image.");
    } finally {
      setDeletingId(null);
    }
  }

  if (loading || busy) return <section className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center" role="status"><p className="section-text">Loading your gallery…</p></section>;
  if (!user) {
    return (
      <section className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center">
        <h1 className="section-title">Your gallery</h1>
        <p className="section-text">Sign in to see your saved try-on images.</p>
        <Button onClick={() => signIn()}>Sign in with Google</Button>
      </section>
    );
  }

  return (
    <section className="section min-h-[calc(100svh-8rem)]">
      <h1 className="section-title">Your gallery</h1>
      <p className="section-text">Your saved looks, all in one place.</p>
      {error && <p className="form-error mt-4" role="alert">{error}</p>}
      {items.length === 0 ? (
        <div className="flex min-h-[calc(100svh-8rem)] w-full flex-col items-center justify-center gap-3 text-center"><p className="section-text">Your gallery is empty. Try on a product to save your first look.</p><Link className="text-link" href="/shop">Explore the shop</Link></div>
      ) : (
        <>
        <FittingRoom uid={user.uid} items={items} />
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => {
            const localProduct = products.some((product) => product.id === item.productId);
            const detailsHref = localProduct ? `/product/${encodeURIComponent(item.productId)}` : `/shop/${encodeURIComponent(item.productId)}`;
            return (
              <article className="overflow-hidden rounded-xl border border-line bg-surface" key={item.id}>
                <div className="overlay-anchor">
                  <Image src={item.imageUrl} alt="Saved AI try-on" width={600} height={800} unoptimized className="aspect-[3/4] w-full bg-fill object-cover" />
                  <button
                    type="button"
                    className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-danger text-white shadow-sm transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
                    aria-label="Delete saved try-on"
                    title="Delete image"
                    disabled={deletingId !== null}
                    onClick={() => remove(item)}
                  >
                    {deletingId === item.id ? <FiLoader className="animate-spin" aria-hidden="true" /> : <FiTrash2 aria-hidden="true" />}
                  </button>
                </div>
                <div className="gallery-card-actions">
                  <Button variant="secondary" disabled={downloadingId !== null} onClick={() => download(item)}>
                    {downloadingId === item.id ? <><FiLoader className="animate-spin" aria-hidden="true" /> Downloading</> : <><FiDownload aria-hidden="true" /> Download</>}
                  </Button>
                  <Link className="button button-primary" href={detailsHref}>See more</Link>
                </div>
              </article>
            );
          })}
        </div>
        </>
      )}
    </section>
  );
}
