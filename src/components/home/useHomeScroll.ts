import { useCallback, useEffect, useRef, useState } from "react";
import type { Section } from "@/components/SiteHeader";

type Where = { step: number; section: Section; stop: number };

/**
 * One scroll listener for the whole home page.
 *
 * `step` is the stage frame in focus (0 = about, then one per chapter), `stop`
 * is the same thing counted across the page — every step, then work, then
 * contacts — which is what the side dots show. A step switches a third of the
 * way before its own scroll position, so the change lands while you scroll
 * into it rather than after.
 */
export function useHomeScroll(steps: number) {
  const stageRef = useRef<HTMLElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const contactsRef = useRef<HTMLElement>(null);
  const [where, setWhere] = useState<Where>({ step: 0, section: "about", stop: 0 });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const stage = stageRef.current;
      const probe = probeRef.current;
      if (!stage || !probe) return;
      const vh = window.innerHeight;
      const stepH = probe.offsetHeight || vh;
      const progress = -stage.getBoundingClientRect().top / stepH;
      const step = Math.min(steps - 1, Math.max(0, Math.floor(progress + 0.35)));
      const workTop = workRef.current?.getBoundingClientRect().top ?? Infinity;
      const contactsTop = contactsRef.current?.getBoundingClientRect().top ?? Infinity;

      let next: Where;
      if (contactsTop < vh * 0.55) next = { step, section: "contacts", stop: steps + 1 };
      else if (workTop < vh * 0.55) next = { step, section: "work", stop: steps };
      else next = { step, section: step === 0 ? "about" : "experience", stop: step };

      setWhere((prev) =>
        prev.step === next.step && prev.section === next.section && prev.stop === next.stop
          ? prev
          : next,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [steps]);

  /** Scroll to a stop: a stage step, then work, then contacts. */
  const goTo = useCallback(
    (stop: number) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let top: number | undefined;
      if (stop < steps) {
        const stage = stageRef.current;
        const stepH = probeRef.current?.offsetHeight ?? window.innerHeight;
        if (stage) top = window.scrollY + stage.getBoundingClientRect().top + stop * stepH;
      } else {
        const el = stop === steps ? workRef.current : contactsRef.current;
        if (el) top = window.scrollY + el.getBoundingClientRect().top;
      }
      if (top !== undefined) window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    },
    [steps],
  );

  const goToSection = useCallback(
    (section: Section) =>
      goTo(
        section === "about"
          ? 0
          : section === "experience"
            ? 1
            : section === "work"
              ? steps
              : steps + 1,
      ),
    [goTo, steps],
  );

  return { stageRef, probeRef, workRef, contactsRef, ...where, goTo, goToSection };
}
