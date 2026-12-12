import { useCallback, useState } from "react";

const KEY = "bb-recent";
const MAX = 6;

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

/** Remembers which topics were opened, newest first. Stored on this device. */
export function useRecent() {
  const [recent, setRecent] = useState(load);

  const remember = useCallback((item) => {
    setRecent((prev) => {
      const next = [{ id: item.id, at: Date.now() }, ...prev.filter((r) => r.id !== item.id)].slice(0, MAX);
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    localStorage.removeItem(KEY);
    setRecent([]);
  }, []);

  return { recent, remember, clear };
}
