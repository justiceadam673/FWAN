const kinds = [
  ["tomato", /tomato/i],
  ["chilli", /chil+i|hot pepper|rodo|shombo/i],
  ["pepper", /pepper|tatashe/i],
  ["onion", /onion/i],
  ["potato", /potato|yam|cassava|cocoyam/i],
  ["cabbage", /cabbage|lettuce|spinach|ugu/i],
  ["apple", /apple/i],
  ["strawberry", /berr/i],
  ["pumpkin", /pumpkin|squash/i],
  ["carrot", /carrot/i],
];

const pepperColors = [
  ["green", /green/i],
  ["red", /red/i],
];

/** Which drawing stands in for a listing that has no photo. */
export function produceKind(name = "") {
  if (/pineapple/i.test(name)) return "sprout";
  return kinds.find(([, pattern]) => pattern.test(name))?.[0] || "sprout";
}

export function pepperColor(name = "") {
  return pepperColors.find(([, pattern]) => pattern.test(name))?.[0] || "yellow";
}

/** Ground colour that makes each drawing stand out. */
export const produceGround = {
  tomato: "var(--color-pink)",
  chilli: "var(--color-sky)",
  pepper: "var(--color-tomato)",
  onion: "var(--color-zest)",
  potato: "var(--color-sky)",
  cabbage: "var(--color-sun)",
  apple: "var(--color-zest)",
  strawberry: "var(--color-sun)",
  pumpkin: "var(--color-pink)",
  carrot: "var(--color-sky)",
  sprout: "var(--color-pink)",
};
