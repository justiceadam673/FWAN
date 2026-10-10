import { collection, getDocs } from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { currentUser, normalizeDocument } from "./helpers";
import { list as listOffers } from "./offers";

export async function dashboard() {
  const user = currentUser();
  const listingsSnapshot = await getDocs(collection(db, "farmers_listings"));
  const listings = listingsSnapshot.docs.map(normalizeDocument).filter((item) => !user || item.uid === user.uid || item.userId === user.uid);
  const offers = await listOffers();
  const paid = offers.filter((item) => ["Paid", "Completed"].includes(item.status));
  return {
    listings: listings.length,
    offers: offers.length,
    orders: paid.length,
    revenue: paid.reduce((total, item) => total + Number(item.totalValue || 0), 0),
  };
}

export async function prices() {
  const snapshot = await getDocs(collection(db, "farmers_listings"));
  const listings = snapshot.docs.map(normalizeDocument);
  return { reference: listings, platformStats: { listingCount: listings.length } };
}
