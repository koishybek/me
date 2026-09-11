import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "Guestbook", href: "/#guestbook" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 bg-paper transition-[border-color] duration-200"
      style={{ borderBottom: `1px solid ${scrolled ? "var(--hairline)" : "transparent"}` }}
    >
      <div className="container-page flex h-[72px] items-center justify-between">
        <Link to="/" className="text-[18px] font-semibold tracking-[-0.01em]">
          {site.name}
        </Link>

        <nav className="hidden items-center gap-4 md:flex">
          {links.map((l, i) => (
            <span key={l.label} className="flex items-center gap-4">
              <a href={l.href} className="text-[16px] text-ink transition-colors hover:text-accent">
                {l.label}
              </a>
              {i < links.length - 1 && <span className="text-ink-soft">·</span>}
            </span>
          ))}
          <a href={site.cvPath} className="btn-filled ml-4" target="_blank" rel="noreferrer">
            Download CV
          </a>
        </nav>

        <button
          type="button"
          className="text-[16px] underline underline-offset-[3px] md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 top-[72px] z-40 bg-paper px-5 pt-10 md:hidden">
          <div className="flex flex-col gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[28px] font-medium"
              >
                {l.label}
              </a>
            ))}
            <a href={site.cvPath} className="btn-filled mt-4 self-start" target="_blank" rel="noreferrer">
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
