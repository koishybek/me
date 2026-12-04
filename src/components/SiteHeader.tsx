import { Link } from "@tanstack/react-router";
import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { site } from "@/data/site";
import { useT } from "@/lib/useT";
import { chooseLocale, type Locale } from "@/lib/locale";
import { useOpenDiscuss } from "@/components/discuss/DiscussProvider";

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
  const openDiscuss = useOpenDiscuss();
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
          className="text-[14px] font-medium tracking-[-0.01em] whitespace-nowrap sm:text-[15px]"
        >
          {site.mark}
        </Link>

        <nav
          aria-label={t.nav.menu}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 text-[14px] lg:flex"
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

        <div className="flex items-center gap-2.5 lg:gap-4">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openDiscuss();
            }}
            // Below 640px the three-language switch needs the room; the button moves into the menu.
            className="h-8 rounded-full bg-ink px-3 text-[13px] md:px-3.5 font-medium whitespace-nowrap text-white transition-opacity hover:opacity-85 active:scale-[0.97] max-sm:hidden"
          >
            <span className="lg:hidden">{t.discuss.ctaShort}</span>
            <span className="max-lg:hidden">{t.discuss.cta}</span>
          </button>
          <LangSwitch />
          <button
            type="button"
            className="text-[14px] font-medium lg:hidden"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
      </div>

      {/* Portalled: the header's backdrop-filter makes it the containing block
          for fixed children, which would squeeze the menu into 64px. */}
      {open &&
        createPortal(
          <div className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 flex flex-col bg-white px-[var(--gutter)] pt-8 pb-10 lg:hidden">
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
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openDiscuss();
              }}
              className="mt-8 h-12 self-start rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-85 active:scale-[0.97] sm:hidden"
            >
              {t.discuss.cta}
            </button>
            <div className="mt-auto flex flex-col gap-3 text-[15px] text-ink-2">
              <Link to="/guestbook" onClick={() => setOpen(false)}>
                {t.nav.guestbook}
              </Link>
              <a href={site.cvPath} target="_blank" rel="noreferrer">
                {t.stage.cv}
              </a>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}

/** "KZ RU (EN)": the language in use sits in a pill. */
const LANG_LABEL: Record<Locale, { short: string; name: string }> = {
  kk: { short: "KZ", name: "Қазақша" },
  ru: { short: "RU", name: "Русский" },
  en: { short: "EN", name: "English" },
};

function LangSwitch() {
  const { t, locale } = useT();
  const options: Locale[] = ["kk", "ru", "en"];
  return (
    <div role="group" aria-label={t.nav.language} className="flex items-center gap-1">
      {options.map((l) => {
        const on = l === locale;
        return (
          <button
            key={l}
            type="button"
            aria-pressed={on}
            aria-label={LANG_LABEL[l].name}
            lang={l}
            onClick={() => !on && chooseLocale(l)}
            className={
              on
                ? "rounded-full border border-ink px-[7px] py-px text-[12px] font-medium uppercase"
                : "px-[5px] py-px text-[12px] font-medium uppercase text-ink-2 transition-colors hover:text-ink"
            }
          >
            {LANG_LABEL[l].short}
          </button>
        );
      })}
    </div>
  );
}
