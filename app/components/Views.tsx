"use client";

import Link from "next/link";
import { useState } from "react";
import { useT } from "./i18n";
import { AppPreview } from "./AppPreview";
import { Reveal, Spotlight, WordReveal } from "./motion";
import { CtaBand, Fig, Figs, IndustryTabs, Journey, Stats } from "./Sections";

/* ---------- Home ---------- */
export function HomeView() {
  const { t } = useT();
  const h = t.home;
  return (
    <>
      <section className="hero">
        <div className="hero__beam" aria-hidden="true" />
        <div className="wrap">
          <h1 className="hero__title">
            {h.title.split(" ").map((w, i) => (
              <span key={i} className="hero__word" style={{ "--i": i } as React.CSSProperties}>
                {w}{" "}
              </span>
            ))}
          </h1>
          <div className="hero__row">
            <p className="hero__lead">{h.lead}</p>
            <Link className="hero__badge" href="/product">
              <b>{h.badge}</b> {h.badgeText} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="hero__acts">
            <Link className="pill pill--light" href="/contact">
              {t.common.bookDemo}
            </Link>
            <Link className="pill pill--ghost" href="/product">
              {t.common.exploreSpark}
            </Link>
          </div>
        </div>
        <div className="hero__preview">
          <AppPreview />
          <p className="caption">{t.common.sample}</p>
        </div>
      </section>

      <section className="section wrap">
        <WordReveal lead={h.statementA} rest={h.statementB} />
        <Figs />
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{h.solutionsTitle}</h2>
          <p className="muted lead">{h.solutionsLead}</p>
        </Reveal>
        <IndustryTabs />
      </section>

      <Journey />

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{h.proofTitle}</h2>
          <p className="muted lead">
            {h.proofNote} <span className="dim">{t.common.fromAzaas}.</span>
          </p>
        </Reveal>
        <Stats />
      </section>

      <CtaBand />
    </>
  );
}

/* ---------- Product ---------- */

