import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE } from "@/components/motion-primitives";
import { useT } from "@/lib/useT";

const KEY = "cookie-notice";

/**
 * A one-line notice about the only cookie the site sets (the language). There is
 * nothing to consent to — no analytics, no ads — so it informs and closes, and the
 * closing is remembered in local storage. Rendered only after mount, so the server
 * HTML and the first client render agree.
 */
export function CookieNotice() {
  const { t } = useT();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const id = window.setTimeout(() => setOpen(true), 1200);
        return () => window.clearTimeout(id);
      }
    } catch {
      // Storage blocked (private mode, strict settings): just don't show the notice.
    }
    return undefined;
  }, []);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {
      // Nothing to remember it in; it will show again next visit.
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="region"
          aria-label={t.cookie.more}
          className="fixed inset-x-3 bottom-3 z-[55] flex items-center gap-3 rounded-[14px] bg-white px-4 py-3 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.28)] ring-1 ring-line md:inset-x-auto md:bottom-5 md:left-5 md:max-w-[440px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <p className="text-[13px] leading-[1.45] text-ink-2">
            {t.cookie.text}{" "}
            <Link to="/privacy" className="link-line text-ink" onClick={close}>
              {t.cookie.more}
            </Link>
          </p>
          <button
            type="button"
            onClick={close}
            className="h-8 shrink-0 rounded-full bg-ink px-3.5 text-[13px] font-medium text-white transition-opacity hover:opacity-85 active:scale-[0.97]"
          >
            {t.cookie.ok}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
