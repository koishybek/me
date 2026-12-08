import { useEffect, useState } from "react";

import type { QCopy } from "@/data/q";
import { WithBlanks } from "./QDemo";
import { QMascot, type QEmo } from "./QMascot";

type Step = 0 | 1 | 2 | 3;

/**
 * The first-screen idea in one picture: someone asks, Q listens, thinks and
 * suggests what to say. Server render and reduced motion show the last step.
 */
export function QHeroChat({ copy }: { copy: QCopy["demo"] }) {
  const s = copy.scenes[0];
  const [step, setStep] = useState<Step>(3);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const run = () => {
      setStep(0);
      timers.push(window.setTimeout(() => setStep(1), 700));
      timers.push(window.setTimeout(() => setStep(2), 2000));
      timers.push(window.setTimeout(() => setStep(3), 2900));
      timers.push(window.setTimeout(run, 9500));
    };
    run();
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const emo: QEmo = step === 0 ? "idle" : step === 1 ? "listen" : step === 2 ? "think" : "happy";
  const enter = "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div className="relative mx-auto flex w-full max-w-[560px] flex-col gap-4">
      {/* The other person's question. */}
      <div
        className={`${enter} max-w-[86%] self-start rounded-[20px] rounded-bl-[6px] bg-chip px-5 py-4 ${
          step >= 1 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <p className="text-[13px] text-ink-2">
          {s.them} · {s.them_role}
        </p>
        <p className="mt-1 text-[17px] leading-[24px] font-medium">{s.heard}</p>
      </div>

      {/* Q and its answer. */}
      <div className="flex items-end gap-3 self-end">
        <div
          className={`${enter} max-w-[380px] rounded-[20px] rounded-br-[6px] bg-[#2A62F0] px-5 py-4 text-white ${
            step >= 3 ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
          aria-hidden={step < 3}
        >
          <p className="text-[13px] text-[#E6EEFF]">{s.sayLabel}</p>
          <p className="mt-1 text-[17px] leading-[24px] font-medium">
            <WithBlanks text={s.say} blankClass="rounded-[4px] bg-white px-1 text-[#1B47C4]" />
          </p>
        </div>
        <div className="shrink-0">
          <QMascot emo={emo} size={184} shadow />
        </div>
      </div>
      <p className="self-end pr-2 font-mono text-[12px] text-ink-2 tabular-nums">
        {step >= 3 ? `${s.source} · ${s.seconds}` : " "}
      </p>
    </div>
  );
}
