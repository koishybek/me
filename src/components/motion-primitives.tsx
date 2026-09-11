import { motion, type Variants } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

export function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFine(mq.matches);
    const on = () => setFine(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return fine;
}

export const revealParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

export const revealChild: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}) {
  const Comp = as === "section" ? motion.section : motion.div;
  const reduced = usePrefersReducedMotion();
  return (
    <Comp
      // data-reveal is the hook for the reduced-motion safety net in styles.css:
      // these subtrees start at opacity 0, so if the observer never runs they
      // must be forced visible rather than left blank.
      data-reveal=""
      className={className}
      variants={revealParent}
      initial={reduced ? "show" : "hidden"}
      whileInView="show"
      // A large negative-free margin means a section that is already on screen
      // at load counts as in view immediately, instead of waiting for a scroll.
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Comp>
  );
}

export const Item = motion.div;
