"use client";
import { useEffect, useState } from "react";
import { getTargetReality } from "@/lib/api";

export const useTargetReality = () => {
  const [targetReality, setTargetReality] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTargetReality();
        setTargetReality(res);
      } catch (err) {
        if (err instanceof Error)
          setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { targetReality, loading, error };
};
