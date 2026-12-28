/** Picture of a person's initials, for accounts without a photo. */
export function initialsAvatar(...names) {
  const initials = names.map((name) => (name || "").trim().charAt(0)).join("").toUpperCase().replace(/[^\p{L}\p{N}]/gu, "") || "F";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#cdf25a"/><text x="50" y="52" text-anchor="middle" dominant-baseline="central" font-family="Familjen Grotesk,sans-serif" font-weight="600" font-size="40" fill="#240d2c">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
