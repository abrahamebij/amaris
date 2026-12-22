import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 8 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: Request) {
  try {
    const imgbbApiKey = process.env.IMGBB_API_KEY;
    const firebaseApiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

    if (!imgbbApiKey || !firebaseApiKey) {
      console.error("Missing IMGBB_API_KEY or Firebase API key.");
      return NextResponse.json(
        { error: "Image upload is not configured." },
        { status: 500 },
      );
    }

    const authorization = request.headers.get("authorization");
    const idToken = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];

    if (!idToken) {
      return NextResponse.json({ error: "Sign-in required." }, { status: 401 });
    }

    // Verify the Firebase ID token before allowing this account to use the upload route.
    const identityResponse = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
        cache: "no-store",
      },
    );

    if (!identityResponse.ok) {
      return NextResponse.json(
        { error: "Your session has expired. Sign in again." },
        { status: 401 },
      );
    }

    const formData = await request.formData();
    const image = formData.get("image");

    if (!(image instanceof File)) {
      return NextResponse.json(
        { error: "Choose an image to upload." },
        { status: 400 },
      );
    }

    if (!ALLOWED_TYPES.has(image.type)) {
      return NextResponse.json(
        { error: "Use a JPG, PNG or WebP image." },
        { status: 415 },
      );
    }

    if (image.size === 0 || image.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "The image must be smaller than 8 MB." },
        { status: 413 },
      );
    }

    const uploadData = new FormData();
    uploadData.append("image", image, image.name);

    const imgbbResponse = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(imgbbApiKey)}`,
      {
        method: "POST",
        body: uploadData,
        cache: "no-store",
      },
    );

    const result = await imgbbResponse.json();

    if (!imgbbResponse.ok || !result?.success || !result?.data?.url) {
      console.error("ImgBB upload failed:", result?.error ?? result);
      return NextResponse.json(
        {
          error:
            "The reference picture could not be uploaded. Please try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ imageUrl: result.data.url });
  } catch (error) {
    console.error("Reference image upload error:", error);
    return NextResponse.json(
      { error: "Something went wrong while uploading the picture." },
      { status: 500 },
    );
  }
}
