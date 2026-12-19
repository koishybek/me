import { useCallback, useEffect, useRef, useState } from "react";

import { automation } from "@/data/automation";

const d = automation.demo;
const LAST = 6;
const TICK_MS = 1500;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(q.matches);
    const on = () => setReduced(q.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return reduced;
}

function show(on: boolean): string {
  return on ? "auto-pop opacity-100 translate-y-0" : "auto-pop translate-y-2 opacity-0";
}

/**
 * Mini demo: client message, agent reply, form fields, CRM card, manager notification.
 * Every element is always in the DOM (the server HTML shows the finished state), and the
 * steps only toggle opacity and transform, so it costs almost nothing on a phone.
 */
export function AutoDemo() {
  const [step, setStep] = useState(LAST);
  const reduced = usePrefersReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef<number | null>(null);
  const started = useRef(false);

  const stop = useCallback(() => {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
  }, []);

  const play = useCallback(() => {
    stop();
    setStep(0);
    timer.current = window.setInterval(() => {
      setStep((s) => {
        if (s >= LAST) {
          stop();
          return s;
        }
        return s + 1;
      });
    }, TICK_MS);
  }, [stop]);

  useEffect(() => {
    if (reduced || !root.current) return undefined;
    const el = root.current;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started.current) {
          started.current = true;
          play();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [reduced, play, stop]);

  const done = step >= LAST;

  return (
    <div ref={root}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-6">
        {/* Chat */}
        <div className="overflow-hidden rounded-2xl border border-auto-line bg-white">
          <div className="flex items-center gap-3 border-b border-auto-line px-4 py-3">
            <span
              aria-hidden
              className="grid size-8 place-items-center rounded-full bg-auto-tint text-[13px] font-medium text-auto-ink"
            >
              А
            </span>
            <span className="text-[15px] font-medium text-auto-ink">{d.chatTitle}</span>
          </div>
          <div className="flex min-h-[420px] flex-col gap-3 bg-auto-tint p-4 sm:min-h-[440px]">
            <div className={`max-w-[85%] self-start ${show(step >= 1)}`}>
              <p className="rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-[15px] leading-[22px] text-auto-ink">
                {d.messages.c1}
              </p>
            </div>
            <div className={`max-w-[85%] self-end ${show(step >= 2)}`}>
              <p className="rounded-2xl rounded-tr-md bg-[#dff3d6] px-3.5 py-2.5 text-[15px] leading-[22px] text-auto-ink">
                {d.messages.a1}
              </p>
              <p className="mt-1 text-right font-mono text-[12px] text-auto-accent tabular-nums">
                {d.timer}
              </p>
            </div>
            <div className={`max-w-[85%] self-start ${show(step >= 3)}`}>
              <div className="flex items-center gap-3 rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  aria-hidden
                  className="shrink-0 text-auto-accent"
                >
                  <path d="M4 3.5v9l8-4.5z" fill="currentColor" />
                </svg>
                <span aria-hidden className="flex h-4 items-center gap-[3px]">
                  {[6, 12, 8, 14, 5, 10, 13, 7, 11, 6, 9, 4].map((h, i) => (
                    <span
                      key={i}
                      className="w-[2px] rounded-full bg-auto-ink-2"
                      style={{ height: h }}
                    />
                  ))}
                </span>
                <span className="font-mono text-[12px] text-auto-ink-2">0:07</span>
              </div>
              <p className="mt-1 pl-1 text-[13px] leading-[18px] text-auto-ink-2">
                {d.messages.c2} · {d.messages.c2text}
              </p>
            </div>
            <div className={`max-w-[85%] self-end ${show(step >= 4)}`}>
              <p className="rounded-2xl rounded-tr-md bg-[#dff3d6] px-3.5 py-2.5 text-[15px] leading-[22px] text-auto-ink">
                {d.messages.a2}
              </p>
            </div>
          </div>
        </div>

        {/* Form, CRM, notification */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-auto-line bg-white p-4">
            <p className="text-[13px] text-auto-ink-2">{d.form.title}</p>
            <dl className="mt-3 divide-y divide-auto-line">
              {d.form.rows.map((r, i) => (
                <div
                  key={r.k}
                  className="flex items-baseline justify-between gap-4 py-2 text-[15px]"
                >
                  <dt className="text-auto-ink-2">{r.k}</dt>
                  <dd
                    className={`text-right font-medium text-auto-ink ${show(step >= 4)}`}
                    style={{ transitionDelay: step >= 4 ? `${i * 160}ms` : "0ms" }}
                  >
                    {r.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`rounded-2xl border border-auto-line bg-white p-4 ${show(step >= 5)}`}>
            <p className="text-[13px] text-auto-ink-2">{d.crm.title}</p>
            <p className="mt-2 text-[17px] font-medium text-auto-ink">{d.crm.deal}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
              <span className="rounded-md bg-auto-tint px-2 py-1 text-auto-ink-2">
                {d.crm.source}
              </span>
              <span className="text-auto-ink-2 line-through">{d.crm.stageFrom}</span>
              <span className="rounded-md bg-auto-accent px-2 py-1 font-medium text-white">
                {d.crm.stageTo}
              </span>
            </div>
          </div>

          <div
            className={`flex items-start gap-3 rounded-2xl bg-auto-ink p-4 text-white ${show(step >= 6)}`}
          >
            <span aria-hidden className="mt-1 size-2 shrink-0 rounded-full bg-[#7fb0ff]" />
            <div>
              <p className="text-[13px] text-white/75">{d.notify.from}</p>
              <p className="mt-0.5 text-[15px] font-medium">{d.notify.title}</p>
              <p className="mt-0.5 text-[14px] leading-[20px] text-white/85">{d.notify.body}</p>
            </div>
          </div>
        </div>
      </div>

      <ol className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] leading-[18px] sm:grid-cols-5">
        {d.steps.map((s, i) => {
          const on = step >= [1, 2, 4, 5, 6][i]!;
          return (
            <li
              key={s}
              className={`flex items-start gap-2 transition-colors duration-300 ${on ? "text-auto-ink" : "text-auto-ink-2"}`}
            >
              <span
                className={`mt-px grid size-5 shrink-0 place-items-center rounded-full font-mono text-[11px] transition-colors duration-300 ${on ? "bg-auto-accent text-white" : "bg-auto-tint text-auto-ink-2"}`}
              >
                {i + 1}
              </span>
              {s}
            </li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-auto-ink-2">
        <span>{d.caption}</span>
        {done && !reduced && (
          <button
            type="button"
            onClick={play}
            className="rounded-md px-2 py-1 font-medium text-auto-accent transition-colors hover:text-auto-accent-hover"
          >
            {d.replay}
          </button>
        )}
      </div>
    </div>
  );
}
