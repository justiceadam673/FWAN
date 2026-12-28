import Tomatoes from "../assets/img/tomatoes.webp";
import Potatoes from "../assets/img/potatoes.webp";
import Peppers from "../assets/img/peppers.webp";

const samplePhotos = [
  [/tomato/i, Tomatoes],
  [/potato/i, Potatoes],
  [/bell pepper|yellow pepper|green pepper/i, Peppers],
];

/** Older accounts have an email address as their name. Never show it. */
export function farmerName(listing) {
  const name = (listing?.farmer || "").trim();
  return !name || name.includes("@") ? "FWAN farmer" : name;
}

export function formatPrice(price) {
  const amount = Number(price);
  return amount > 0 ? `₦${amount.toLocaleString("en-NG")}` : "Price on request";
}

export function listingUnit(listing) {
  return (listing?.unit || String(listing?.quantity || "").split(" ")[1] || "").toLowerCase();
}

/** "92 bag" becomes "92 bags"; units like kg stay as they are. */
export function formatQuantity(listing) {
  const text = String(listing?.quantity || "").toLowerCase();
  const [amount, unit] = text.split(" ");
  return Number(amount) !== 1 && /^(bag|basket|carton|piece|crate|tuber)$/.test(unit) ? `${amount} ${unit}s` : text;
}

export function formatDate(value) {
  const date = value ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export function isSoldOut(listing) {
  return Boolean(listing?.isSoldOut) || listing?.status === "Sold Out" || listing?.remainingQuantity === 0;
}

/** Uses the farmer's photo, or a sample photo that the page labels as one. */
export function listingPhoto(listing) {
  if (listing?.image) return { src: listing.image, isSample: false };
  const match = samplePhotos.find(([pattern]) => pattern.test(listing?.prod || ""));
  return { src: match?.[1] || null, isSample: Boolean(match) };
}

export function filterListings(listings, { search = "", product = "", sort = "newest" } = {}) {
  const query = search.trim().toLowerCase();
  const compare = {
    newest: (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
    // Listings without a price go last either way.
    priceLow: (a, b) => (a.price || Infinity) - (b.price || Infinity),
    priceHigh: (a, b) => (b.price || 0) - (a.price || 0),
    rating: (a, b) => (b.rating || 0) - (a.rating || 0),
  }[sort];
  return listings
    .filter((item) => !product || (item.prod || "").toLowerCase() === product.toLowerCase())
    .filter((item) => !query || [item.prod, farmerName(item), item.location]
      .some((text) => (text || "").toLowerCase().includes(query)))
    .sort((a, b) => Number(isSoldOut(a)) - Number(isSoldOut(b)) || compare(a, b));
}

export function featuredListings(listings, count) {
  const score = (item) => (item.location ? 2 : 0) + (listingPhoto(item).src ? 1 : 0);
  return listings
    .filter((item) => !isSoldOut(item) && item.price > 0)
    .sort((a, b) => score(b) - score(a) || new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, count);
}
