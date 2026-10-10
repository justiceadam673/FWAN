import { collection, doc, getDocs, onSnapshot, query, updateDoc, where } from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { currentUser, normalizeDocument } from "./helpers";

const notificationsRef = collection(db, "notifications");

export async function list(params = {}) {
  const user = currentUser();
  if (!user) return { data: [], meta: { unread: 0 } };
  const snapshot = await getDocs(query(notificationsRef, where("userId", "==", user.uid)));
  const data = snapshot.docs.map(normalizeDocument).slice(0, Number(params.limit) || 30);
  return { data, meta: { unread: data.filter((item) => !item.read).length } };
}

export async function unread() {
  const response = await list({ limit: 1000 });
  return response.meta.unread;
}

export async function read(id) {
  await updateDoc(doc(db, "notifications", id), { read: true });
  return { id, read: true };
}

export async function readAll() {
  const user = currentUser();
  if (!user) return { updated: 0 };
  const snapshot = await getDocs(query(notificationsRef, where("userId", "==", user.uid), where("read", "==", false)));
  await Promise.all(snapshot.docs.map((item) => updateDoc(item.ref, { read: true })));
  return { updated: snapshot.size };
}

export function subscribe(onChange) {
  const user = currentUser();
  if (!user) return () => {};
  return onSnapshot(query(notificationsRef, where("userId", "==", user.uid)), (snapshot) => {
    onChange(snapshot.docs.map(normalizeDocument));
  });
}
