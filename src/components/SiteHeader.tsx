import { Link } from "@tanstack/react-router";
import { useEffect, useState, type MouseEvent } from "react";
import { site } from "@/data/site";
import { useT } from "@/lib/useT";
import { chooseLocale, type Locale } from "@/lib/locale";

export type Section = "about" | "experience" | "work" | "contacts";

const SECTIONS: Section[] = ["about", "experience", "work", "contacts"];

/**
 * Wordmark, the four stops of the home page, and the language switch.
 * On the home page `onNavigate` scrolls in place; elsewhere the links go home.
 */
export function SiteHeader({
  current,
  onNavigate,
}: {
  current?: Section;
  onNavigate?: (section: Section) => void;
}) {
  const { t } = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const go = (section: Section) => (e: MouseEvent) => {
    setOpen(false);
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(section);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-h)] bg-white/85 backdrop-blur-md backdrop-saturate-150">
      <div className="relative flex h-full items-center justify-between px-[var(--gutter)]">
        <Link
          to="/"
          onClick={onNavigate ? go("about") : undefined}
          className="text-[15px] font-medium tracking-[-0.01em]"
        >
          {site.mark}
        </Link>

        <nav
          aria-label={t.nav.menu}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 text-[14px] md:flex"
        >
          {SECTIONS.map((s) => (
            <Link
              key={s}
              to="/"
              hash={s}
              // Without includeHash all four links match "/" and Link marks every one current.
              activeOptions={{ includeHash: true }}
              onClick={go(s)}
              data-current={current === s ? "true" : undefined}
              aria-current={current === s ? "location" : undefined}
              className="nav-link"
            >
              {t.nav[s]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LangSwitch />
          <button
            type="button"
            className="text-[14px] font-medium md:hidden"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 flex flex-col bg-white px-[var(--gutter)] pt-8 pb-10 md:hidden">
          <nav className="flex flex-col gap-4">
            {SECTIONS.map((s) => (
              <Link
                key={s}
                to="/"
                hash={s}
                activeOptions={{ includeHash: true }}
                onClick={go(s)}
                aria-current={current === s ? "location" : undefined}
                className="text-[34px] leading-tight tracking-[-0.02em]"
              >
                {t.nav[s]}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3 text-[15px] text-ink-2">
            <Link to="/guestbook" onClick={() => setOpen(false)}>
              {t.nav.guestbook}
            </Link>
            <a href={site.cvPath} target="_blank" rel="noreferrer">
              {t.stage.cv}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

/** "RU (EN)": the language in use sits in a pill. */
function LangSwitch() {
  const { t, locale } = useT();
  const options: Locale[] = ["ru", "en"];
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center gap-1">
      {options.map((l) => {
        const on = l === locale;
        return (
          <button
            key={l}
            type="button"
            aria-pressed={on}
            onClick={() => !on && chooseLocale(l)}
            className={
              on
                ? "rounded-full border border-ink px-[7px] py-px text-[12px] font-medium uppercase"
                : "px-[5px] py-px text-[12px] font-medium uppercase text-ink-2 transition-colors hover:text-ink"
            }
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}
