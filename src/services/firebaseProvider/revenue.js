import { addDoc, collection, deleteDoc, doc, getDocs, query, serverTimestamp, where } from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { currentUser, normalizeDocument } from "./helpers";

const revenueRef = collection(db, "revenue");

export async function list() {
  const user = currentUser();
  const snapshot = user
    ? await getDocs(query(revenueRef, where("userId", "==", user.uid)))
    : await getDocs(revenueRef);
  return snapshot.docs.map(normalizeDocument);
}

export async function summary(year = new Date().getFullYear()) {
  const months = Array.from({ length: 12 }, (_, index) => ({
    month: new Date(Number(year), index, 1).toLocaleString("en", { month: "short" }),
    total: 0,
    orders: 0,
    manual: 0,
  }));
  const user = currentUser();
  if (!user) return { year: Number(year), months };
  const paidOffers = await getDocs(query(
    collection(db, "offers"),
    where("farmerId", "==", user.uid),
    where("status", "==", "Paid"),
  ));
  for (const offer of paidOffers.docs) {
    const data = offer.data();
    const date = data.paymentDate?.toDate?.() || data.timestamp?.toDate?.() || (data.date ? new Date(data.date) : null);
    if (!date || date.getFullYear() !== Number(year)) continue;
    const month = months[date.getMonth()];
    month.total += Number(data.totalValue) || 0;
    month.orders += 1;
  }
  return { year: Number(year), months };
}

export async function add(body) {
  const user = currentUser();
  const result = await addDoc(revenueRef, { ...body, userId: user?.uid, createdAt: serverTimestamp() });
  return { id: result.id, ...body, amount: Number(body.amount) };
}

export async function remove(id) {
  await deleteDoc(doc(db, "revenue", id));
  return { id };
}
