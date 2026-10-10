import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { currentProfile, currentUser, normalizeDocument } from "./helpers";

const offersRef = collection(db, "offers");

export async function list(params = {}) {
  const user = currentUser();
  if (!user) return [];
  const profile = await currentProfile();
  const key = profile?.role === "farmer" ? "farmerId" : "buyerId";
  const snapshot = await getDocs(query(offersRef, where(key, "==", user.uid)));
  let offers = snapshot.docs.map(normalizeDocument);
  const listingsSnapshot = await getDocs(collection(db, "farmers_listings"));
  const listingsById = new Map(listingsSnapshot.docs.map((listing) => [listing.id, listing.data()]));
  offers = offers.map((offer) => ({
    ...offer,
    image: offer.image || listingsById.get(offer.listingId)?.image || null,
  }));
  if (params.status) {
    const statuses = String(params.status).split(",");
    offers = offers.filter((offer) => statuses.includes(offer.status));
  }
  return offers;
}

export async function get(id) {
  const snapshot = await getDoc(doc(db, "offers", id));
  if (!snapshot.exists()) throw new Error("Offer not found.");
  return normalizeDocument(snapshot);
}

export async function create(body) {
  const user = currentUser();
  const profile = await currentProfile();
  const listingSnapshot = await getDoc(doc(db, "farmers_listings", body.listingId));
  if (!user || !listingSnapshot.exists()) throw new Error("Listing not found.");
  const listing = listingSnapshot.data();
  const quantity = Number(body.quantity);
  const offerPrice = Number(body.offerPrice);
  const result = await addDoc(offersRef, {
    listingId: body.listingId,
    farmerId: listing.userId,
    buyerId: user.uid,
    buyerName: profile?.name || user.displayName || user.email,
    product: listing.prod || listing.product,
    deliveryDate: body.deliveryDate,
    deliveryLocation: body.deliveryLocation,
    messageToFarmer: body.messageToFarmer || "",
    offerPrice,
    quantity,
    totalValue: offerPrice * quantity,
    status: "Pending",
    timestamp: serverTimestamp(),
  });
  return get(result.id);
}

export async function accept(id) {
  await updateDoc(doc(db, "offers", id), { status: "Accepted" });
  return get(id);
}

export async function reject(id, reason) {
  await updateDoc(doc(db, "offers", id), { status: "Rejected", rejectionReason: reason || "" });
  return get(id);
}

export async function counter() {
  throw new Error("Counter-offers are only available on the Express backend.");
}

export async function acceptCounter() {
  throw new Error("Counter-offers are only available on the Express backend.");
}

export async function cancel(id) {
  throw new Error("Offer cancellation is only available on the Express backend.");
}

export async function setDelivery() {
  throw new Error("Delivery status actions are only available on the Express backend.");
}

export async function confirmReceipt() {
  throw new Error("Receipt confirmation is only available on the Express backend.");
}

export function subscribe(onChange) {
  const user = currentUser();
  if (!user) return () => {};
  let stopped = false;
  let unsubscribe = () => {};
  currentProfile().then((profile) => {
    if (stopped) return;
    const key = profile?.role === "farmer" ? "farmerId" : "buyerId";
    unsubscribe = onSnapshot(query(offersRef, where(key, "==", user.uid)), (snapshot) => {
      onChange(snapshot.docs.map(normalizeDocument));
    });
  });
  return () => {
    stopped = true;
    unsubscribe();
  };
}
