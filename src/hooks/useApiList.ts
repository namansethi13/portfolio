import { useEffect, useState } from "react";
import { FetchResult } from "../services/service";

// Loads a list once on mount. `fetchList` must be a stable function.
export function useApiList<T>(fetchList: () => Promise<FetchResult<T[]>>) {
  const [items, setItems] = useState<T[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");

  useEffect(() => {
    fetchList()
      .then(({ data }) => {
        setItems(data ?? []);
        setStatus(data ? "ready" : "error");
      })
      .catch(() => setStatus("error"));
  }, [fetchList]);

  return { items, status };
}
