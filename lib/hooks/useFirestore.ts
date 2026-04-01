"use client";
import { useEffect, useState } from "react";
import { doc, onSnapshot, type DocumentReference } from "firebase/firestore";
import { getClientDb } from "@/lib/firebase/client";

export function useDocument<T>(path: string | null) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!path) {
      setLoading(false);
      return;
    }
    const ref = doc(getClientDb(), path) as DocumentReference<T>;
    const unsubscribe = onSnapshot(ref, (snap) => {
      setData(snap.exists() ? (snap.data() as T) : null);
      setLoading(false);
    });
    return unsubscribe;
  }, [path]);

  return { data, loading };
}
