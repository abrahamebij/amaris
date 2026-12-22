import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";

import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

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

export async function saveProfile(uid: string, profile: ProfileInput) {
  const { referenceImage, ...data } = profile;

  const { db, storage } = getFirebase();

  const existing = await loadProfile(uid);

  let referenceImageUrl = existing?.referenceImageUrl ?? "";

  if (referenceImage) {
    const imageRef = ref(
      storage,
      `users/${uid}/reference/${Date.now()}-${referenceImage.name}`,
    );

    await uploadBytes(imageRef, referenceImage, {
      contentType: referenceImage.type,
    });

    referenceImageUrl = await getDownloadURL(imageRef);
  }

  await setDoc(doc(db, "users", uid), {
    ...existing,
    ...data,
    referenceImageUrl,
    updatedAt: serverTimestamp(),
  });
}
