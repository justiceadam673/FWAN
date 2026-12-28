import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "./dataService";
import { filterListings } from "./listingView";
import { subscribe } from "./backendManager";

const CACHE_KEY = "fwan_listings";

function readCache() {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    return Array.isArray(cached) ? cached : null;
  } catch {
    return null;
  }
}

function writeCache(listings) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(listings));
  } catch {
    // Storage can be full or blocked. The page works without it.
  }
}

/** Public marketplace listings. Shows the last known list while it reloads. */
export function useListings() {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return { listings: cached || [], loading: !cached, error: null };
  });
  const [wakingUp, setWakingUp] = useState(false);

  useEffect(() => subscribe((backend) => setWakingUp(backend.wakingUp)), []);

  const reload = useCallback(async () => {
    setState((previous) => ({ ...previous, loading: !previous.listings.length, error: null }));
    try {
      const response = await api.listings.list({ limit: 200 });
      const listings = response?.data || [];
      writeCache(listings);
      setState({ listings, loading: false, error: null });
    } catch (error) {
      console.error("Could not load listings:", error);
      setState((previous) => ({ ...previous, loading: false, error }));
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { ...state, wakingUp, reload };
}

/** Listings plus the search, produce filter and sort order used to browse them. */
export function useListingBrowser(initialSearch = "") {
  const state = useListings();
  const { listings } = state;
  const [search, setSearch] = useState(initialSearch);
  const [product, setProduct] = useState("");
  const [sort, setSort] = useState("newest");

  const products = useMemo(() => {
    const names = new Map(listings.filter((item) => item.prod).map((item) => [item.prod.toLowerCase(), item.prod]));
    return [...names.values()].sort((a, b) => a.localeCompare(b));
  }, [listings]);
  const results = useMemo(
    () => filterListings(listings, { search, product, sort }),
    [listings, search, product, sort],
  );
  const clear = () => {
    setSearch("");
    setProduct("");
  };

  return { ...state, search, setSearch, product, setProduct, sort, setSort, products, results, clear };
}
