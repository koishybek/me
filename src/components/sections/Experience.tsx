import { experience, recognition } from "@/data/site";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";

export function Experience() {
  return (
    <section className="container-page pb-20 md:pb-24">
      <Reveal>
        <Item variants={revealChild}>
          <h2 className="section-title">Experience</h2>
        </Item>

        <div className="mt-8">
          {experience.map((e) => (
            <Item
              key={e.role}
              variants={revealChild}
              className="hairline-b grid gap-2 py-6 md:grid-cols-[0.9fr_1.1fr] md:gap-8"
            >
              <div>
                <h3 className="text-[18px] font-semibold">{e.role}</h3>
                <p className="mt-1 text-[16px] text-ink-soft">{e.meta}</p>
              </div>
              <div className="text-[16px] text-ink-soft">
                {e.lines.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            </Item>
          ))}
        </div>

        <Item variants={revealChild}>
          <p className="mt-6 text-[15px] text-ink-soft">{recognition.join(" · ")}</p>
        </Item>
      </Reveal>
    </section>
  );
}
