"use client";
import { useEffect, useState } from "react";
import { getMetrics } from "@/lib/api";

export const useMetrics = () => {
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getMetrics();
        setMetrics(res);
      } catch (err) {
        if (err instanceof Error)
          setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { metrics, loading, error };
};
