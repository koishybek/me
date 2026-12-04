import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { privacy, type PolicySection } from "@/data/privacy";
import { site } from "@/data/site";
import { useT } from "@/lib/useT";

// One policy for the website and for AutomateMe, the Instagram assistant of @koishybek.o.
// Meta links to this URL for the app's live mode, so the path must not change.

const INSTAGRAM = "https://www.instagram.com/koishybek.o/";

export const Route = createFileRoute("/privacy")({
  head: ({ match }) => {
    const p = privacy[match.context.locale];
    return {
      meta: [
        { title: `${p.title} — Olzhas Koishybek` },
        { name: "description", content: p.lede },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: PrivacyPage,
});

/** Turns the {email} and {instagram} placeholders into links. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\{email\}|\{instagram\})/);
  return (
    <>
      {parts.map((part, i): ReactNode => {
        if (part === "{email}")
          return (
            <a key={i} className="link-line text-ink" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          );
        if (part === "{instagram}")
          return (
            <a
              key={i}
              className="link-line text-ink"
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
            >
              @koishybek.o
            </a>
          );
        return part;
      })}
    </>
  );
}

function Sections({ items }: { items: PolicySection[] }) {
  return (
    <>
      {items.map((s) => (
        <section key={s.title} className="mt-10">
          <h3 className="text-[20px] font-medium tracking-[-0.01em]">{s.title}</h3>
          <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-ink-2">
            {s.body.map((para) => (
              <p key={para}>
                <Rich text={para} />
              </p>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function PrivacyPage() {
  const { locale } = useT();
  const p = privacy[locale];
  return (
    <>
      <SiteHeader />
      <main className="wrap max-w-[760px] pt-[calc(var(--header-h)+8svh)] pb-24">
        <h1 className="text-[clamp(32px,4vw,60px)] leading-[1.05] tracking-[-0.035em] [overflow-wrap:anywhere] hyphens-auto">
          {p.title}
        </h1>
        <p className="mt-4 text-[14px] text-ink-2">{p.updated}</p>
        <p className="mt-8 text-[18px] leading-relaxed">{p.lede}</p>

        <h2 className="mt-16 text-[clamp(26px,2.6vw,36px)] leading-tight tracking-[-0.025em]">
          {p.siteTitle}
        </h2>
        <Sections items={p.site} />

        <hr className="mt-16 border-line" />

        <h2 className="mt-12 text-[clamp(26px,2.6vw,36px)] leading-tight tracking-[-0.025em]">
          {p.appTitle}
        </h2>
        <Sections items={p.app} />
      </main>
      <SiteFooter />
    </>
  );
}
