import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { AutoDemo } from "@/components/automation/AutoDemo";
import { automation as c, WA_URL } from "@/data/automation";
import { SITE_URL } from "@/data/site";

const PAGE = `${SITE_URL}/automation`;
const OG = `${SITE_URL}/automation/og.jpg`;

export const Route = createFileRoute("/automation")({
  head: () => ({
    meta: [
      { title: c.meta.title },
      { name: "description", content: c.meta.description },
      { property: "og:title", content: c.meta.title },
      { property: "og:description", content: c.meta.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE },
      { property: "og:locale", content: "ru_RU" },
      { property: "og:image", content: OG },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: c.meta.ogAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: c.meta.title },
      { name: "twitter:description", content: c.meta.description },
      { name: "twitter:image", content: OG },
    ],
    links: [{ rel: "canonical", href: PAGE }],
  }),
  component: AutomationPage,
});

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1l-4.7 1.4Z" />
      <path d="M9 9.5c0 3 2.500 5.500 5.500 5.500l1.200-1.500-2-1-.9.800c-.9-.4-1.700-1.200-2.100-2.100l.8-.9-1-2L9 9.500Z" />
    </svg>
  );
}

function WaButton({
  children,
  tone = "accent",
}: {
  children: ReactNode;
  tone?: "accent" | "light";
}) {
  const cls =
    tone === "accent"
      ? "bg-auto-accent text-white hover:bg-auto-accent-hover"
      : "bg-white text-auto-ink hover:bg-auto-tint";
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex h-14 items-center justify-center gap-2.5 rounded-xl px-6 text-[17px] font-medium transition-colors ${cls}`}
    >
      <WhatsAppIcon />
      {children}
    </a>
  );
}

function Section({
  id,
  title,
  children,
  tinted,
}: {
  id?: string;
  title: string;
  children: ReactNode;
  tinted?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-16 py-16 sm:py-24 ${tinted ? "bg-auto-tint" : ""}`}>
      <div className="wrap">
        <h2 className="max-w-[720px] text-[clamp(28px,4vw,40px)] leading-[1.12] font-medium tracking-[-0.025em] text-auto-ink">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

