import { useEffect, useState } from "react";

/**
 * Returns simple breakpoint key:
 * "mobile" for width < 768
 * "desktop" for width >= 768
 */
export default function useBreakpoint(): "mobile" | "desktop" {
  const get = () => {
    if (typeof window === "undefined") return "desktop";
    return window.innerWidth < 768 ? "mobile" : "desktop";
  };

  const [bp, setBp] = useState<"mobile" | "desktop">(get);

  useEffect(() => {
    const onResize = () => {
      const next = window.innerWidth < 768 ? "mobile" : "desktop";
      setBp(next);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return bp;
}
