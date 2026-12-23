const BASE = "https://api.clothsyai.fabricvton.com/api/v1";

const messages: Record<string, string> = {
  INSUFFICIENT_CREDITS: "Try-on credits have run out.",
  PERSON_PHOTO_REJECTED:
    "Your photo must clearly show one adult. Update your reference picture.",
  UNSUPPORTED_IMAGE:
    "Re-upload your reference picture on your profile, then try again.",
  IMAGE_TOO_LARGE:
    "Re-upload your reference picture on your profile, then try again.",
  RATE_LIMITED: "Too many try-ons. Wait a minute and try again.",
};

export async function clothsy(path: string, init: RequestInit = {}) {
  const key = process.env.CLOTHSY_API_KEY;
  if (!key) throw new Error("Try-on is not configured.");
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${key}`);
  const response = await fetch(`${BASE}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    console.error("Clothsy error:", response.status, body);
    throw new Error(
      messages[body.code] ?? "Try-on is unavailable. Please try again.",
    );
  }
  return body;
}
