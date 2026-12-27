"use client";

import { useEffect, useState, type RefObject } from "react";

/** True when element is visible, tab is focused, and user allows motion. */
export function useActiveInView(
  ref: RefObject<Element | null>,
  threshold = 0.05,
) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let inView = false;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setActive(
        inView &&
          document.visibilityState === "visible" &&
          !motionQuery.matches,
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold },
    );

    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    motionQuery.addEventListener("change", update);
    update();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      motionQuery.removeEventListener("change", update);
    };
  }, [ref, threshold]);

  return active;
}
