"use client";

import { useEffect, useRef, useCallback } from "react";

export function useTimeout() {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const clear = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const set = useCallback(
    (callback: () => void, delay: number) => {
      clear();
      timeoutRef.current = setTimeout(() => {
        callback();
      }, delay);
    },
    [clear]
  );

  useEffect(() => {
    return () => clear();
  }, [clear]);

  return { set, clear };
}
