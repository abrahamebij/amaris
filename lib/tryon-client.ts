import type { User } from "firebase/auth";

const DAY = 23 * 60 * 60 * 1000;

async function call(user: User, url: string, init: RequestInit = {}) {
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${await user.getIdToken()}`,
  };
  const response = await fetch(url, { ...init, headers });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? "Try-on failed.");
  return body;
}

export function savedResult(key: string): string | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    return saved && Date.now() - saved.at < DAY ? saved.url : null;
  } catch {
    return null;
  }
}

export async function runTryOn(
  user: User,
  productId: string,
  photoUrl: string,
  cacheKey: string,
) {
  const requestId = `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
  const { id } = await call(user, "/api/tryon", {
    method: "POST",
    body: JSON.stringify({ productId, photoUrl, consent: true, requestId }),
  });

  for (let attempt = 0; attempt < 45; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    const { status, resultUrl } = await call(user, `/api/tryon/${id}`);
    if (status === "failed")
      throw new Error("That try-on failed. No credit was used.");
    if (status === "success") {
      try {
        localStorage.setItem(
          cacheKey,
          JSON.stringify({ url: resultUrl, at: Date.now() }),
        );
      } catch {}
      return resultUrl as string;
    }
  }
  throw new Error("This is taking too long. Please try again.");
}
