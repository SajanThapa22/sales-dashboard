"use client";
import { useEffect, useState } from "react";
import { getTopProducts } from "@/lib/api";

export const useTopProducts = () => {
  const [topProducts, setTopProducts] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTopProducts();
        setTopProducts(res);
      } catch (err) {
        if (err instanceof Error)
          setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { topProducts, loading, error };
};
