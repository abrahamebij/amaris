import {
  addDoc,
  collection,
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
  const response = await fetch(imageUrl);
  if (!response.ok) throw new Error("Could not download this try-on image.");
  const blob = await response.blob();
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(objectUrl);
}
