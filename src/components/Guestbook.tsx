import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useT } from "@/lib/useT";

export type Entry = {
  id: string;
  name: string;
  city: string | null;
  message: string;
  created_at: string;
};

export function GuestbookCard({ e }: { e: Entry }) {
  return (
    <article className="break-inside-avoid rounded-[14px] bg-chip p-5">
      <p className="text-[15px] leading-[1.55]">{e.message}</p>
      <p className="mt-4 text-[13px] font-medium">{e.name}</p>
      <p className="text-[12px] text-ink-2">
        {[e.city, new Date(e.created_at).toISOString().slice(0, 10)].filter(Boolean).join(" · ")}
      </p>
    </article>
  );
}

export function useGuestbook(limit = 12) {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const load = async () => {
    const { data, error } = await supabase
      .from("guestbook")
      .select("id,name,city,message,created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(limit);
    setFailed(Boolean(error));
    setEntries((data as Entry[]) ?? []);
    setLoaded(true);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [limit]);

  return { entries, loaded, failed, reload: load };
}

/** Name, city, message → saved to Supabase and shown on the guestbook page. */
export function GuestbookForm({ onSigned }: { onSigned: () => void }) {
  const { t } = useT();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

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
    onSigned();
  };

  const input =
    "h-11 w-full rounded-[9px] bg-chip px-3.5 text-[15px] outline-none transition-shadow placeholder:text-ink-2 focus:shadow-[inset_0_0_0_1.5px_var(--ink)]";

  return (
    <div>
      <form
        className="flex flex-col gap-2 md:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          void sign();
        }}
      >
        <input
          className={`${input} md:max-w-[220px]`}
          placeholder={t.guestbook.name}
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label={t.guestbook.name}
          maxLength={60}
          autoComplete="given-name"
        />
        <input
          className={`${input} md:max-w-[170px]`}
          placeholder={t.guestbook.city}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          aria-label={t.guestbook.city}
          maxLength={60}
        />
        <input
          className={input}
          placeholder={t.guestbook.message}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-label={t.guestbook.message}
          maxLength={240}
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
          className="chip-btn h-11 justify-center !bg-ink px-5 !text-white hover:opacity-85"
          disabled={busy}
        >
          {t.guestbook.sign}
        </button>
      </form>

      {status && (
        <p className="mt-2 text-[14px]" role="status">
          {status}
        </p>
      )}
    </div>
  );
}
