import { Link } from "@tanstack/react-router";
import { headSrc } from "@/data/heads";
import { site } from "@/data/site";
import { useT } from "@/lib/useT";

/** Footer for the inner pages: a small head, the ways to reach me, the fine print. */
export function SiteFooter() {
  const { t } = useT();
  return (
    <footer className="wrap mt-24 pb-10">
      <div className="flex flex-col gap-10 border-t border-line pt-14 md:flex-row md:items-end md:justify-between">
        <div className="flex items-center gap-5">
          <img
            src={headSrc("neutral", "sm")}
            alt=""
            className="-my-4 h-[96px] w-[94px] object-contain"
          />
          <p className="max-w-[360px] text-[22px] leading-[1.2] tracking-[-0.015em]">
            {t.contacts.title}
          </p>
        </div>
        <div className="flex flex-col gap-1.5 text-[15px] md:items-end">
          <a className="link-line self-start md:self-auto" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a
            className="link-line self-start md:self-auto"
            href={site.telegram}
            target="_blank"
            rel="noreferrer"
          >
            Telegram {site.telegramHandle}
          </a>
          <a
            className="link-line self-start md:self-auto"
            href={site.github}
            target="_blank"
            rel="noreferrer"
          >
            github.com/koishybek
          </a>
          <a
            className="link-line self-start md:self-auto"
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <p className="mt-14 text-[12px] text-ink-2">
        © 2026 {site.name} · {t.contacts.city} ·{" "}
        <Link to="/guestbook" className="link-line text-ink">
          {t.nav.guestbook}
        </Link>{" "}
        ·{" "}
        <Link to="/privacy" className="link-line text-ink">
          {t.nav.privacy}
        </Link>
      </p>
    </footer>
  );
}
