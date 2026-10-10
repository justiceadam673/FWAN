import { collection, doc, getDoc, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { normalizeDocument } from "./helpers";

export async function list() {
  const snapshot = await getDocs(collection(db, "vehicleTracking"));
  return snapshot.docs.map(normalizeDocument);
}

export async function get(orderId) {
  const snapshot = await getDoc(doc(db, "vehicleTracking", orderId));
  return snapshot.exists() ? normalizeDocument(snapshot) : null;
}

export async function sendLocation() {
  throw new Error("Live GPS sharing is only available on the Express backend.");
}

export async function startDemo(orderId) {
  const snapshot = await getDoc(doc(db, "vehicleTracking", orderId));
  return snapshot.exists() ? normalizeDocument(snapshot) : null;
}

export async function stopDemo(orderId) {
  return get(orderId);
}

export function subscribe(orderId, onChange) {
  return onSnapshot(doc(db, "deliveries", orderId || "vehicle-001"), (snapshot) => {
    onChange(snapshot.exists() ? { id: snapshot.id, ...snapshot.data(), source: "simulated" } : null);
  });
}
