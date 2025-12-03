"use client";

import { useState, useEffect, useCallback } from "react";
import ApiManager from "./apimanager";

const CACHE_KEY = "jamat_cache_data";
const CACHE_TIME = "jamat_cache_time";
const EXPIRE_MS = 1000 * 60 * 10; // 10 minutes

export default function useJamat() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchJamat = useCallback(async () => {
    setLoading(true);
    try {
      const json = await ApiManager.get("/jamat");
      setData(json || []);
      localStorage.setItem(CACHE_KEY, JSON.stringify(json || []));
      localStorage.setItem(CACHE_TIME, Date.now().toString());
    } catch (err) {
      console.error("Failed to fetch Jamat:", err.message);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      const cachedTime = localStorage.getItem(CACHE_TIME);

      if (cached && cachedTime) {
        const age = Date.now() - Number(cachedTime);
        if (age < EXPIRE_MS) {
          setData(JSON.parse(cached));
          setLoading(false);
          return;
        }
      }

      // no cache or expired
      fetchJamat();
    } catch {
      fetchJamat();
    }
  }, [fetchJamat]);

  const refresh = () => fetchJamat();

  return { data, loading, refresh };
}
