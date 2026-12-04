import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type RefObject,
} from "react";
import { Asterisk, ArrowDown, DownloadIcon, ExpandIcon } from "@/components/icons";
import { useFinePointer, usePrefersReducedMotion } from "@/components/motion-primitives";
import { DateLabel } from "@/components/home/DateLabel";
import { ExperienceSheet } from "@/components/home/ExperienceSheet";
import { HEAD_CORNER, HEAD_SIZES, headSrc, headSrcSet } from "@/data/heads";
import { intro, site } from "@/data/site";
import { STAGE_HEADS, timeline, type TimelineItem } from "@/data/timeline";
import { useT } from "@/lib/useT";
import { useOpenDiscuss } from "@/components/discuss/DiscussProvider";

const slotOf = (index: number, step: number) => {
  const d = index - step;
  if (d < 0) return "past";
  if (d > 2) return "future";
  return String(d);
};

/**
 * About + Experience in one pinned frame. Scrolling moves through the steps;
 * each step slides the heads one place to the left — the one in focus drifts
 * off behind the text, the next one grows into its place — while the copy and
 * the dates underneath change with it.
 */
export function Stage({
  step,
  goTo,
  stageRef,
  probeRef,
}: {
  step: number;
  goTo: (stop: number) => void;
  stageRef: RefObject<HTMLElement | null>;
  probeRef: RefObject<HTMLDivElement | null>;
}) {
  const { t, locale } = useT();
  const openDiscuss = useOpenDiscuss();
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const tilts = useRef<(HTMLDivElement | null)[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [hint, setHint] = useState<{ label: string; x: number; y: number } | null>(null);

  const active: TimelineItem | null = step > 0 ? (timeline[step - 1] ?? null) : null;
  const shownDates = active ?? timeline[0]!;
  const open = timeline.find((item) => item.id === openId) ?? null;
  const closeSheet = useCallback(() => setOpenId(null), []);

  // A head that has left focus straightens up again.
  useEffect(() => {
    tilts.current.forEach((el, i) => {
      if (el && i !== step) {
        el.style.removeProperty("--rx");
        el.style.removeProperty("--ry");
      }
    });
    setHint(null);
  }, [step]);

  // The head in focus turns a little towards the pointer.
  const onPointerMove = (e: PointerEvent) => {
    if (!fine || reduced) return;
    const el = tilts.current[step];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
    const dy = (e.clientY - (r.top + r.height * 0.585)) / (window.innerHeight / 2);
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    el.style.setProperty("--ry", `${(clamp(dx) * 11).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-clamp(dy) * 8).toFixed(2)}deg`);
    if (hint) setHint((h) => (h ? { ...h, x: e.clientX, y: e.clientY } : h));
  };

  const onPointerLeave = () => {
    const el = tilts.current[step];
    el?.style.removeProperty("--rx");
    el?.style.removeProperty("--ry");
    setHint(null);
  };

  const labelFor = (index: number) => {
    if (index === 0) return site.name;
    const item = timeline[index - 1]!;
    return `${item.copy[locale].org} · ${item.start.y}`;
  };

  const copyState = (index: number) => (index === step ? "active" : index < step ? "past" : "next");

  return (
    <section
      id="about"
      ref={stageRef}
      className="stage"
      style={{ "--steps": STAGE_HEADS.length } as CSSProperties}
    >
      <div ref={probeRef} className="stage-probe" aria-hidden />
      <div id="experience" className="stage-anchor" style={{ top: "var(--step-h)" }} aria-hidden />

      <div className="stage-pin" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
        <div className="stage-heads" aria-hidden>
          {STAGE_HEADS.map((key, i) => {
            const slot = slotOf(i, step);
            const clickable = slot === "1" || slot === "2";
            return (
              <div
                key={key}
                className="head"
                data-slot={slot}
                style={{ "--i": i } as CSSProperties}
                onClick={clickable ? () => goTo(i) : undefined}
                onPointerEnter={
                  clickable && fine
                    ? (e) => setHint({ label: labelFor(i), x: e.clientX, y: e.clientY })
                    : undefined
                }
                onPointerLeave={clickable ? () => setHint(null) : undefined}
              >
                <div className="head-float">
                  <div
                    className="head-tilt"
                    ref={(el) => {
                      tilts.current[i] = el;
                    }}
                  >
                    <img
                      src={headSrc(key)}
                      srcSet={headSrcSet(key)}
                      sizes={HEAD_SIZES}
                      width={900}
                      height={919}
                      alt=""
                      draggable={false}
                      decoding="async"
                      loading={i < 3 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : undefined}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="head-expand grid h-7 w-7 place-items-center rounded-[6px] text-ink-2 transition-colors hover:bg-chip hover:text-ink"
          data-on={active ? "true" : "false"}
          style={
            {
              "--cx": HEAD_CORNER[STAGE_HEADS[step] ?? "neutral"].right,
              "--cy": HEAD_CORNER[STAGE_HEADS[step] ?? "neutral"].top,
            } as CSSProperties
          }
          tabIndex={active ? 0 : -1}
          aria-label={t.stage.openDetails}
          onClick={() => active && setOpenId(active.id)}
        >
          <ExpandIcon size={15} />
        </button>

        <div className="stage-copy">
          <div
            className="copy"
            data-state={copyState(0)}
            inert={step !== 0}
            aria-hidden={step !== 0}
          >
            <h1 className="text-[clamp(30px,3vw,50px)] leading-[1.04] tracking-[-0.03em]">
              {intro[locale].first}
              <br />
              {intro[locale].last}
            </h1>
            {intro[locale].lines.map((line, i) => (
              <p
                key={line}
                // On phones only the first paragraph fits under the heads; the second one
                // (studies, open to work) is repeated in the KBTU chapter and in Contacts.
                className={`mt-5 max-w-[440px] text-[15px] leading-[1.55] text-ink-2 max-md:mt-3 max-md:text-[14px] ${i > 0 ? "max-md:hidden" : ""}`}
              >
                {line}
              </p>
            ))}
            <p className="mt-5 max-w-[440px] text-[13px] leading-[1.55] text-ink-2 max-md:mt-3">
              <span className="font-medium text-ink">{intro[locale].offline.label}</span>
              {" — "}
              {intro[locale].offline.items.join(" · ")}
            </p>
            <div className="mt-7 flex flex-wrap gap-2 max-md:mt-5">
              <button type="button" className="chip-btn group" onClick={openDiscuss}>
                {t.stage.getInTouch}
                <Asterisk
                  size={13}
                  className="transition-transform duration-500 group-hover:rotate-[120deg]"
                />
              </button>
              <a
                className="chip-btn !bg-transparent hover:!bg-chip"
                href={site.cvPath}
                target="_blank"
                rel="noreferrer"
              >
                {t.stage.cv}
                <DownloadIcon size={15} />
              </a>
            </div>
          </div>

          {timeline.map((item, idx) => {
            const c = item.copy[locale];
            const index = idx + 1;
            return (
              <div
                key={item.id}
                className="copy"
                data-state={copyState(index)}
                inert={step !== index}
                aria-hidden={step !== index}
              >
                <p className="text-[15px] font-medium max-md:text-[14px]">{c.org}</p>
                <p className="mt-1 text-[15px] text-ink-2 max-md:text-[13px]">{c.note}</p>
                <h2 className="mt-6 text-[clamp(26px,2.6vw,42px)] leading-[1.08] tracking-[-0.025em] max-md:mt-4">
                  {c.role}
                </h2>
                <p className="mt-6 max-w-[440px] text-[15px] leading-[1.55] text-ink-2 max-md:mt-3 max-md:line-clamp-4 max-md:text-[14px]">
                  {c.summary}
                </p>
                <button
                  type="button"
                  className="chip-btn mt-7 max-md:mt-5"
                  onClick={() => setOpenId(item.id)}
                >
                  {t.stage.details}
                  <ExpandIcon size={13} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="stage-foot">
          <div
            className="timeline-line transition-[clip-path] duration-700"
            style={{ clipPath: step === 0 ? "inset(0 0 0 52%)" : "inset(0 0 0 0)" }}
          />

          <div className="foot-layer" data-on={step === 0 ? "true" : "false"}>
            <button
              type="button"
              tabIndex={step === 0 ? 0 : -1}
              onClick={() => goTo(1)}
              className="absolute top-1/2 left-[52%] -translate-x-full -translate-y-1/2 bg-white pr-6 text-[15px] font-medium"
            >
              {t.stage.experience}
            </button>
            <span className="scroll-hint absolute top-[calc(100%+2.4svh)] left-1/2 flex -translate-x-1/2 items-center gap-1.5 text-[12px] text-ink-2">
              {t.stage.scroll}
              <ArrowDown size={12} />
            </span>
          </div>

          <div
            className="foot-layer flex items-center justify-between px-[calc(var(--gutter)-10px)]"
            data-on={step > 0 ? "true" : "false"}
            aria-hidden={step === 0}
          >
            <DateLabel value={shownDates.end} nowLabel={t.stage.now} />
            <DateLabel value={shownDates.start} nowLabel={t.stage.now} />
          </div>
        </div>
      </div>

      {hint && (
        <div
          className="pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-ink px-3 py-1.5 text-[12px] font-medium whitespace-nowrap text-white"
          style={{ transform: `translate(${hint.x + 14}px, ${hint.y + 16}px)` }}
        >
          {hint.label}
        </div>
      )}

      <ExperienceSheet item={open} onClose={closeSheet} />
    </section>
  );
}
