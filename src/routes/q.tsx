import { createFileRoute, Link } from "@tanstack/react-router";

import { LangSwitch } from "@/components/SiteHeader";
import { QDemo, WithBlanks } from "@/components/q/QDemo";
import { QHeroChat } from "@/components/q/QHeroChat";
import { QMascot } from "@/components/q/QMascot";
import { QWaitlist } from "@/components/q/QWaitlist";
import { qCopy } from "@/data/q";
import { SITE_URL } from "@/data/site";
import { useT } from "@/lib/useT";

export const Route = createFileRoute("/q")({
  head: ({ match }) => {
    const m = qCopy[match.context.locale].meta;
    return {
      meta: [
        { title: m.title },
        { name: "description", content: m.description },
        { property: "og:title", content: m.title },
        { property: "og:description", content: m.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${SITE_URL}/q` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/q` }],
    };
  },
  component: QPage,
});

function QPage() {
  const { locale } = useT();
  const c = qCopy[locale];

  return (
    <>
      <header className="wrap flex h-[var(--header-h)] items-center gap-6">
        <Link to="/q" className="flex items-center gap-2" aria-label="Q">
          <QMascot size={32} />
          <span className="text-[18px] font-medium">Q</span>
        </Link>
        <nav className="hidden items-center gap-5 text-[14px] text-ink-2 md:flex">
          <a href="#how" className="transition-colors hover:text-ink">
            {c.nav.how}
          </a>
          <a href="#modes" className="transition-colors hover:text-ink">
            {c.nav.modes}
          </a>
          <a href="#faq" className="transition-colors hover:text-ink">
            {c.nav.faq}
          </a>
        </nav>
        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <LangSwitch />
          <a
            href="#join"
            className="inline-flex h-9 items-center rounded-[8px] bg-[#2A62F0] px-3 text-[14px] font-medium whitespace-nowrap text-white transition-colors hover:bg-[#1B47C4] sm:px-4"
          >
            {c.nav.join}
          </a>
        </div>
      </header>

      <main>
        {/* Hero: what Q is and the form on one side; the idea as a short dialogue on the other. */}
        <section className="wrap grid min-h-[calc(100svh-var(--header-h))] grid-cols-[minmax(0,1fr)] items-center gap-12 py-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:py-16">
          <div id="join" className="scroll-mt-24">
            <h1 className="max-w-[640px] text-[clamp(38px,4.6vw,60px)] leading-[1.06] font-medium tracking-[-0.03em]">
              {c.hero.title}
            </h1>
            <p className="mt-6 max-w-[34rem] text-[18px] leading-[28px] text-ink-2">
              {c.hero.lede}
            </p>
            <div className="mt-8">
              <QWaitlist copy={c.form} locale={locale} source="koishybek.me/q#hero" />
            </div>
          </div>
          <QHeroChat copy={c.demo} />
        </section>

        <section id="live" className="wrap scroll-mt-20 py-20">
          <div className="max-w-[640px]">
            <h2 className="text-[clamp(28px,3vw,36px)] leading-[1.15] font-medium tracking-[-0.02em]">
              {c.live.title}
            </h2>
            <p className="mt-3 text-[16px] leading-[24px] text-ink-2">{c.live.body}</p>
          </div>
          <div className="mt-10 max-w-[980px]">
            <QDemo copy={c.demo} />
          </div>
        </section>

        <section id="how" className="wrap scroll-mt-20 py-20">
          <h2 className="text-[clamp(28px,3vw,36px)] leading-[1.15] font-medium tracking-[-0.02em]">
            {c.how.title}
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
            {c.how.steps.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-5">
                <span className="font-mono text-[12px] text-ink-2 tabular-nums">0{i + 1}</span>
                <h3 className="mt-3 text-[20px] leading-[1.3] font-medium">{s.title}</h3>
                <p className="mt-2 max-w-[34ch] text-[15px] leading-[22px] text-ink-2">
                  {i === 1 ? <Keys text={s.body} /> : s.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section id="modes" className="wrap scroll-mt-20 py-20">
          <h2 className="text-[clamp(28px,3vw,36px)] leading-[1.15] font-medium tracking-[-0.02em]">
            {c.modes.title}
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {c.modes.items.map((m) => (
              <article key={m.name} className="rounded-[16px] bg-chip p-6 md:p-8">
                <p className="text-[14px] text-ink-2">{m.who}</p>
                <h3 className="mt-1 text-[28px] leading-[1.15] font-medium tracking-[-0.02em]">
                  {m.name}
                </h3>
                <p className="mt-4 max-w-[46ch] text-[15px] leading-[22px] text-ink-2">{m.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap grid gap-10 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-[clamp(28px,3vw,36px)] leading-[1.15] font-medium tracking-[-0.02em]">
              {c.honest.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[16px] leading-[24px] text-ink-2">
              {c.honest.body}
            </p>
          </div>
          <div className="grid gap-3">
            <figure className="rounded-[16px] bg-[#2A62F0] p-5 text-white">
              <p className="font-mono text-[11px] text-[#E6EEFF]">{c.demo.scenes[0].sayLabel}</p>
              <p className="mt-1.5 text-[16px] leading-[24px] font-medium">
                <WithBlanks
                  text={c.demo.scenes[0].say}
                  blankClass="rounded-[4px] bg-white px-1 text-[#1B47C4]"
                />
              </p>
              <figcaption className="mt-3 text-[13px] text-[#E6EEFF]">
                {c.honest.blankCaption}
              </figcaption>
            </figure>
            <figure className="rounded-[16px] bg-[#FFF1F1] p-5">
              <p className="font-mono text-[11px] text-[#8f2a2a]">{c.demo.scenes[1].label} · 1C</p>
              <p className="mt-1.5 text-[16px] leading-[24px] font-medium text-[#b4232a]">
                {c.honest.missing}
              </p>
              <figcaption className="mt-3 text-[13px] text-[#8f2a2a]">
                {c.honest.missingCaption}
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="faq" className="wrap scroll-mt-20 py-20">
          <h2 className="text-[clamp(28px,3vw,36px)] leading-[1.15] font-medium tracking-[-0.02em]">
            {c.faq.title}
          </h2>
          <dl className="mt-8 max-w-[760px]">
            {c.faq.items.map((f) => (
              <div key={f.q} className="border-t border-line py-5">
                <dt className="text-[17px] font-medium">{f.q}</dt>
                <dd className="mt-2 text-[15px] leading-[22px] text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="wrap py-20">
          <div className="grid gap-8 rounded-[20px] bg-chip p-6 md:p-12 lg:grid-cols-2 lg:items-end">
            <div>
              <QMascot size={72} emo="happy" />
              <h2 className="mt-6 text-[clamp(28px,3vw,36px)] leading-[1.15] font-medium tracking-[-0.02em]">
                {c.cta.title}
              </h2>
              <p className="mt-3 max-w-[44ch] text-[16px] leading-[24px] text-ink-2">
                {c.cta.body}
              </p>
            </div>
            <QWaitlist copy={c.form} locale={locale} source="koishybek.me/q#cta" />
          </div>
        </section>
      </main>

      <footer className="wrap flex flex-col gap-3 border-t border-line py-8 text-[14px] text-ink-2 sm:flex-row sm:items-center sm:justify-between">
        <span>{c.footer}</span>
        <span className="flex gap-5">
          <Link to="/" className="link-line">
            koishybek.me
          </Link>
          <Link to="/privacy" className="link-line">
            {c.form.privacy}
          </Link>
        </span>
      </footer>
    </>
  );
}

/** "Ctrl + Shift + Q" in a sentence becomes keycaps — Q's signature detail. */
function Keys({ text }: { text: string }) {
  const parts = text.split(/(Ctrl \+ Shift \+ Q)/);
  return (
    <>
      {parts.map((p, i) =>
        p === "Ctrl + Shift + Q" ? (
          <span key={i} className="inline-flex translate-y-[-1px] gap-1 align-middle">
            {["Ctrl", "Shift", "Q"].map((k) => (
              <kbd
                key={k}
                className="rounded-[4px] border border-line bg-white px-1.5 font-mono text-[12px] leading-[20px] text-ink"
              >
                {k}
              </kbd>
            ))}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}
