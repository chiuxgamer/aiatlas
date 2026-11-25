"use client";

import { useEffect, useRef } from "react";

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const indicator = bar.current;
    const content = indicator?.parentElement;
    if (!indicator || !content) return;

    const update = () => {
      const { top, height, bottom } = content.getBoundingClientRect();
      const travel = height - window.innerHeight;
      const fraction = travel > 0 && bottom > 0 ? Math.min(1, Math.max(0, -top / travel)) : 0;
      indicator.style.transform = `scaleX(${fraction})`;
    };

    const observer = new ResizeObserver(update);
    observer.observe(content);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div ref={bar} aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-30 h-1 origin-left bg-accent" style={{ transform: "scaleX(0)" }} />;
}
