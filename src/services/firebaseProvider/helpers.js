import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../FireBaseConfig";

export const currentUser = () => auth.currentUser;

export async function currentProfile() {
  const user = auth.currentUser;
  if (!user) return null;
  const profile = await getDoc(doc(db, "users", user.uid));
  return profile.exists() ? { uid: user.uid, ...profile.data() } : null;
}

export function normalizeDocument(snapshot) {
  const data = snapshot.data();
  const id = snapshot.id;
  const normalized = {
    ...data,
    id,
    docId: id,
    uid: data.uid || data.userId || data.buyerId || data.farmerId || id,
    product: data.product || data.prod || "",
    prod: data.prod || data.product || "",
  };
  for (const key of ["createdAt", "updatedAt", "date", "timestamp", "deliveryDate", "paymentDate"]) {
    const value = normalized[key];
    if (value?.toDate) normalized[key] = value.toDate().toISOString();
    else if (value instanceof Date) normalized[key] = value.toISOString();
  }
  for (const key of ["quantity", "price", "offerPrice", "totalValue", "amount"]) {
    if (normalized[key] !== undefined && normalized[key] !== "") {
      const number = Number(String(normalized[key]).replace(/[^0-9.-]/g, ""));
      if (Number.isFinite(number)) normalized[key] = number;
    }
  }
  return normalized;
}
