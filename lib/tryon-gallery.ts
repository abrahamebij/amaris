import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";

export type TryOnGalleryItem = {
  id: string;
  productId: string;
  imageUrl: string;
  createdAt?: { toDate: () => Date };
};

export async function saveTryOnImage(
  uid: string,
  productId: string,
  imageUrl: string,
) {
  const { db } = getFirebase();
  const gallery = collection(db, "users", uid, "tryonGallery");
  const existing = await getDocs(query(gallery, where("imageUrl", "==", imageUrl)));
  const match = existing.docs.find((item) => item.data().productId === productId);
  if (match) return match.id;
  const saved = await addDoc(gallery, {
    productId,
    imageUrl,
    createdAt: serverTimestamp(),
  });
  return saved.id;
}

export async function loadTryOnGallery(uid: string) {
  const { db } = getFirebase();
  const galleryQuery = query(
    collection(db, "users", uid, "tryonGallery"),
    orderBy("createdAt", "desc"),
  );
  const snapshot = await getDocs(galleryQuery);
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...(item.data() as Omit<TryOnGalleryItem, "id">),
  }));
}

export async function downloadTryOnImage(imageUrl: string, filename: string) {
  const { auth } = getFirebase();
  const user = auth.currentUser;
  if (!user) throw new Error("Sign in again to download this image.");
  const token = await user.getIdToken();
  const response = await fetch(`/api/image-download?url=${encodeURIComponent(imageUrl)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? "Could not download this try-on image.");
  }
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
}

export async function deleteTryOnImage(uid: string, itemId: string) {
  const { db } = getFirebase();
  await deleteDoc(doc(db, "users", uid, "tryonGallery", itemId));
}
