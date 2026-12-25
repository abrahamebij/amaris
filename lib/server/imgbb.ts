const MAX_FILE_SIZE = 8 * 1024 * 1024;

/** Copies a temporary image link to ImgBB and returns the permanent one. */
export async function copyToImgbb(source: string) {
  const key = process.env.IMGBB_API_KEY;
  if (!key) throw new Error("IMGBB_API_KEY is not set.");

  const image = await fetch(source, { cache: "no-store", signal: AbortSignal.timeout(15000) });
  if (!image.ok || !image.headers.get("content-type")?.startsWith("image/"))
    throw new Error("The try-on image couldn’t be fetched.");
  const blob = await image.blob();
  if (blob.size > MAX_FILE_SIZE) throw new Error("The try-on image is too large.");

  const form = new FormData();
  form.append("image", blob, "try-on.jpg");
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(key)}`, {
    method: "POST",
    body: form,
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.data?.url) throw new Error("ImgBB upload failed.");
  return result.data.url as string;
}
