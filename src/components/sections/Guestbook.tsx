import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { supabase } from "@/integrations/supabase/client";
import { site } from "@/data/site";
import { Reveal, Item, revealChild } from "@/components/motion-primitives";
import { useT } from "@/lib/useT";

export type Entry = {
  id: string;
  name: string;
  city: string | null;
  message: string;
  created_at: string;
};

const tilt = (id: string) => {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 1000;
  return (h / 1000) * 3 - 1.5;
};

export function GuestbookCard({ e }: { e: Entry }) {
  return (
    <motion.article
      variants={revealChild}
      style={{ rotate: tilt(e.id) }}
      className="w-[220px] shrink-0 rounded-[var(--radius-card)] bg-paper-deep p-4"
    >
      <p className="font-semibold">{e.name}</p>
      <p className="mt-0.5 text-[13px] text-ink-soft">
        {[e.city, new Date(e.created_at).toISOString().slice(0, 10)].filter(Boolean).join(" · ")}
      </p>
      <p className="mt-3 text-[15px]">{e.message}</p>
    </motion.article>
  );
}

export function useGuestbook(limit = 12) {
  const [entries, setEntries] = useState<Entry[]>([]);

  const load = async () => {
    const { data } = await supabase
      .from("guestbook")
      .select("id,name,city,message,created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(limit);
    setEntries((data as Entry[]) ?? []);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { entries, reload: load };
}

export function Guestbook() {
  const { t, locale } = useT();
  const { entries, reload } = useGuestbook(12);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // Kept so the note is still reachable if the browser blocked the popup.
  const [waLink, setWaLink] = useState<string | null>(null);

  const sign = async () => {
    if (busy) return;
    if (website.trim()) {
      setName("");
      setMessage("");
      return;
    }
    const cleanName = name
      .replace(/<[^>]*>/g, "")
      .trim()
      .slice(0, 60);
    const cleanMessage = message
      .replace(/<[^>]*>/g, "")
      .trim()
      .slice(0, 240);
    if (!cleanName || !cleanMessage) {
      setStatus(t.guestbook.needFields);
      return;
    }
    const last = Number(localStorage.getItem("gb:last") ?? 0);
    if (Date.now() - last < 60_000) {
      setStatus(t.guestbook.tooSoon);
      return;
    }
    const cleanCity = city
      .replace(/<[^>]*>/g, "")
      .trim()
      .slice(0, 60);

    // Open WhatsApp before awaiting anything: a window.open() called after an
    // await has left the click's gesture window, and browsers block it.
    const heading = locale === "ru" ? "Гостевая книга · koishybek.me" : "Guestbook · koishybek.me";
    const nameLabel = locale === "ru" ? "Имя" : "Name";
    const cityLabel = locale === "ru" ? "Город" : "City";
    const note = [
      heading,
      `${nameLabel}: ${cleanName}`,
      cleanCity ? `${cityLabel}: ${cleanCity}` : null,
      "",
      cleanMessage,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const waUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(note)}`;
    setWaLink(waUrl);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    setBusy(true);
    const { error } = await supabase.from("guestbook").insert({
      name: cleanName,
      city: cleanCity || null,
      message: cleanMessage,
    });
    setBusy(false);
    if (error) {
      setStatus(t.guestbook.failed);
      return;
    }
    localStorage.setItem("gb:last", String(Date.now()));
    setName("");
    setCity("");
    setMessage("");
    setStatus(t.guestbook.thanks);
    void reload();
  };

  const inputClass =
    "w-full rounded-[var(--radius-input)] border border-hairline bg-paper-deep px-3 py-2.5 text-[16px] outline-none placeholder:text-ink-soft focus:border-ink";

  return (
    <section id="guestbook" className="container-page pb-20 md:pb-24">
      <Reveal>
        <Item variants={revealChild}>
          <h2 className="section-title">{t.guestbook.title}</h2>
        </Item>
        <Item variants={revealChild}>
          <p className="mt-2 text-[17px] text-ink-soft">{t.guestbook.invite}</p>
        </Item>

        <Item variants={revealChild}>
          <form
            className="mt-6 flex flex-col gap-3 md:flex-row md:items-center"
            onSubmit={(e) => {
              e.preventDefault();
              void sign();
            }}
          >
            <input
              className={`${inputClass} md:max-w-[240px]`}
              placeholder={t.guestbook.name}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label={t.guestbook.name}
            />
            <input
              className={`${inputClass} md:max-w-[180px]`}
              placeholder={t.guestbook.city}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-label={t.guestbook.city}
            />
            <input
              className={inputClass}
              placeholder={t.guestbook.message}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-label={t.guestbook.message}
            />
            <input
              tabIndex={-1}
              autoComplete="off"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="hidden"
              aria-hidden
            />
            <button
              type="submit"
              className="link-underline shrink-0 text-accent-ink"
              disabled={busy}
            >
              {t.guestbook.sign}
            </button>
          </form>
        </Item>

        <p className="mt-3 text-[14px] text-ink-soft">{t.guestbook.waHint}</p>

        {status && (
          <p className="mt-2 text-[15px] text-ink-soft" role="status">
            {status}{" "}
            {waLink && (
              <a className="link-underline" href={waLink} target="_blank" rel="noreferrer">
                {t.guestbook.waFallback}
              </a>
            )}
          </p>
        )}

        <div className="mt-8 flex gap-4 overflow-x-auto pb-4">
          {entries.map((e) => (
            <GuestbookCard key={e.id} e={e} />
          ))}
        </div>

        {entries.length > 0 && (
          <Item variants={revealChild}>
            <Link to="/guestbook" className="link-underline text-accent-ink">
              {t.guestbook.seeAll}
            </Link>
          </Item>
        )}
      </Reveal>
    </section>
  );
}
