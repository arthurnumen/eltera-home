"use client";

import { useEffect, useRef } from "react";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Quick fade-up once in view. Content is visible without script (gated by html.js). */
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: React.ReactNode; delay?: number; className?: string; as?: "div" | "section" | "li" | "p" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={`reveal ${className}`} style={{ "--delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}

/** Calls back with 0..1 progress of an element through the viewport, rAF-throttled, only while visible. */
export function useScrollProgress<T extends HTMLElement>(cb: (p: number) => void, opts: { start?: number; end?: number } = {}) {
  const ref = useRef<T>(null);
  const cbRef = useRef(cb);
  cbRef.current = cb;
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) {
      cbRef.current(1);
      return;
    }
    const start = opts.start ?? 1; // element top at bottom of viewport
    const end = opts.end ?? 0.25; // element top at 25% of viewport
    let frame = 0;
    let visible = false;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * start - r.top) / (vh * (start - end));
      cbRef.current(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) update();
    });
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [opts.start, opts.end]);
  return ref;
}

/** A paragraph whose words light up as it scrolls through the viewport. */
export function WordReveal({ lead, rest }: { lead: string; rest: string }) {
  const ref = useScrollProgress<HTMLParagraphElement>((p) => ref.current?.style.setProperty("--p", String(p)), { start: 0.9, end: 0.35 });
  const words = rest.split(" ");
  return (
    <p ref={ref} className="words" style={{ "--n": words.length } as React.CSSProperties}>
      <span className="words__lead">{lead}</span>{" "}
      {words.map((w, i) => (
        <span key={i} className="words__w" style={{ "--i": i } as React.CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}

/** Card with a light that follows the pointer. */
export function Spotlight({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} className={`spot ${className}`} onPointerMove={onMove}>
      {children}
    </div>
  );
}
