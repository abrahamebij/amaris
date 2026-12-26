import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { getFirebase } from "@/lib/firebase";

export type EventName = "tryon" | "share" | "buy_click";
export type Verdict = "yes" | "no" | "looks_off";

/** Anonymous funnel count. No account ID is sent, and failures never block the shopper. */
export function track(name: EventName, productId = "") {
  try {
    const { db } = getFirebase();
    void addDoc(collection(db, "events"), { name, productId, createdAt: serverTimestamp() }).catch(() => {});
  } catch {
    // Analytics is optional.
  }
}

export async function saveVerdict(uid: string, productId: string, verdict: Verdict) {
  const { db } = getFirebase();
  await addDoc(collection(db, "feedback"), { uid, productId, verdict, createdAt: serverTimestamp() });
}

export async function requestPilot(request: { store: string; email: string; website: string }) {
  const { db } = getFirebase();
  await addDoc(collection(db, "pilotRequests"), { ...request, createdAt: serverTimestamp() });
}
