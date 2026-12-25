import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";

export type Poll = { ownerId: string; images: string[] };

export async function createPoll(ownerId: string, images: string[]) {
  const { db } = getFirebase();
  const saved = await addDoc(collection(db, "polls"), { ownerId, images, createdAt: serverTimestamp() });
  return saved.id;
}

export async function loadPoll(id: string) {
  const { db } = getFirebase();
  const snapshot = await getDoc(doc(db, "polls", id));
  return snapshot.exists() ? (snapshot.data() as Poll) : null;
}

export async function loadVotes(id: string) {
  const { db } = getFirebase();
  const snapshot = await getDocs(collection(db, "polls", id, "votes"));
  return snapshot.docs.map((vote) => ({ voterId: vote.id, choice: vote.data().choice as number }));
}

// One document per voter, so each account votes once.
export async function castVote(id: string, voterId: string, choice: number) {
  const { db } = getFirebase();
  await setDoc(doc(db, "polls", id, "votes", voterId), { choice });
}

export async function deletePoll(id: string) {
  const { db } = getFirebase();
  await deleteDoc(doc(db, "polls", id));
}
