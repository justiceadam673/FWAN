import L from "leaflet";

// Drawn here because Leaflet's own marker images don't load in a Vite build.
const pin = (color) =>
  L.divIcon({
    className: "",
    html: `<svg width="32" height="42" viewBox="0 0 32 42" xmlns="http://www.w3.org/2000/svg"><path d="M16 41C16 41 30 25.5 30 15.5a14 14 0 1 0-28 0C2 25.5 16 41 16 41Z" fill="${color}" stroke="#fff" stroke-width="2"/><circle cx="16" cy="15.5" r="5" fill="#fff"/></svg>`,
    iconSize: [32, 42],
    iconAnchor: [16, 41],
    popupAnchor: [0, -38],
  });

export const startIcon = pin("#5b1f6d");
export const destinationIcon = pin("#ff5a36");

export const vehicleIcon = L.divIcon({
  className: "",
  html: `<svg width="44" height="44" viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="22" r="20" fill="#cdf25a" stroke="#fff" stroke-width="3"/><g transform="translate(10 10)" fill="none" stroke="#240d2c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2m10 0H9m10 0h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></g></svg>`,
  iconSize: [44, 44],
  iconAnchor: [22, 22],
  popupAnchor: [0, -22],
});
