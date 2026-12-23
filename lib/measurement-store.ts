import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { compressImage } from "@/lib/compress-image";
import { getFirebase } from "@/lib/firebase";
import type { Measurements, Unit } from "@/lib/measurements";

export type Profile = {
  name: string;
  referenceImageUrl: string;
  measurements: Measurements;
  unit: Unit;
};

type ProfileInput = Partial<Pick<Profile, "name" | "measurements" | "unit">> & {
  referenceImage?: File;
};

export async function loadProfile(uid: string) {
  const snapshot = await getDoc(doc(getFirebase().db, "users", uid));
  return snapshot.exists() ? (snapshot.data() as Profile) : null;
}

async function uploadReferenceImage(image: File) {
  const user = getFirebase().auth.currentUser;
  if (!user)
    throw new Error("You must be signed in to upload a reference picture.");

  const formData = new FormData();
  formData.append("image", await compressImage(image));
  const response = await fetch("/api/reference-image", {
    method: "POST",
    headers: { Authorization: `Bearer ${await user.getIdToken()}` },
    body: formData,
  });
  const result = await response.json();
  if (!response.ok || !result?.imageUrl) {
    throw new Error(result?.error ?? "Reference picture upload failed.");
  }
  return result.imageUrl as string;
}

export async function saveProfile(uid: string, profile: ProfileInput) {
  const { referenceImage, ...data } = profile;
  const { db } = getFirebase();
  const existing = await loadProfile(uid);
  let referenceImageUrl = existing?.referenceImageUrl ?? "";
  if (referenceImage)
    referenceImageUrl = await uploadReferenceImage(referenceImage);

  await setDoc(
    doc(db, "users", uid),
    {
      ...existing,
      ...data,
      referenceImageUrl,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
}
