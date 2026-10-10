import { useCallback, useEffect, useRef, useState } from "react";
import { subscribeLiveData } from "./dataService";

export function useData(fetcher, deps = [], { live = false, area, args = [], pollMs = 30_000 } = {}) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const fetchRef = useRef(fetcher);
  fetchRef.current = fetcher;

  const reload = useCallback(async () => {
    try {
      setState((previous) => ({ ...previous, error: null }));
      const data = await fetchRef.current();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState((previous) => ({ ...previous, loading: false, error }));
    }
  }, []);

  useEffect(() => {
    setState((previous) => ({ ...previous, loading: true }));
    void reload();
  }, deps);

  useEffect(() => {
    if (!live || !area) return undefined;
    const unsubscribe = subscribeLiveData({
      area,
      args,
      onChange: (data, error) => setState((previous) => ({
        data: data ?? previous.data,
        loading: false,
        error: error || null,
      })),
    });
    const interval = window.setInterval(reload, pollMs);
    return () => {
      unsubscribe();
      window.clearInterval(interval);
    };
  }, [live, area, pollMs, reload, ...args]);

  return { ...state, reload };
}
