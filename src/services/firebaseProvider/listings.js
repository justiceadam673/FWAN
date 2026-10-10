import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { currentProfile, currentUser, normalizeDocument } from "./helpers";

const listingsRef = collection(db, "farmers_listings");

async function enrichListing(snapshot) {
  const listing = snapshot.data();
  const offersSnapshot = await getDocs(query(
    collection(db, "offers"),
    where("listingId", "==", snapshot.id),
    where("status", "in", ["Accepted", "Paid", "Completed"]),
  ));
  const allOffersSnapshot = await getDocs(query(collection(db, "offers"), where("listingId", "==", snapshot.id)));
  const soldQuantity = offersSnapshot.docs.reduce((total, offer) => total + (Number(offer.data().quantity) || 0), 0);
  const reviewsSnapshot = await getDocs(collection(db, "farmers_listings", snapshot.id, "reviews"));
  const ratings = reviewsSnapshot.docs.map((review) => review.data().rating).filter((rating) => typeof rating === "number");
  const [quantityText, unit] = String(listing.quantity || "0 kg").split(" ");
  const remainingQuantity = Math.max(0, (Number.parseFloat(quantityText) || 0) - soldQuantity);
  return {
    ...normalizeDocument(snapshot),
    quantity: `${remainingQuantity} ${unit || "kg"}`.trim(),
    remainingQuantity,
    soldQuantity,
    offers: allOffersSnapshot.size,
    rating: ratings.length ? Number((ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length).toFixed(1)) : 0,
    isSoldOut: remainingQuantity === 0,
    status: remainingQuantity <= 0 ? "Sold Out" : listing.status || "In Stock",
  };
}

export async function list(params = {}) {
  const snapshot = await getDocs(listingsRef);
  let data = await Promise.all(snapshot.docs.map(enrichListing));
  if (params.q) data = data.filter((item) => item.product.toLowerCase().includes(params.q.toLowerCase()));
  if (params.product) data = data.filter((item) => item.product === params.product);
  if (params.sort === "price") data.sort((left, right) => Number(left.price) - Number(right.price));
  const page = Number(params.page) || 1;
  const limit = Number(params.limit) || data.length || 1;
  return { data: data.slice((page - 1) * limit, page * limit), meta: { page, limit, total: data.length } };
}

export async function mine() {
  const user = currentUser();
  if (!user) return [];
  const snapshot = await getDocs(query(listingsRef, where("userId", "==", user.uid)));
  return Promise.all(snapshot.docs.map(enrichListing));
}

export async function get(id) {
  const snapshot = await getDoc(doc(db, "farmers_listings", id));
  if (!snapshot.exists()) throw new Error("Listing not found.");
  return normalizeDocument(snapshot);
}

export async function create(body) {
  const user = currentUser();
  const profile = await currentProfile();
  if (!user) throw new Error("Please log in to add a listing.");
  const quantity = typeof body.quantity === "number" ? `${body.quantity} ${body.unit || "kg"}` : body.quantity;
  const listing = {
    userId: user.uid,
    farmer: profile?.name || user.displayName || user.email,
    prod: body.product || body.prod,
    quantity,
    price: Number(body.price),
    tier: body.tier,
    description: body.description,
    harvestDate: body.harvestDate,
    image: body.image || "",
    status: "In Stock",
    offers: 0,
    createdAt: serverTimestamp(),
  };
  const result = await addDoc(listingsRef, listing);
  return { id: result.id, ...listing, product: listing.prod, uid: user.uid };
}

export async function update(id, body) {
  const data = { ...body };
  if (data.product) {
    data.prod = data.product;
    delete data.product;
  }
  await updateDoc(doc(db, "farmers_listings", id), data);
  return get(id);
}

export async function remove(id) {
  await deleteDoc(doc(db, "farmers_listings", id));
  return { id };
}

export async function reviews(id) {
  const snapshot = await getDocs(collection(db, "farmers_listings", id, "reviews"));
  return snapshot.docs.map(normalizeDocument);
}

export async function addReview(id, body) {
  const user = currentUser();
  const profile = await currentProfile();
  const review = {
    reviewer: user?.displayName || user?.email?.split("@")[0] || "Anonymous",
    userId: user?.uid,
    rating: body.rating,
    comment: body.comment,
    date: new Date().toLocaleDateString(),
    timestamp: serverTimestamp(),
  };
  if (profile?.name) review.reviewer = profile.name;
  const result = await addDoc(collection(db, "farmers_listings", id, "reviews"), review);
  return { id: result.id, ...review, timestamp: new Date().toISOString() };
}

export function subscribe(onChange) {
  const user = currentUser();
  if (!user) return () => {};
  return onSnapshot(query(listingsRef, where("userId", "==", user.uid)), async (snapshot) => {
    onChange(await Promise.all(snapshot.docs.map(enrichListing)));
  });
}
