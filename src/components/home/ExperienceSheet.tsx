import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { CloseIcon, ArrowUpRight } from "@/components/icons";
import { EASE } from "@/components/motion-primitives";
import { headSrc } from "@/data/heads";
import { getProject, oneLinerFor } from "@/data/projects";
import type { TimelineItem, YearMonth } from "@/data/timeline";
import { useT } from "@/lib/useT";

const fmt = (d: YearMonth | "now", now: string) =>
  d === "now" ? now : d.m ? `${String(d.m).padStart(2, "0")} ${d.y}` : String(d.y);

/**
 * The long version of a chapter: every CV bullet and the projects that came
 * out of it. A side sheet on wide screens, a bottom sheet on phones.
 */
export function ExperienceSheet({
  item,
  onClose,
}: {
  item: TimelineItem | null;
  onClose: () => void;
}) {
  const { t, locale } = useT();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;
    returnTo.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      // Keep Tab inside the sheet while it is open.
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      returnTo.current?.focus({ preventScroll: true });
    };
  }, [item, onClose]);

  const c = item?.copy[locale];
  const courses = item?.courses?.[locale];
  const related =
    item?.related
      .map(getProject)
      .filter((p) => p !== undefined)
      .slice(0, 8) ?? [];

  return (
    <AnimatePresence>
      {item && c && (
        <motion.div
          key="sheet"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label={t.stage.close}
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[90svh] flex-col overflow-hidden rounded-t-[20px] bg-white shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.25)] md:inset-y-3 md:right-3 md:left-auto md:max-h-none md:w-[min(560px,calc(100vw-24px))] md:rounded-[18px]"
            initial={{ y: "8%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "6%", opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <div className="flex items-start justify-between gap-6 px-6 pt-6 md:px-8 md:pt-8">
              <div className="flex items-center gap-4">
                <img
                  src={headSrc(item.head, "sm")}
                  alt=""
                  className="-my-3 h-[92px] w-[90px] shrink-0 object-contain"
                />
                <div>
                  <p className="text-[15px] font-medium">{c.org}</p>
                  <p className="mt-0.5 text-[14px] text-ink-2">{c.note}</p>
                </div>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={t.stage.close}
                className="icon-btn shrink-0"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="overflow-y-auto px-6 pt-7 pb-8 md:px-8">
              <h3 id="sheet-title" className="text-[28px] leading-[1.1] tracking-[-0.02em]">
                {c.role}
              </h3>
              <p className="mt-2 text-[14px] font-medium tabular-nums text-ink-2">
                {fmt(item.start, t.stage.now)} — {fmt(item.end, t.stage.now)}
              </p>

              <ul className="mt-7 border-t border-line">
                {c.details.map((d) => (
                  <li key={d} className="border-b border-line py-4 text-[15px] leading-[1.55]">
                    {d}
                  </li>
                ))}
              </ul>

              {courses && (
                <section className="mt-9" aria-labelledby="sheet-courses">
                  <h4 id="sheet-courses" className="text-[14px] font-medium">
                    {courses.title}
                  </h4>
                  {courses.groups.map((g) => (
                    <div key={g.label} className="mt-4">
                      <p className="text-[13px] text-ink-2">{g.label}</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {g.items.map((name) => (
                          <li
                            key={name}
                            className="rounded-full bg-chip px-3 py-1.5 text-[13px] leading-tight"
                          >
                            {name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              )}

              {related.length > 0 && (
                <>
                  <p className="mt-9 text-[14px] font-medium">{t.stage.related}</p>
                  <ul className="mt-3 flex flex-col gap-2">
                    {related.map((p) => (
                      <li key={p.slug}>
                        <Link
                          to="/work/$slug"
                          params={{ slug: p.slug }}
                          className="group flex items-center gap-4 rounded-[12px] p-2 -mx-2 transition-colors hover:bg-chip"
                        >
                          <span className="h-[52px] w-[84px] shrink-0 overflow-hidden rounded-[8px] bg-chip">
                            {p.imageUrl ? (
                              <img
                                src={p.imageUrl}
                                alt=""
                                loading="lazy"
                                className="h-full w-full object-cover object-top"
                              />
                            ) : (
                              <img
                                src={headSrc(item.head, "sm")}
                                alt=""
                                className="mx-auto h-full object-contain p-1"
                              />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15px] font-medium">{p.name}</span>
                            <span className="block truncate text-[13px] text-ink-2">
                              {oneLinerFor(p, locale)}
                            </span>
                          </span>
                          <ArrowUpRight className="shrink-0 text-ink-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
