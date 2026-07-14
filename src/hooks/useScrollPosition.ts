"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function useScrollPosition(threshold = 24) {
  const pathname = usePathname();
  const [passedThreshold, setPassedThreshold] = useState(false);

  useEffect(() => {
    setPassedThreshold(false);
  }, [pathname]);

  useEffect(() => {
    const update = () => setPassedThreshold(window.scrollY > threshold);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [threshold]);

  return passedThreshold;
}
