"use client";

import Link from "next/link";
import { useState } from "react";
import { useT } from "./i18n";
import { Reveal, Spotlight, useScrollProgress } from "./motion";

/* Line diagrams for FIG 0.1–0.3 (drawn, animated with dash offsets) */
export function Fig({ n }: { n: number }) {
  if (n === 0)
    return (
      <svg className="fig" viewBox="0 0 240 160" aria-hidden="true">
        <g className="fig__iso">
          <path d="M120 30 200 75 120 120 40 75Z" />
          <path d="M120 50 165 75 120 100 75 75Z" className="fig__dash" />
          <circle cx="120" cy="75" r="5" className="fig__hot" />
          <path d="M120 75 120 30M120 75 200 75M120 75 120 120M120 75 40 75" className="fig__dash fig__dash--slow" />
        </g>
      </svg>
    );
  if (n === 1)
    return (
      <svg className="fig" viewBox="0 0 240 160" aria-hidden="true">
        <g className="fig__iso">
          <path d="M40 100 120 55 200 100 120 145Z" />
          <path d="M70 90 120 62 170 90 120 118Z" />
          <path d="M95 82 120 68 145 82 120 96Z" className="fig__fill" />
          <path d="M120 20v40" className="fig__dash" />
          <circle cx="120" cy="20" r="4" className="fig__hot" />
        </g>
      </svg>
    );
  return (
    <svg className="fig" viewBox="0 0 240 160" aria-hidden="true">
      <g className="fig__iso">
        <circle cx="120" cy="80" r="56" />
        <circle cx="120" cy="80" r="56" className="fig__arc" />
        <circle cx="120" cy="80" r="30" className="fig__dash" />
        <circle cx="176" cy="80" r="4" className="fig__hot fig__orbit" />
      </g>
    </svg>
  );
}

