import { useCallback, useEffect, useState, type ReactNode } from "react";
import { data, readLocal, writeLocal, type Listing } from "./data";
import { StoreContext } from "./store";

const LOAD_ERROR = "We couldn’t load the sitting requests. Please try again.";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<string[]>(() => readLocal("rb-saved", []));
  const [message, setMessage] = useState("");
  const load = useCallback(
    () =>
      data
        .list()
        .then(setListings, () => setError(LOAD_ERROR))
        .finally(() => setLoading(false)),
    [],
  );
  async function refresh() {
    setError("");
    await load();
  }
  useEffect(() => {
    void load();
  }, [load]);
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(""), 3500);
      return () => clearTimeout(timer);
    }
  }, [message]);
  function toggleSave(id: string) {
    try {
      const next = saved.includes(id)
        ? saved.filter((x) => x !== id)
        : [...saved, id];
      writeLocal("rb-saved", next);
      setSaved(next);
    } catch {
      setMessage("Your browser storage is full. Please free up some space.");
    }
  }
  return (
    <StoreContext.Provider
      value={{
        listings,
        loading,
        error,
        refresh,
        saved,
        toggleSave,
        toast: setMessage,
      }}
    >
      {children}
      {message && (
        <div className="toast" role="status">
          {message}
        </div>
      )}
    </StoreContext.Provider>
  );
}
