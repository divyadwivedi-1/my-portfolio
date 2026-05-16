"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const DOT_HALF = 3.5; // 7px / 2
    const LERP     = 0.12;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx, ry = my;
    let hovered = false;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      // Dot follows instantly — no lag
      dot.style.transform = `translate(${mx - DOT_HALF}px, ${my - DOT_HALF}px)`;
    };

    const animate = () => {
      rx += (mx - rx) * LERP;
      ry += (my - ry) * LERP;

      // Measure ring live so CSS width/height transitions don't break centering
      const rw = ring.offsetWidth  / 2;
      const rh = ring.offsetHeight / 2;
      ring.style.transform = `translate(${rx - rw}px, ${ry - rh}px)`;

      raf = requestAnimationFrame(animate);
    };

    // Start loop
    dot.style.transform  = `translate(${mx - DOT_HALF}px, ${my - DOT_HALF}px)`;
    ring.style.transform = `translate(${mx - 17}px, ${my - 17}px)`;
    raf = requestAnimationFrame(animate);

    window.addEventListener("mousemove", onMove, { passive: true });

    // Hover detection — runs once then MutationObserver keeps it fresh
    const setHover = (v: boolean) => {
      hovered = v;
      ring.classList.toggle("hovered", v);
      // suppress unused-var warning
      void hovered;
    };

    const bindHover = () => {
      document.querySelectorAll("a, button, [data-hover]").forEach((el) => {
        // avoid duplicate listeners via flag
        if ((el as HTMLElement).dataset.cursorBound) return;
        (el as HTMLElement).dataset.cursorBound = "1";
        el.addEventListener("mouseenter", () => setHover(true));
        el.addEventListener("mouseleave", () => setHover(false));
      });
    };

    bindHover();
    const mo = new MutationObserver(bindHover);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      mo.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="cursor-dot"  aria-hidden />
      <div ref={ringRef} className="cursor-ring" aria-hidden />
    </>
  );
}