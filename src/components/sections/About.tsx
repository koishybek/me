import { useState } from "react";
import { site, aboutParagraphs } from "@/data/site";
import { useT } from "@/lib/useT";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";

export function About() {
  const { t, locale } = useT();
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section id="about" className="container-page pb-20 md:pb-24">
      <Reveal>
        <div className="grid gap-8 md:grid-cols-[0.35fr_0.65fr] md:gap-12">
          <div>
            <Item variants={revealChild}>
              <h2 className="section-title">{t.about.title}</h2>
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
            {aboutParagraphs[locale].map((p) => (
              <Item key={p} variants={revealChild}>
                <p className="text-[17px]">{p}</p>
              </Item>
            ))}
            <Item variants={revealChild} className="md:col-span-2">
              <p className="text-[15px] text-ink-soft">
                {t.about.listening}{" "}
                <a
                  className="link-underline"
                  href={site.playlistUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.about.playlist}
                </a>
              </p>
            </Item>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
