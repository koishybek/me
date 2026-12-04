import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CloseIcon, TelegramIcon } from "@/components/icons";
import { EASE } from "@/components/motion-primitives";
import { headSrc } from "@/data/heads";
import { site } from "@/data/site";
import { useT } from "@/lib/useT";

/** Kazakh numbers only: the ten digits after +7. */
const digitsOf = (raw: string) => {
  // The "+7" the field shows is a prefix, not the first digit.
  const s = raw.trim().startsWith("+7") ? raw.trim().slice(2) : raw;
  let d = s.replace(/\D/g, "");
  if (d.length === 11 && /^[78]/.test(d)) d = d.slice(1);
  return d.slice(0, 10);
};

const formatPhone = (d: string) => {
  const parts = [d.slice(0, 3), d.slice(3, 6), d.slice(6, 8), d.slice(8, 10)].filter(Boolean);
  return parts.length ? `+7 ${parts.join(" ")}` : "";
};

/**
 * "Discuss a project": company, what they need, a phone number. Sending opens
 * Telegram with the request already written to me — nothing is stored here.
 */
export function DiscussSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useT();
  const d = t.discuss;
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [types, setTypes] = useState<string[]>([]);
  const [sent, setSent] = useState<string | null>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const phoneDigits = digitsOf(phone);
  const ready = company.trim().length > 1 && phoneDigits.length === 10;

  useEffect(() => {
    if (!open) return;
    setSent(null);
    returnTo.current = document.activeElement as HTMLElement | null;
    // Phones raise the keyboard on focus; wait for the sheet to land first.
    const id = window.setTimeout(() => firstRef.current?.focus({ preventScroll: true }), 350);
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), input",
      );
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
      window.clearTimeout(id);
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      returnTo.current?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const toggle = (type: string) =>
    setTypes((cur) => (cur.includes(type) ? cur.filter((x) => x !== type) : [...cur, type]));

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!ready) return;
    const text = [
      d.messageHeading,
      `${d.company}: ${company.trim().slice(0, 120)}`,
      types.length ? `${d.need}: ${types.join(", ")}` : null,
      `${d.phone}: ${formatPhone(phoneDigits)}`,
    ]
      .filter((line) => line !== null)
      .join("\n");
    const url = `${site.telegram}?text=${encodeURIComponent(text)}`;
    // Called straight from the submit, so the browser counts it as a user gesture.
    // No "noopener" in the features: with it window.open always returns null and
    // the fallback below would send this page to Telegram as well.
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url;
    setSent(url);
  };

  const field =
    "h-12 w-full rounded-[10px] bg-chip px-4 text-[16px] outline-none transition-shadow placeholder:text-ink-2 focus:shadow-[inset_0_0_0_1.5px_var(--ink)]";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="discuss"
          className="fixed inset-0 z-[70]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            aria-label={d.close}
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="discuss-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[92svh] flex-col overflow-y-auto rounded-t-[22px] bg-white px-5 pt-5 pb-[max(20px,env(safe-area-inset-bottom))] shadow-[0_-20px_60px_-20px_rgba(0,0,0,0.25)] md:inset-y-3 md:right-3 md:left-auto md:max-h-none md:w-[min(480px,calc(100vw-24px))] md:rounded-[18px] md:px-8 md:pt-8"
            initial={{ y: "10%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "8%", opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <span aria-hidden className="mx-auto mb-4 h-1 w-10 rounded-full bg-line md:hidden" />
            <div className="flex items-start justify-between gap-4">
              <img
                src={headSrc("neutral", "sm")}
                alt=""
                className="-my-2 -ml-2 h-[76px] w-[74px] object-contain"
              />
              <button type="button" onClick={onClose} aria-label={d.close} className="icon-btn">
                <CloseIcon />
              </button>
            </div>
            <h2
              id="discuss-title"
              className="mt-3 text-[28px] leading-[1.1] tracking-[-0.02em] md:text-[32px]"
            >
              {d.title}
            </h2>
            <p className="mt-2 text-[15px] leading-[1.5] text-ink-2">{d.lede}</p>

            <form onSubmit={send} className="mt-7 flex flex-col gap-5">
              <label className="flex flex-col gap-2">
                <span className="text-[13px] font-medium">{d.company}</span>
                <input
                  ref={firstRef}
                  className={field}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={d.companyPh}
                  autoComplete="organization"
                  enterKeyHint="next"
                  maxLength={120}
                />
              </label>

              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-[13px] font-medium">{d.need}</legend>
                <div className="flex flex-wrap gap-2">
                  {d.types.map((type) => {
                    const on = types.includes(type);
                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(type)}
                        className={`h-9 rounded-full border px-3.5 text-[14px] font-medium transition-colors ${
                          on
                            ? "border-ink bg-ink text-white"
                            : "border-line bg-white text-ink hover:border-ink"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label className="flex flex-col gap-2">
                <span className="text-[13px] font-medium">{d.phone}</span>
                <input
                  className={field}
                  value={formatPhone(phoneDigits) || phone}
                  onChange={(e) => setPhone(e.target.value)}
                  onFocus={() => !phone && setPhone("+7 ")}
                  placeholder="+7 700 000 00 00"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  enterKeyHint="send"
                />
              </label>

              <button
                type="submit"
                disabled={!ready}
                aria-describedby="discuss-status"
                className="mt-1 inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[12px] bg-ink text-[16px] font-medium text-white transition-opacity disabled:opacity-30"
              >
                <TelegramIcon size={19} />
                {d.send}
              </button>
              <p
                id="discuss-status"
                className="text-center text-[13px] text-ink-2"
                aria-live="polite"
              >
                {sent ? (
                  <>
                    {d.sent}{" "}
                    <a href={sent} target="_blank" rel="noreferrer" className="text-ink underline">
                      {d.reopen}
                    </a>
                  </>
                ) : ready ? (
                  d.hint
                ) : (
                  d.needed
                )}
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
