import { useId } from "react";

/**
 * Q's mascot: a round blue speech bubble with a face; its tail makes the letter Q.
 * Same drawing as brand/mascot.js in the Q repository, as JSX.
 */
export type QEmo = "idle" | "listen" | "think" | "ready" | "happy";

const C = {
  body: "#2A62F0",
  bodyTop: "#4F82FF",
  bodyLow: "#1F4FD1",
  ink: "#141B34",
  cheek: "#A9C2FF",
};

const EY = 116;
const LX = 96;
const RX = 144;

function Eye({ cx, dx = 0, dy = 0, h = 26 }: { cx: number; dx?: number; dy?: number; h?: number }) {
  const r = Math.min(11.5, h * 0.46);
  return (
    <>
      <ellipse cx={cx} cy={EY} rx={21} ry={h} fill="#fff" />
      <circle cx={cx + dx} cy={EY + 3 + dy} r={r} fill={C.ink} />
      <circle cx={cx + dx + 3.6} cy={EY - 1 + dy} r={3.6} fill="#fff" />
    </>
  );
}

function ArcEye({ cx }: { cx: number }) {
  return (
    <path
      d={`M ${cx - 15} ${EY + 6} Q ${cx} ${EY - 14} ${cx + 15} ${EY + 6}`}
      fill="none"
      stroke="#fff"
      strokeWidth={8}
      strokeLinecap="round"
    />
  );
}

export function QMascot({
  emo = "idle",
  size = 160,
  shadow = false,
  className = "",
  title,
}: {
  emo?: QEmo;
  size?: number;
  shadow?: boolean;
  className?: string;
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  const stroke = { fill: "none", stroke: C.ink, strokeWidth: 6, strokeLinecap: "round" as const };

  let face;
  if (emo === "happy") {
    face = (
      <>
        <ArcEye cx={LX} />
        <ArcEye cx={RX} />
        <path d="M 100 149 Q 120 180 140 149 Z" fill={C.ink} />
        <path d="M 110 164 Q 120 172 130 164" fill="#FF8FA8" />
      </>
    );
  } else if (emo === "think") {
    face = (
      <>
        <Eye cx={LX} dx={-5} dy={-7} h={23} />
        <Eye cx={RX} dx={-5} dy={-7} h={23} />
        <ellipse cx={122} cy={158} rx={6} ry={5} fill={C.ink} />
      </>
    );
  } else if (emo === "listen") {
    face = (
      <>
        <Eye cx={LX} dx={5} dy={1} />
        <Eye cx={RX} dx={5} dy={1} />
        <path d="M 110 156 Q 120 162 130 156" {...stroke} />
      </>
    );
  } else if (emo === "ready") {
    face = (
      <>
        <Eye cx={LX} h={28} />
        <Eye cx={RX} h={28} />
        <path d="M 104 152 Q 120 170 136 152" {...stroke} strokeWidth={6.5} />
      </>
    );
  } else {
    face = (
      <>
        <Eye cx={LX} />
        <Eye cx={RX} />
        <path d="M 106 153 Q 120 166 134 153" {...stroke} />
      </>
    );
  }

  return (
    <svg
      viewBox="0 0 240 240"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.bodyTop} />
          <stop offset="0.55" stopColor={C.body} />
          <stop offset="1" stopColor={C.bodyLow} />
        </linearGradient>
      </defs>
      {shadow && <ellipse cx={120} cy={226} rx={70} ry={8} fill={C.ink} opacity={0.1} />}
      <path
        d="M 190 168 Q 198 204 226 226 Q 188 224 150 207 Z"
        fill={C.bodyLow}
        stroke={C.bodyLow}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <circle cx={120} cy={122} r={92} fill={`url(#${id}-b)`} />
      <ellipse
        cx={88}
        cy={66}
        rx={34}
        ry={17}
        fill="#fff"
        opacity={0.13}
        transform="rotate(-24 88 66)"
      />
      <ellipse cx={70} cy={146} rx={12} ry={7.5} fill={C.cheek} opacity={0.75} />
      <ellipse cx={170} cy={146} rx={12} ry={7.5} fill={C.cheek} opacity={0.75} />
      {face}
      {emo === "think" &&
        [0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={176 + i * 15}
            cy={30 - i * 7}
            r={5 + i}
            fill={C.body}
            opacity={0.45 + i * 0.25}
          />
        ))}
    </svg>
  );
}
