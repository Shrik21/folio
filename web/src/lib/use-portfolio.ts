"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { ApiError } from "@/lib/api-error";
import type { Portfolio } from "@/lib/types";

export function useCurrentPortfolio() {
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    try {
      setPortfolio(await api.currentPortfolio());
      setError("");
    } catch (err) {
      if (err instanceof ApiError && err.status === 404) {
        setPortfolio(null);
        setError("");
      } else {
        setError("Your portfolio could not load.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await api.currentPortfolio();
        if (!cancelled) {
          setPortfolio(data);
          setError("");
        }
      } catch (err) {
        if (cancelled) return;
        if (err instanceof ApiError && err.status === 404) {
          setPortfolio(null);
          setError("");
        } else {
          setError("Your portfolio could not load.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { portfolio, setPortfolio, loading, error, reload };
}
