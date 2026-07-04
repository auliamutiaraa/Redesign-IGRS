import { useState, useEffect } from "react";
import { getBlogPosts } from "@/lib/api/blog";

export function useBlogPosts() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    getBlogPosts().then((res) => {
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
