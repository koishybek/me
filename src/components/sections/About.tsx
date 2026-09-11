import { useState } from "react";
import { site } from "@/data/site";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";

const paragraphs = [
  "I'm a third-year Computer Science student at KBTU, where I'm building a strong foundation in CS and solving real problems alongside it.",
  "I spent two years in the US — first on a FLEX exchange program, then on Work & Travel. It taught me to be independent, open-minded and comfortable in new environments.",
  "I speak Kazakh, Russian and English. I enjoy building things people actually use — whether it's an AI tool, a web app or something that makes everyday work a bit easier.",
];

export function About() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section id="about" className="container-page pb-20 md:pb-24">
      <Reveal>
        <div className="grid gap-8 md:grid-cols-[0.35fr_0.65fr] md:gap-12">
          <div>
            <Item variants={revealChild}>
              <h2 className="section-title">About</h2>
            </Item>
            <Item variants={revealChild}>
              <div className="mt-6 aspect-[4/3] overflow-hidden rounded-[12px] bg-paper-deep">
                {photoOk ? (
                  <img
                    src="/about.jpg"
                    alt="Olzhas outdoors in the mountains"
                    loading="lazy"
                    className="h-full w-full object-cover"
                    onError={() => setPhotoOk(false)}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[14px] text-ink-soft">
                    about.jpg
                  </div>
                )}
              </div>
            </Item>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {paragraphs.map((p) => (
              <Item key={p} variants={revealChild}>
                <p className="text-[17px]">{p}</p>
              </Item>
            ))}
            <Item variants={revealChild} className="md:col-span-2">
              <p className="text-[15px] text-ink-soft">
                Currently listening:{" "}
                <a
                  className="link-underline"
                  href={site.playlistUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  my playlist →
                </a>
              </p>
            </Item>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