export function ProductView() {
  const { t } = useT();
  const p = t.product;
  const [step, setStep] = useState(0);
  return (
    <>
      <section className="page-hero wrap">
        <p className="kicker">ionTone</p>
        <h1>{p.title}</h1>
        <p className="lead muted page-hero__lead">{p.lead}</p>
        <div className="hero__acts">
          <Link className="pill pill--light" href="/contact">
            {t.common.bookDemo}
          </Link>
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{p.rolesTitle}</h2>
          <p className="muted lead">{p.rolesLead}</p>
        </Reveal>
        <div className="roles">
          {p.roles.map((r, i) => (
            <Reveal key={r.name} delay={i * 70}>
              <Spotlight className="card role">
                <div className="role__ui" data-ui>
                  <span className="role__k">{t.micro.roleUi[i][0]}</span>
                  <span className="role__v">{t.micro.roleUi[i][1]}</span>
                  <span className="role__level">
                    {[0, 1, 2, 3].map((k) => (
                      <i key={k} className={k <= i ? "on" : undefined} />
                    ))}
                  </span>
                </div>
                <h3>{r.name}</h3>
                <p className="muted">{r.text}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{p.loopTitle}</h2>
        </Reveal>
        <div className="loop3">
          {p.loop.map((l, i) => (
            <Reveal key={l.name} delay={i * 80} className="loop3__item">
              <span className="loop3__n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{l.name}</h3>
              <p className="muted">{l.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{p.autoTitle}</h2>
        </Reveal>
        <div className="auto">
          <Spotlight className="card auto__card">
            <p className="auto__name">{p.autoA.name}</p>
            <p className="muted">{p.autoA.text}</p>
            <div className="auto__script" data-ui aria-hidden="true">
              {[1, 2, 3, 1, 2, 3].map((n, i) => (
                <span key={i}>{t.micro.step} {n}</span>
              ))}
            </div>
          </Spotlight>
          <Spotlight className="card auto__card auto__card--boa">
            <p className="auto__name">{p.autoB.name}</p>
            <p className="muted">{p.autoB.text}</p>
            <div className="auto__steps" role="tablist" aria-label={p.autoB.name}>
              {p.autoSteps.map((s, i) => (
                <button key={s} type="button" role="tab" aria-selected={i === step} onClick={() => setStep(i)}>
                  {s}
                </button>
              ))}
            </div>
            <div className="auto__ring" data-ui aria-hidden="true" style={{ "--s": step } as React.CSSProperties}>
              <span />
            </div>
          </Spotlight>
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{p.knowledgeTitle}</h2>
        </Reveal>
        <div className="figs">
          {p.knowledge.map((k, i) => (
            <Reveal key={k.name} delay={i * 80} className="figs__item">
              <Fig n={i} />
              <h3>{k.name}</h3>
              <p className="muted">{k.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{p.editionsTitle}</h2>
        </Reveal>
        <Reveal>
          <div className="table-wrap">
            <table className="editions">
              <thead>
                <tr>
                  {p.editionsHead.map((h, i) => (
                    <th key={i} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {p.editions.map((row) => (
                  <tr key={row[0]}>
                    <th scope="row">{row[0]}</th>
                    <td className="is-spark">{row[1]}</td>
                    <td>{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}

/* ---------- Solutions ---------- */
export function SolutionsView() {
  const { t } = useT();
  const s = t.solutionsPage;
  return (
    <>
      <section className="page-hero wrap">
        <h1>{s.title}</h1>
        <p className="lead muted page-hero__lead">{s.lead}</p>
      </section>
      <section className="wrap sol">
        <nav className="sol__index" aria-label={s.title}>
          {t.industries.map((x) => (
            <a key={x.id} href={`#${x.id}`}>
              {x.name}
            </a>
          ))}
        </nav>
        <div className="sol__list">
          {t.industries.map((x) => (
            <Reveal key={x.id} as="section" className="sol__item">
              <span id={x.id} className="anchor" />
              <h2>{x.name}</h2>
              <Spotlight className="card sol__card">
                <div className="sol__cols">
                  <div>
                    <p className="ind__label">{s.problem}</p>
                    <p className="sol__problem">{x.problem}</p>
                  </div>
                  <div>
                    <p className="ind__label">{s.does}</p>
                    <ul className="ind__tasks ind__tasks--static" data-ui>
                      {x.does.map((d) => (
                        <li key={d}>
                          <span className="ind__check">
                            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                              <path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="ind__label">{s.measure}</p>
                    <p className="sol__measure">{x.measure}</p>
                  </div>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

/* ---------- About ---------- */
export function AboutView() {
  const { t } = useT();
  const a = t.about;
  return (
    <>
      <section className="page-hero wrap">
        <h1>{a.title}</h1>
        <p className="lead muted page-hero__lead">{a.lead}</p>
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{a.whatTitle}</h2>
        </Reveal>
        <div className="roles">
          {a.what.map((w, i) => (
            <Reveal key={w.name} delay={i * 70}>
              <Spotlight className="card role role--plain">
                <span className="loop3__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.name}</h3>
                <p className="muted">{w.text}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="sec-head">
          <h2>{a.howTitle}</h2>
          <p className="muted lead">{a.howLead}</p>
        </Reveal>
        <div className="vs">
          <Reveal className="vs__col">
            <p className="vs__name dim">{a.oldName}</p>
            <ul>
              {a.old.map((x) => (
                <li key={x} className="dim">
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <Spotlight className="card vs__col vs__col--new">
              <p className="vs__name">{a.newName}</p>
              <ul>
                {a.new.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </Spotlight>
          </Reveal>
        </div>
      </section>

      <section className="section wrap">
        <Reveal className="about-azaas">
          <h2>{a.azaasTitle}</h2>
          <p className="muted lead">{a.azaasText}</p>
        </Reveal>
        <Stats />
      </section>
      <CtaBand />
    </>
  );
}

/* ---------- Contact ---------- */
// Set ENDPOINT to the CRM / API URL that should receive demo requests.
const ENDPOINT = "";

export function ContactView() {
  const { t } = useT();
  const c = t.contact;
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Array.from(form.querySelectorAll<HTMLInputElement>("input, select, textarea"));
    let first: HTMLElement | null = null;
    fields.forEach((f) => {
      const ok = f.checkValidity();
      f.toggleAttribute("aria-invalid", !ok);
      if (!ok && !first) first = f;
    });
    if (first) {
      setMsg(c.invalid);
      (first as HTMLElement).focus();
      return;
    }
    if (!ENDPOINT) {
      setMsg(c.notConnected);
      return;
    }
    setBusy(true);
    try {
      const r = await fetch(ENDPOINT, { method: "POST", body: new FormData(form) });
      setMsg(r.ok ? c.sent : c.failed);
    } catch {
      setMsg(c.failed);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="contact wrap">
      <div className="contact__side">
        <h1>{c.title}</h1>
        <p className="lead muted">{c.lead}</p>
        <div className="contact__steps">
          <p className="ind__label">{c.stepsTitle}</p>
          <ol>
            {c.steps.map((s, i) => (
              <li key={s}>
                <span className="journey__num">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <dl className="contact__details">
          <div>
            <dt>{c.emailLabel}</dt>
            <dd className="dim">{c.emailFill}</dd>
          </div>
          <div>
            <dt>{c.officeLabel}</dt>
            <dd className="dim">{c.officeFill}</dd>
          </div>
        </dl>
      </div>

      <Spotlight className="card contact__card">
        <form className="form" noValidate onSubmit={onSubmit} data-endpoint={ENDPOINT}>
          <div className="form__two">
            <label className="field">
              <span>{c.fields.name}</span>
              <input name="name" autoComplete="name" required />
            </label>
            <label className="field">
              <span>{c.fields.company}</span>
              <input name="company" autoComplete="organization" required />
            </label>
          </div>
          <div className="form__two">
            <label className="field">
              <span>{c.fields.email}</span>
              <input name="email" type="email" autoComplete="email" inputMode="email" required />
            </label>
            <label className="field">
              <span>
                {c.fields.phone} <em>({c.fields.optional})</em>
              </span>
              <input name="phone" type="tel" autoComplete="tel" inputMode="tel" />
            </label>
          </div>
          <div className="form__two">
            <label className="field">
              <span>{c.fields.industry}</span>
              <select name="industry" required defaultValue="">
                <option value="" disabled>
                  {c.industryPick}
                </option>
                {t.industries.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name}
                  </option>
                ))}
                <option value="other">{c.other}</option>
              </select>
            </label>
            <label className="field">
              <span>{c.fields.size}</span>
              <select name="size" required defaultValue="">
                <option value="" disabled>
                  {c.sizePick}
                </option>
                {c.sizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="field">
            <span>{c.fields.message}</span>
            <textarea name="message" rows={4} />
          </label>
          <div className="form__foot">
            <button className="pill pill--light" type="submit" disabled={busy} aria-busy={busy}>
              {busy ? c.sending : c.submit}
            </button>
            <p className="form__msg" aria-live="polite">
              {msg}
            </p>
          </div>
        </form>
      </Spotlight>
    </section>
  );
}
