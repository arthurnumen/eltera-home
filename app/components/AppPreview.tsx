"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "./i18n";
import { useScrollProgress } from "./motion";

type S = "new" | "routed" | "invoiced" | "review";

// The sequence ionTone plays: each step sets row states and how far the chat has got.
const STEPS: { rows: S[]; chat: 0 | 1 | 2; hot?: number; at: number }[] = [
  { rows: ["new", "new", "routed", "invoiced", "new"], chat: 0, at: 0 },
  { rows: ["new", "new", "routed", "invoiced", "new"], chat: 1, at: 900 },
  { rows: ["routed", "new", "routed", "invoiced", "new"], chat: 1, hot: 0, at: 1900 },
  { rows: ["routed", "routed", "routed", "invoiced", "new"], chat: 1, hot: 1, at: 2700 },
  { rows: ["routed", "routed", "invoiced", "invoiced", "new"], chat: 1, hot: 2, at: 3500 },
  { rows: ["routed", "routed", "invoiced", "invoiced", "review"], chat: 2, hot: 4, at: 4400 },
];
const LOOP = 10500;

function Icon({ d }: { d: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
const ICONS = [
  "M3 8.5 6 11l7-7",
  "M2.5 4.5h11l-1 8h-9zM5.5 4.5V3h5v1.5",
  "M3 5l5-2.5L13 5v6l-5 2.5L3 11zM3 5l5 2.5L13 5M8 7.5v6",
  "M8 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM3 13.5c.8-2.2 2.7-3.5 5-3.5s4.2 1.3 5 3.5",
  "M2.5 12.5h11M4 10V7M8 10V4M12 10V6",
];

export function AppPreview() {
  const { t } = useT();
  const p = t.preview;
  const [step, setStep] = useState(STEPS.length - 1);
  const root = useRef<HTMLDivElement>(null);

  // tilt flattens as it scrolls into place
  const tilt = useScrollProgress<HTMLDivElement>(
    (v) => tilt.current?.style.setProperty("--t", String(v)),
    { start: 1.05, end: 0.45 },
  );

  // play the sequence only while visible
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    let loop: ReturnType<typeof setInterval> | null = null;
    const play = () => {
      timers.forEach(clearTimeout);
      timers = STEPS.map((s, i) => setTimeout(() => setStep(i), s.at));
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        play();
        loop = setInterval(play, LOOP);
      } else {
        timers.forEach(clearTimeout);
        if (loop) clearInterval(loop);
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      if (loop) clearInterval(loop);
    };
  }, []);

  const s = STEPS[step];

  return (
    <div className="stage" ref={tilt}>
      <div className="app" ref={root} data-ui aria-label={t.common.sample} role="img">
        <aside className="app__side">
          <div className="app__ws">
            <span className="app__ws-mark">K</span>
            {p.workspace}
          </div>
          <ul>
            {p.nav.map((n, i) => (
              <li key={n} className={i === 1 ? "is-on" : undefined}>
                <Icon d={ICONS[i]} />
                {n}
              </li>
            ))}
          </ul>
          <p className="app__group">ionTone</p>
          <ul>
            {p.ionNav.map((n, i) => (
              <li key={n}>
                <span className={i === 0 ? "app__dot app__dot--mint" : "app__dot"} />
                {n}
              </li>
            ))}
          </ul>
        </aside>

        <section className="app__main">
          <div className="app__bar">
            <span className="app__title">{p.listTitle}</span>
            <span className="app__filter">{p.filter}</span>
          </div>
          <div className="app__table">
            <div className="app__row app__row--head">
              {p.columns.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            {p.rows.map((r, i) => (
              <div key={r.id} className={s.hot === i ? "app__row is-hot" : "app__row"}>
                <span className="app__id">{r.id}</span>
                <span>{r.who}</span>
                <span className="app__amt">{r.amount}</span>
                <span className={`app__state app__state--${s.rows[i]}`}>
                  <i />
                  {p.states[s.rows[i]]}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="app__agent">
          <div className="app__agent-head">
            <span className="app__agent-name">
              <span className="app__orb" />
              {p.agent}
            </span>
            <span className="app__mode">{p.mode}</span>
          </div>
          <div className="app__chat">
            <p className="app__msg app__msg--you">{p.you}</p>
            {s.chat === 1 && (
              <p className="app__thinking">
                {p.thinking}
                <span className="app__dots">
                  <i />
                  <i />
                  <i />
                </span>
              </p>
            )}
            {s.chat === 2 && (
              <div className="app__msg app__msg--ai">
                <p>{p.reply}</p>
                <div className="app__acts">
                  <span className="app__btn app__btn--primary">{p.approve}</span>
                  <span className="app__btn">{p.edit}</span>
                </div>
              </div>
            )}
          </div>
          <div className="app__input">
            <span>{t.micro.ask}</span>
            <span className="app__kbd">⌘ K</span>
          </div>
        </section>
      </div>
    </div>
  );
}