/* Three small product vignettes: each one shows the claim under it, with the hero's sample data. */
const CHECK = (
  <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function SeeVignette() {
  const { t } = useT();
  const s = t.home.see;
  return (
    <div className="vg vg-see" data-ui aria-hidden="true">
      <div className="vg-see__src">
        {s.sources.map((x) => (
          <span key={x}>{x}</span>
        ))}
      </div>
      <div className="vg-see__wires">
        <svg viewBox="0 0 400 100" preserveAspectRatio="none">
          {[50, 150, 250, 350].map((x, i) => {
            const d = `M${x} 0 C${x} 55 200 45 200 100`;
            return (
              <g key={x}>
                <path d={d} className="vg-see__wire" />
                <path d={d} pathLength={1} className="vg-see__pulse" style={{ "--i": i } as React.CSSProperties} />
              </g>
            );
          })}
        </svg>
        <span className="vg__orb vg-see__orb" />
      </div>
      <div className="vg-see__card">
        <span className="vg-see__label">{s.label}</span>
        <span>{s.insight}</span>
      </div>
    </div>
  );
}

function RunVignette() {
  const { t } = useT();
  const r = t.home.run;
  return (
    <div className="vg vg-run" data-ui aria-hidden="true">
      <div className="vg-run__head">
        <span>{r.title}</span>
        <span className="vg-run__agent">
          <span className="vg__orb" />
          ionTone
        </span>
      </div>
      <ul className="vg-run__list">
        {r.tasks.map((x, i) => (
          <li key={x} style={{ "--i": i } as React.CSSProperties}>
            <span className="vg-run__check">{CHECK}</span>
            <span className="vg-run__task">{x}</span>
            <span className="vg-run__state">
              <span className="vg-run__q">{r.queued}</span>
              <span className="vg-run__d">{r.done}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LearnVignette() {
  const { t } = useT();
  const l = t.home.learn;
  return (
    <div className="vg vg-learn" data-ui aria-hidden="true">
      <ol className="vg-learn__log">
        {l.log.map((x, i) => (
          <li key={x.text} className={i === 2 ? "is-learned" : undefined} style={{ "--i": i } as React.CSSProperties}>
            {x.who === "ionTone" ? <span className="vg__orb" /> : <span className="vg-learn__you">{x.who.charAt(0)}</span>}
            <span>
              <b>{x.who}</b>
              {x.text}
            </span>
          </li>
        ))}
      </ol>
      <span className="vg-learn__tag">
        {CHECK}
        {l.tag}
      </span>
    </div>
  );
}

const VIGNETTES = [SeeVignette, RunVignette, LearnVignette];

export function Figs() {
  const { t } = useT();
  return (
    <div className="figs">
      {t.home.figs.map((f, i) => {
        const V = VIGNETTES[i];
        return (
          <Reveal key={f.title} delay={i * 80} className="figs__item">
            <V />
            <h3>{f.title}</h3>
            <p className="muted">{f.text}</p>
          </Reveal>
        );
      })}
    </div>
  );
}

/* Industry switcher with a mini task list */
export function IndustryTabs() {
  const { t } = useT();
  const [i, setI] = useState(0);
  const ind = t.industries[i];
  return (
    <div className="ind">
      <div className="ind__tabs" role="tablist" aria-label="Industries">
        {t.industries.map((x, j) => (
          <button key={x.id} type="button" role="tab" aria-selected={j === i} onClick={() => setI(j)}>
            {x.name}
          </button>
        ))}
      </div>
      <Spotlight className="ind__panel">
        <div className="ind__grid" key={ind.id} role="tabpanel">
          <div className="ind__copy">
            <p className="ind__label">{t.solutionsPage.problem}</p>
            <p className="ind__problem">{ind.problem}</p>
            <p className="ind__label">{t.solutionsPage.measure}</p>
            <p className="ind__measure">{ind.measure}</p>
          </div>
          <ul className="ind__tasks" data-ui>
            {ind.does.map((d, k) => (
              <li key={d} style={{ "--i": k } as React.CSSProperties}>
                <span className="ind__check">
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{d}</span>
                <span className="ind__by">ionTone</span>
              </li>
            ))}
          </ul>
        </div>
      </Spotlight>
      <Link className="arrow-link" href="/solutions">
        {t.common.seeSolutions} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

/* Pinned journey: a control slides from "You" to "ionTone" as you scroll */
export function Journey() {
  const { t } = useT();
  const tasks = t.micro.tasks;
  // One value drives everything: the fill, the knob, the lit tasks and the active stage.
  const [lit, setLit] = useState(0);
  const ref = useScrollProgress<HTMLDivElement>(
    (p) => {
      const pos = 0.04 + p * 0.96;
      ref.current?.style.setProperty("--pos", pos.toFixed(4));
      setLit(Math.min(tasks.length, Math.floor(pos * tasks.length + 1e-6)));
    },
    { start: 0, end: -1.4 },
  );
  // two tasks are handed over per stage
  const active = lit <= 2 ? 0 : lit <= 4 ? 1 : 2;

  return (
    <div className="journey" ref={ref}>
      <div className="journey__sticky">
        <div className="journey__head">
          <h2>{t.home.journeyTitle}</h2>
          <p className="muted lead">{t.home.journeyLead}</p>
        </div>
        <div className="journey__body">
          <ol className="journey__steps">
            {t.journey.map((s, i) => (
              <li key={s.name} className={i === active ? "is-on" : i < active ? "is-done" : undefined}>
                <span className="journey__num">{i + 1}</span>
                <div>
                  <h3>{s.name}</h3>
                  <p className="journey__who">{s.who}</p>
                  <p className="muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="journey__viz" data-ui aria-hidden="true">
            <div className="journey__ends">
              <span>{t.micro.you}</span>
              <span>ionTone</span>
            </div>
            <div className="journey__track">
              <span className="journey__fill" />
              {tasks.slice(0, -1).map((_, i) => (
                <span
                  key={i}
                  className={i < lit ? "journey__tick is-passed" : "journey__tick"}
                  style={{ "--at": (i + 1) / tasks.length } as React.CSSProperties}
                />
              ))}
              <span className="journey__rail">
                <span className="journey__knob" />
              </span>
            </div>
            <div className="journey__tasks">
              {tasks.map((x, i) => (
                <span key={x} className={i < lit ? "is-ai" : undefined}>
                  {x}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Stats() {
  const { t } = useT();
  return (
    <div className="stats">
      {t.home.stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 80} className="stat">
          <p className="stat__v">{s.value}</p>
          <p className="muted">{s.label}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function CtaBand() {
  const { t } = useT();
  return (
    <section className="cta">
      <div className="cta__glow" aria-hidden="true" />
      <Reveal className="cta__inner">
        <h2>{t.home.ctaTitle}</h2>
        <p className="muted lead">{t.home.ctaLead}</p>
        <div className="cta__acts">
          <Link className="pill pill--light" href="/contact">
            {t.common.bookDemo}
          </Link>
          <Link className="pill pill--ghost" href="/product">
            {t.common.exploreSpark}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
