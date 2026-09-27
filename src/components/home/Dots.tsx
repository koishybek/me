/** The vertical dots on the right edge: one per stop on the home page. */
export function Dots({
  labels,
  current,
  onGo,
  label,
}: {
  labels: string[];
  current: number;
  onGo: (stop: number) => void;
  label: string;
}) {
  return (
    <nav aria-label={label} className="dots max-lg:!hidden">
      {labels.map((l, i) => (
        <button
          key={`${i}-${l}`}
          type="button"
          className="dot"
          title={l}
          aria-label={l}
          aria-current={i === current ? "true" : undefined}
          onClick={() => onGo(i)}
        />
      ))}
    </nav>
  );
}