function AutomationPage() {
  return (
    <div className="bg-white text-auto-ink">
      <header className="sticky top-0 z-20 border-b border-auto-line bg-white/95 backdrop-blur-sm">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <Link to="/" className="text-[16px] font-medium">
            {c.header.name}
          </Link>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg whitespace-nowrap bg-auto-accent px-4 text-[15px] font-medium text-white transition-colors hover:bg-auto-accent-hover"
          >
            <WhatsAppIcon />
            {c.header.cta}
          </a>
        </div>
      </header>

      <main>
        {/* 1. Pain + hero */}
        <section className="wrap grid items-center gap-12 py-14 sm:py-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16">
          <div>
            <h1 className="max-w-[860px] text-[clamp(34px,6.4vw,64px)] leading-[1.05] font-medium tracking-[-0.03em]">
              {c.hero.title}
            </h1>
            <p className="mt-6 max-w-[640px] text-[18px] leading-[28px] text-auto-ink-2">
              {c.hero.lede}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <WaButton>{c.hero.cta}</WaButton>
              <p className="max-w-[320px] text-[14px] leading-[20px] text-auto-ink-2">
                {c.hero.note}
              </p>
            </div>
            <dl className="mt-12 grid max-w-[720px] grid-cols-3 gap-4 border-t border-auto-line pt-6">
              {c.hero.facts.map((f) => (
                <div key={f.k}>
                  <dt className="text-[clamp(18px,3.4vw,28px)] leading-[1.1] font-medium tracking-[-0.02em]">
                    {f.k}
                  </dt>
                  <dd className="mt-1 text-[13px] leading-[18px] text-auto-ink-2 sm:text-[14px]">
                    {f.v}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 max-w-[560px] text-[14px] leading-[20px] text-auto-ink-2">
              {c.hero.gloss}
            </p>
          </div>
          <div className="hidden lg:block" aria-hidden>
            <div className="space-y-3 rounded-2xl bg-auto-tint p-5">
              {c.hero.pain.map((m, i) => (
                <div
                  key={m.time}
                  className={`flex items-end justify-between gap-4 rounded-2xl rounded-tl-md bg-white px-4 py-3 text-[15px] leading-[22px] ${i === 2 ? "ring-1 ring-auto-accent/40" : ""}`}
                >
                  <span>{m.text}</span>
                  <span className="font-mono text-[12px] text-auto-ink-2">{m.time}</span>
                </div>
              ))}
              <p className="pt-1 text-[13px] text-auto-ink-2">{c.hero.painCaption}</p>
            </div>
          </div>
        </section>

        {/* 2. Live demo */}
        <Section id="demo" title={c.demo.title} tinted>
          <p className="mt-4 max-w-[560px] text-[17px] leading-[26px] text-auto-ink-2">
            {c.demo.lede}
          </p>
          <div className="mt-10">
            <AutoDemo />
          </div>
          <p className="mt-8 max-w-[560px] text-[15px] leading-[22px] text-auto-ink-2">
            {c.demo.follow}
          </p>
        </Section>

        {/* 3. Proof */}
        <Section id="proof" title={c.proof.title}>
          <div className="mt-10 grid gap-4 lg:grid-cols-2 lg:gap-6">
            <article className="rounded-2xl border border-auto-line p-6 sm:p-8">
              <p className="text-[14px] text-auto-ink-2">{c.proof.case.label}</p>
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[clamp(44px,9vw,64px)] leading-none font-medium tracking-[-0.03em] text-auto-accent tabular-nums">
                    {c.proof.case.big}
                  </p>
                  <p className="mt-2 text-[15px] leading-[22px]">{c.proof.case.bigText}</p>
                </div>
                <div>
                  <p className="text-[clamp(44px,9vw,64px)] leading-none font-medium tracking-[-0.03em] tabular-nums">
                    {c.proof.case.second}
                  </p>
                  <p className="mt-2 text-[15px] leading-[22px]">{c.proof.case.secondText}</p>
                </div>
              </div>
              <p className="mt-6 border-t border-auto-line pt-4 text-[14px] leading-[20px] text-auto-ink-2">
                {c.proof.case.note}
              </p>
            </article>

            <article className="rounded-2xl border border-auto-line p-6 sm:p-8">
              <p className="text-[14px] text-auto-ink-2">{c.proof.pkb.label}</p>
              <img
                src="/automation/pkb-logo.png"
                alt={c.proof.pkb.logoAlt}
                width={376}
                height={122}
                loading="lazy"
                decoding="async"
                className="mt-6 h-12 w-auto"
              />
              <h3 className="mt-6 text-[20px] leading-[28px] font-medium">{c.proof.pkb.title}</h3>
              <p className="mt-2 text-[15px] leading-[24px] text-auto-ink-2">{c.proof.pkb.body}</p>
            </article>
          </div>

          <figure className="mt-4 overflow-hidden rounded-2xl border border-auto-line lg:mt-6">
            <video
              controls
              playsInline
              preload="none"
              poster="/automation/crm-poster.jpg"
              width={1280}
              height={720}
              className="block aspect-video w-full bg-auto-tint"
              aria-label={c.proof.film.title}
            >
              <source src="/automation/crm-demo.mp4" type="video/mp4" />
            </video>
            <figcaption className="px-6 py-4 text-[14px] leading-[20px] text-auto-ink-2">
              <span className="font-medium text-auto-ink">{c.proof.film.title}.</span>{" "}
              {c.proof.film.body}
            </figcaption>
          </figure>
        </Section>

        {/* 4. Offer */}
        <Section id="offer" title={c.offer.title} tinted>
          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-6">
            <div className="rounded-2xl border border-auto-line bg-white p-6 sm:p-8">
              <ul className="space-y-3">
                {c.offer.includes.map((i) => (
                  <li key={i} className="flex gap-3 text-[16px] leading-[24px]">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      aria-hidden
                      className="mt-0.5 shrink-0 text-auto-accent"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
                    </svg>
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 lg:gap-6">
              <div className="rounded-2xl border border-auto-line bg-white p-6 sm:p-8">
                <p className="text-[14px] text-auto-ink-2">{c.offer.price.from}</p>
                <p className="text-[clamp(40px,8vw,56px)] leading-[1.05] font-medium tracking-[-0.03em] tabular-nums">
                  {c.offer.price.amount}
                </p>
                <p className="mt-3 text-[14px] leading-[20px] text-auto-ink-2">
                  {c.offer.price.note}
                </p>
              </div>
              <div className="rounded-2xl border border-auto-line bg-white p-6 sm:p-8">
                <h3 className="text-[18px] font-medium">{c.offer.haveCrm.title}</h3>
                <p className="mt-2 text-[15px] leading-[24px] text-auto-ink-2">
                  {c.offer.haveCrm.body}
                </p>
              </div>
            </div>
          </div>

          <h3 className="mt-14 text-[22px] font-medium tracking-[-0.015em]">
            {c.offer.stagesTitle}
          </h3>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.offer.stages.map((s, i) => (
              <li key={s.t} className="rounded-2xl border border-auto-line bg-white p-5">
                <span className="font-mono text-[13px] text-auto-accent">0{i + 1}</span>
                <p className="mt-2 text-[17px] font-medium">{s.t}</p>
                <p className="mt-1 text-[14px] leading-[22px] text-auto-ink-2">{s.d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div>
              <h3 className="text-[22px] font-medium tracking-[-0.015em]">{c.offer.fit.title}</h3>
              <ul className="mt-4 space-y-3 text-[16px] leading-[24px]">
                {c.offer.fit.yes.map((y) => (
                  <li key={y} className="flex gap-3">
                    <span
                      aria-hidden
                      className="mt-[10px] size-1.5 shrink-0 rounded-full bg-auto-accent"
                    />
                    {y}
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-end text-[15px] leading-[24px] text-auto-ink-2">
              <p>{c.offer.fit.no}</p>
              <p className="mt-3">{c.offer.disclaimer}</p>
            </div>
          </div>
        </Section>

        {/* 5. Personal trust + objections + CTA */}
        <Section id="about" title={c.trust.title}>
          <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-14">
            <div>
              <picture>
                <source srcSet="/automation/olzhas.webp" type="image/webp" />
                <img
                  src="/automation/olzhas.jpg"
                  alt={c.trust.photoAlt}
                  width={640}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full max-w-[320px] rounded-2xl object-cover"
                />
              </picture>
              <p className="mt-4 text-[17px] font-medium">{c.trust.name}</p>
              <p className="text-[14px] text-auto-ink-2">{c.trust.role}</p>
            </div>
            <div>
              <div className="max-w-[620px] space-y-4 text-[18px] leading-[28px]">
                {c.trust.note.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <h3 className="mt-12 text-[22px] font-medium tracking-[-0.015em]">
                {c.trust.faqTitle}
              </h3>
              <dl className="mt-4 divide-y divide-auto-line border-y border-auto-line">
                {c.trust.faq.map((f) => (
                  <div key={f.q} className="py-5">
                    <dt className="text-[17px] leading-[24px] font-medium">{f.q}</dt>
                    <dd className="mt-2 max-w-[620px] text-[15px] leading-[24px] text-auto-ink-2">
                      {f.a}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Section>

        <section className="bg-auto-ink py-16 text-white sm:py-24">
          <div className="wrap">
            <h2 className="max-w-[720px] text-[clamp(28px,4.4vw,44px)] leading-[1.1] font-medium tracking-[-0.025em]">
              {c.final.title}
            </h2>
            <p className="mt-4 max-w-[560px] text-[17px] leading-[26px] text-white/80">
              {c.final.body}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <WaButton tone="light">{c.final.cta}</WaButton>
              <p className="text-[15px] text-white/80 tabular-nums">{c.final.number}</p>
            </div>
            <Link
              to="/"
              className="mt-12 inline-block text-[14px] text-white/70 transition-colors hover:text-white"
            >
              {c.final.home}
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
