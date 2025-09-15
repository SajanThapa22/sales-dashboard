"use client";
import { useEffect, useState } from "react";
import { getCustomerSatisfaction } from "@/lib/api";

export const useCustomerSatisfaction = () => {
  const [customerSatisfaction, setCustomerSatisfaction] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCustomerSatisfaction();
        setCustomerSatisfaction(res);
      } catch (err) {
        if (err instanceof Error)
          setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { customerSatisfaction, loading, error };
};
