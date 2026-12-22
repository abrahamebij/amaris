import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";
import type { Measurements, Unit } from "@/lib/measurements";

export type Profile = { measurements: Measurements; unit: Unit };

export async function loadProfile(uid: string) {
  const snapshot = await getDoc(doc(getFirebase().db, "users", uid));
  return snapshot.exists() ? (snapshot.data() as Profile) : null;
}

export async function saveProfile(uid: string, profile: Profile) {
  await setDoc(doc(getFirebase().db, "users", uid), {
    ...profile,
    updatedAt: serverTimestamp(),
  });
}
