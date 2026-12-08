/** Q's mark: a blue cube with pill eyes. `eyes` mirrors the extension's states. */
export function QMark({
  size = 28,
  eyes = "idle",
  className = "",
}: {
  size?: number;
  eyes?: "idle" | "think" | "ready";
  className?: string;
}) {
  const scale = eyes === "think" ? 0.35 : eyes === "ready" ? 1.2 : 1;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <rect x="6" y="6" width="88" height="88" rx="22" fill="#2A62F0" />
      {[27, 60].map((x) => (
        <rect
          key={x}
          x={x}
          y="32"
          width="13"
          height="30"
          rx="6.5"
          fill="#fff"
          style={{
            transform: `scaleY(${scale})`,
            transformBox: "fill-box",
            transformOrigin: "center",
            transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      ))}
    </svg>
  );
}
