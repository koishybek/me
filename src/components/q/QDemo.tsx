import { useEffect, useState } from "react";

import type { QCopy } from "@/data/q";
import { QMascot } from "./QMascot";

type Phase = "listen" | "think" | "hint" | "done";

/** Text with `[blanks]` highlighted: the facts Q did not have and the person fills in. */
export function WithBlanks({ text, blankClass }: { text: string; blankClass: string }) {
  return (
    <>
      {text.split(/(\[[^\]]*\]?)/).map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} className={`${blankClass} whitespace-nowrap`}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

/**
 * The hero moment: a call with Q's panel on top of it, replaying what the
 * extension does — the question is heard word by word, Q thinks, the hint streams in.
 * Server render and reduced motion show the finished first scene.
 */
export function QDemo({ copy }: { copy: QCopy["demo"] }) {
  const [scene, setScene] = useState(0);
  const [auto, setAuto] = useState(false);
  const [phase, setPhase] = useState<Phase>("done");
  const [words, setWords] = useState(Number.POSITIVE_INFINITY);
  const [points, setPoints] = useState(Number.POSITIVE_INFINITY);
  const [chars, setChars] = useState(Number.POSITIVE_INFINITY);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(true);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const s = copy.scenes[scene] ?? copy.scenes[0];
    const timers: number[] = [];
    let t = 0;
    const at = (delay: number, fn: () => void) => {
      t += delay;
      timers.push(window.setTimeout(fn, t));
    };
    setPhase("listen");
    setWords(0);
    setPoints(0);
    setChars(0);
    t = 500;
    s.heard.split(" ").forEach((_, i) => at(120, () => setWords(i + 1)));
    at(500, () => setPhase("think"));
    at(800, () => setPhase("hint"));
    s.points.forEach((_, i) => at(160, () => setPoints(i + 1)));
    for (let c = 3; c < s.say.length + 3; c += 3) at(28, () => setChars(c));
    at(200, () => setPhase("done"));
    at(5200, () => setScene((x) => (x + 1) % copy.scenes.length));
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [auto, scene, copy]);

  const s = copy.scenes[scene] ?? copy.scenes[0];
  const heard = s.heard.split(" ").slice(0, words).join(" ");
  const showHint = phase === "hint" || phase === "done";
  const status =
    phase === "listen"
      ? copy.status.listening
      : phase === "think"
        ? copy.status.thinking
        : copy.status.hint;
  const say = s.say.slice(0, chars);

  return (
    <div className="rounded-[20px] bg-[#1d2026] p-3 shadow-[0_24px_64px_rgba(20,27,52,0.18)]">
      <div className="flex gap-3">
        {/* The call: the other person, a small self view, the call controls. */}
        <div className="relative hidden min-h-[440px] flex-1 flex-col overflow-hidden rounded-[12px] bg-[#2a2e35] sm:flex">
          <div className="flex flex-1 items-center justify-center">
            <div className="flex size-24 items-center justify-center rounded-full bg-[#3a3f48] text-[36px] text-[#d6d9e0]">
              {s.them.slice(0, 1)}
            </div>
          </div>
          <p className="absolute bottom-16 left-4 text-[13px] text-[#d6d9e0]">
            {s.them} · {s.them_role}
          </p>
          <div className="absolute right-4 bottom-16 flex h-[72px] w-[104px] items-center justify-center rounded-[8px] bg-[#3a3f48] text-[13px] text-[#b6bbc6]">
            {s.you}
          </div>
          <div className="flex justify-center gap-3 pb-3">
            {["mic", "cam", "end"].map((k) => (
              <span
                key={k}
                className={`flex size-9 items-center justify-center rounded-full ${k === "end" ? "bg-[#d93b3b]" : "bg-[#3a3f48]"}`}
              >
                <CallIcon kind={k} />
              </span>
            ))}
          </div>
        </div>

        {/* Q's panel, as the extension draws it over the call. */}
        <div className="w-full shrink-0 rounded-[14px] bg-white p-2 sm:w-[300px]" aria-live="off">
          <div className="flex items-center gap-2 px-2 pt-1 pb-2">
            <QMascot
              size={28}
              emo={phase === "think" ? "think" : phase === "listen" ? "listen" : "happy"}
            />
            <span className="text-[16px] font-medium">Q</span>
            <span className="hidden text-[12px] text-[#5B6787] min-[400px]:inline">{status}</span>
            <div className="ml-auto flex rounded-[8px] bg-[#F4F7FE] p-0.5">
              {copy.scenes.map((sc, i) => (
                <button
                  key={sc.mode}
                  type="button"
                  onClick={() => setScene(i)}
                  aria-pressed={i === scene}
                  className={`rounded-[6px] px-2 py-1 text-[12px] font-medium transition-colors ${
                    i === scene
                      ? "bg-white text-[#1B47C4] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                      : "text-[#5B6787] hover:text-[#141B34]"
                  }`}
                >
                  {sc.mode}
                </button>
              ))}
            </div>
          </div>

          <div className="flex min-h-[20px] items-center gap-2 px-2 pb-2 text-[12px] text-[#5B6787]">
            <span
              className={`q-bars ${phase === "listen" ? "q-bars-live" : ""}`}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="truncate">{heard || copy.listening}</span>
          </div>

          <div className="rounded-[10px] bg-[#F4F7FE] p-3">
            <p className="font-mono text-[11px] text-[#5B6787]">{copy.question}</p>
            <p className="mt-1 min-h-[40px] text-[14px] leading-[20px] font-medium text-[#141B34]">
              {heard}
            </p>
          </div>

          <div className="mt-2 min-h-[100px] rounded-[10px] bg-[#F4F7FE] p-3">
            {phase === "think" && (
              <span className="q-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
            {showHint && (
              <>
                <p className="flex font-mono text-[11px] text-[#5B6787]">
                  {s.label} · {s.topic}
                  {phase === "done" && (
                    <span className="ml-auto text-[#1B47C4] tabular-nums">{s.seconds}</span>
                  )}
                </p>
                <ul className="mt-1.5 space-y-1">
                  {s.points.slice(0, points).map((p) => (
                    <li
                      key={p}
                      className="relative pl-3.5 text-[13px] leading-[18px] text-[#141B34]"
                    >
                      <span className="absolute top-[7px] left-0.5 size-[5px] rounded-[2px] bg-[#2A62F0]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="mt-2 min-h-[116px] rounded-[10px] bg-[#2A62F0] p-3 text-white">
            <p className="font-mono text-[11px] text-[#E6EEFF]">{s.sayLabel}</p>
            <p className="mt-1 text-[14px] leading-[20px] font-medium">
              {showHint && (
                <WithBlanks text={say} blankClass="rounded-[4px] bg-white px-1 text-[#1B47C4]" />
              )}
            </p>
          </div>
          <p className="px-2 pt-2 pb-1 text-[11px] text-[#5B6787]">
            {phase === "done" ? s.source : " "}
          </p>
        </div>
      </div>
    </div>
  );
}

function CallIcon({ kind }: { kind: string }) {
  const common = {
    width: 16,
    height: 16,
    fill: "none",
    stroke: "#e8eaef",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (kind === "mic")
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <rect x="9" y="3" width="6" height="11" rx="3" />
        <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
      </svg>
    );
  if (kind === "cam")
    return (
      <svg viewBox="0 0 24 24" {...common}>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="m16 10 5-3v10l-5-3" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" {...common}>
      <path d="M4 15c4.5-4 11.5-4 16 0l-2 2.5-3-1.5v-2.5c-2-.6-4-.6-6 0V16l-3 1.5Z" />
    </svg>
  );
}
