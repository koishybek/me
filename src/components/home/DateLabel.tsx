import { useRef, type CSSProperties } from "react";
import type { YearMonth } from "@/data/timeline";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** One digit on a vertical strip, rolled to its value. */
function Reel({ digit, order }: { digit: number; order: number }) {
  return (
    <span className="reel" aria-hidden>
      <span
        className="reel-strip"
        style={{ transform: `translateY(${-digit * 20}px)`, "--d": order } as CSSProperties}
      >
        {DIGITS.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  );
}

/**
 * "08 2026" whose digits roll like an odometer when the value changes, or the
 * word for "now". A year-only date folds the month away instead of guessing it.
 */
export function DateLabel({ value, nowLabel }: { value: YearMonth | "now"; nowLabel: string }) {
  // Keep the last real date while "now" is showing, so the reels fade out in
  // place rather than spinning to zero.
  const last = useRef<YearMonth>({ y: 2026, m: 1 });
  if (value !== "now") last.current = value;
  const isNow = value === "now";
  const { y, m } = last.current;
  const month = m ? String(m).padStart(2, "0") : "00";
  const spoken = isNow ? nowLabel : m ? `${month}.${y}` : String(y);

  return (
    <span className="date">
      <span className="sr-only">{spoken}</span>
      <span className="inline-flex" data-hidden={isNow} aria-hidden>
        <span
          className="inline-flex overflow-hidden transition-[max-width,opacity,margin] duration-500"
          style={{
            maxWidth: m ? "2.6em" : 0,
            opacity: m ? 1 : 0,
            marginRight: m ? "0.5em" : 0,
          }}
        >
          <Reel digit={Number(month[0])} order={0} />
          <Reel digit={Number(month[1])} order={1} />
        </span>
        {String(y)
          .split("")
          .map((c, i) => (
            <Reel key={i} digit={Number(c)} order={i + 2} />
          ))}
      </span>
      <span data-hidden={!isNow} aria-hidden>
        {nowLabel}
      </span>
    </span>
  );
}
