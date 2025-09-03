import { useRef, useCallback } from "react";

export function useIntersection(onIntersect: () => void) {
  const observerRef = useRef<IntersectionObserver | null>(null);

  return useCallback(
    (el: HTMLDivElement | null) => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      if (el) {
        observerRef.current = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              onIntersect();
            }
          });
        });

        observerRef.current.observe(el);
      }
    },
    [onIntersect]
  );
}
