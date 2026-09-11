import { site } from "@/data/site";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-paper-deep">
      <Reveal className="container-page py-20 md:py-24">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Item variants={revealChild}>
              <h2 className="section-title">Let&apos;s talk</h2>
            </Item>
            <Item variants={revealChild}>
              <p className="mt-2 text-[17px] text-ink-soft">
                Open to full-time AI / LLM engineering roles.
              </p>
            </Item>
            <Item variants={revealChild}>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[16px]">
                <a className="link-underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <span className="text-ink-soft">·</span>
                <a className="link-underline" href={site.github} target="_blank" rel="noreferrer">
                  github.com/koishybek
                </a>
                <span className="text-ink-soft">·</span>
                <a className="link-underline" href={site.telegram} target="_blank" rel="noreferrer">
                  Telegram @mrolzz
                </a>
              </div>
            </Item>
          </div>
          <Item variants={revealChild}>
            <a href={site.cvPath} className="btn-filled" target="_blank" rel="noreferrer">
              Download CV
            </a>
          </Item>
        </div>

        <p className="mt-16 text-[14px] text-ink-soft">
          © 2026 {site.name} · {site.city}
        </p>
      </Reveal>
    </footer>
  );
}
