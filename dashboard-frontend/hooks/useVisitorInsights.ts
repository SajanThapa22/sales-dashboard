"use client";
import { useEffect, useState } from "react";
import { getVisitorInsights } from "@/lib/api";

export const useVisitorInsights = () => {
  const [visitorInsights, setVisitorInsights] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getVisitorInsights();
        setVisitorInsights(res);
        console.log("res");
        console.log(res);
      } catch (err) {
        if (err instanceof Error)
          setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { visitorInsights, loading, error };
};
