import { useState, useEffect } from "react";
import { getRatingCategories, getRatingDetail } from "@/lib/api/rating";

export function useRatingCategories() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    getRatingCategories().then((res) => {
      if (!cancelled) {
        setData(res);
        setIsLoading(false);
      }
    }).catch((err) => {
      if (!cancelled) {
        setError(err);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

  return { data, isLoading, error };
}

export function useRatingDetail(id) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setIsLoading(true);
    getRatingDetail(id).then((res) => {
      if (!cancelled) {
        setData(res);
        setIsLoading(false);
      }
    }).catch((err) => {
      if (!cancelled) {
        setError(err);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  return { data, isLoading, error };
}
