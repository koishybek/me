import { Link } from "@tanstack/react-router";
import { useInView } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { DownloadIcon, GithubIcon, TelegramIcon, WhatsappIcon } from "@/components/icons";
import { usePrefersReducedMotion } from "@/components/motion-primitives";
import { HEADS, headSrc } from "@/data/heads";
import { site } from "@/data/site";
import { useT } from "@/lib/useT";
import { useOpenDiscuss } from "@/components/discuss/DiscussProvider";

/** Every look from the page, flicking by like a slot machine. Click for the next. */
function CyclingHead({ label }: { label: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused || !inView) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % HEADS.length), 560);
    return () => window.clearInterval(id);
  }, [reduced, paused, inView]);

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onClick={() => setIndex((i) => (i + 1) % HEADS.length)}
      className="relative h-[132px] w-[130px] transition-transform duration-300 ease-[var(--ease-out)] hover:scale-110 active:scale-95"
    >
      {HEADS.map((key, i) => (
        <img
          key={key}
          src={headSrc(key, "sm")}
          alt=""
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}
    </button>
  );
}

export function Contacts({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const { t, locale } = useT();
  const openDiscuss = useOpenDiscuss();
  const channels = [
    { label: t.contacts.call, value: site.phone, href: `tel:+${site.whatsapp}` },
    { label: t.contacts.telegram, value: site.telegramHandle, href: site.telegram },
    { label: t.contacts.email, value: site.email, href: `mailto:${site.email}` },
  ];
  const socials = [
    { label: "GitHub", href: site.github, icon: <GithubIcon /> },
    { label: "Telegram", href: site.telegram, icon: <TelegramIcon /> },
    { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, icon: <WhatsappIcon /> },
    { label: t.stage.cv, href: site.cvPath, icon: <DownloadIcon /> },
  ];

  return (
    <section
      id="contacts"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center px-[var(--gutter)] pt-[calc(var(--header-h)+6svh)] pb-8 text-center"
    >
      <div className="flex flex-1 flex-col items-center justify-center">
        <CyclingHead label={locale === "ru" ? "Следующий образ" : "Next look"} />
        <h2 className="mt-6 max-w-[640px] text-[clamp(26px,2.5vw,38px)] leading-[1.15] tracking-[-0.02em]">
          {t.contacts.title}
        </h2>
        <button
          type="button"
          onClick={openDiscuss}
          className="mt-7 inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-opacity hover:opacity-85 active:scale-[0.97]"
        >
          <WhatsappIcon size={18} />
          {t.discuss.cta}
        </button>

        <div className="mt-14 grid w-full max-w-[1120px] gap-9 md:mt-16 md:grid-cols-3 md:gap-6">
          {channels.map((c) => (
            <div key={c.label}>
              <p className="text-[14px] font-medium">{c.label}</p>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                className="mt-2.5 inline-block text-[clamp(22px,2.1vw,30px)] tracking-[-0.015em] text-ink-3 transition-colors duration-300 hover:text-ink"
              >
                {c.value}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-12 flex gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              title={s.label}
              className="icon-btn"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <footer className="mt-16 flex flex-col items-center gap-1.5 text-[12px] text-ink-2">
        <p>{t.contacts.open}</p>
        <p>
          © 2026 {site.name} · {locale === "ru" ? "Алматы" : site.city} ·{" "}
          <Link to="/guestbook" className="link-line text-ink">
            {t.contacts.guestbook}
          </Link>
        </p>
      </footer>
    </section>
  );
}
