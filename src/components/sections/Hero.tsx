import { motion } from "motion/react";
import { useState } from "react";
import { EASE, usePrefersReducedMotion } from "@/components/motion-primitives";

const line = (delay: number, reduced: boolean) => ({
  initial: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: reduced ? { duration: 0 } : { duration: 0.55, ease: EASE, delay },
});

function PencilCircle({ reduced }: { reduced: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 220 90"
      className="pointer-events-none absolute -inset-x-5 -inset-y-3 h-[calc(100%+24px)] w-[calc(100%+40px)] -rotate-[4deg]"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M112 6 C55 3 12 20 8 45 C4 70 55 85 116 84 C176 83 214 66 212 43 C210 21 168 7 104 8"
        fill="none"
        stroke="var(--pencil)"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: reduced ? 1 : 0 }}
        animate={{ pathLength: 1 }}
        transition={reduced ? { duration: 0 } : { duration: 0.9, ease: EASE, delay: 1.1 }}
      />
    </svg>
  );
}

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const [portraitOk, setPortraitOk] = useState(true);

  return (
    <section className="container-page grid min-h-[82vh] items-center gap-12 py-16 md:grid-cols-[1.15fr_0.85fr] md:gap-16 md:py-0">
      <div className="order-1">
        <motion.p {...line(0, reduced)} className="text-[16px] text-ink-soft">
          AI / LLM Engineer · Almaty
        </motion.p>

        <h1 className="mt-4 text-[40px] font-semibold leading-[1.08] tracking-[-0.02em] md:text-[64px]">
          <motion.span {...line(0.08, reduced)} className="block">
            I build AI systems
          </motion.span>
          <motion.span {...line(0.16, reduced)} className="block">
            that actually{" "}
            <span className="relative inline-block px-2">
              <span className="font-serif italic text-accent">ship.</span>
              <PencilCircle reduced={reduced} />
            </span>
          </motion.span>
        </h1>

        <motion.p {...line(0.24, reduced)} className="mt-6 max-w-[540px] text-[18px] text-ink-soft">
          Two years of production experience — RAG pipelines, LLM integration, IoT anomaly
          detection and the apps people use on top of them. Currently a third-year CS student at
          KBTU, open to full-time roles.
        </motion.p>

        <motion.div {...line(0.32, reduced)} className="mt-8 flex flex-wrap items-center gap-6">
          <a href="#work" className="btn-filled">
            See my work
          </a>
          <a href="#contact" className="link-underline text-accent">
            Get in touch →
          </a>
        </motion.div>
      </div>

      <motion.div {...line(0.4, reduced)} className="order-2">
        <div
          className="relative aspect-square overflow-hidden rounded-[var(--radius-photo)] bg-paper-deep md:aspect-[5/6]"
          style={{ boxShadow: "inset 0 0 0 1px var(--hairline)" }}
        >
          {portraitOk ? (
            <img
              src="/portrait.jpg"
              alt="Olzhas Koishybek"
              className="h-full w-full object-cover"
              onError={() => setPortraitOk(false)}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[14px] text-ink-soft">
              portrait.jpg
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
