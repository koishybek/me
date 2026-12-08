import { useId, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";

import { Q_WAITLIST_URL, type QCopy, type QRole } from "@/data/q";
import type { Locale } from "@/lib/locale";

type State = "idle" | "sending" | "done" | "already" | "badEmail" | "failed";

/** Email + what Q is for → Convex waitlist. The honeypot field catches simple bots. */
export function QWaitlist({
  copy,
  locale,
  source,
}: {
  copy: QCopy["form"];
  locale: Locale;
  source: string;
}) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<QRole>("interview");
  const [state, setState] = useState<State>("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website");
    setState("sending");
    try {
      const r = await fetch(Q_WAITLIST_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          role,
          locale,
          source,
          website: typeof website === "string" ? website : "",
        }),
      });
      const data: unknown = await r.json().catch(() => null);
      const res = (typeof data === "object" && data !== null ? data : {}) as {
        ok?: unknown;
        already?: unknown;
        error?: unknown;
      };
      if (res.ok === true) setState(res.already === true ? "already" : "done");
      else setState(res.error === "email" ? "badEmail" : "failed");
    } catch {
      setState("failed");
    }
  }

  const done = state === "done" || state === "already";
  const message =
    state === "done"
      ? copy.done
      : state === "already"
        ? copy.already
        : state === "badEmail"
          ? copy.badEmail
          : state === "failed"
            ? copy.failed
            : "";

  return (
    <form onSubmit={submit} className="w-full max-w-[520px]" noValidate={false}>
      <fieldset className="flex min-w-0 flex-wrap gap-1.5" disabled={done}>
        <legend className="mb-2 text-[14px] text-ink-2">{copy.role}</legend>
        {(Object.keys(copy.roles) as QRole[]).map((r) => (
          <label
            key={r}
            className={`cursor-pointer rounded-[8px] px-3 py-1.5 text-[14px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#2A62F0] ${
              role === r ? "bg-[#E6EEFF] text-[#1B47C4]" : "bg-chip text-ink hover:bg-chip-hover"
            }`}
          >
            <input
              type="radio"
              name={`${id}-role`}
              value={r}
              checked={role === r}
              onChange={() => setRole(r)}
              className="sr-only"
            />
            {copy.roles[r]}
          </label>
        ))}
      </fieldset>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${id}-email`} className="sr-only">
          {copy.email}
        </label>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          required
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          disabled={done}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === "badEmail" || state === "failed") setState("idle");
          }}
          placeholder={copy.emailPlaceholder}
          className="h-12 min-w-0 flex-1 rounded-[10px] border border-line bg-white px-4 text-[16px] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-[#2A62F0]"
        />
        {/* Honeypot: hidden from people and screen readers, bots tend to fill it. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px opacity-0"
        />
        <button
          type="submit"
          disabled={state === "sending" || done}
          className="h-12 shrink-0 rounded-[10px] bg-[#2A62F0] px-5 text-[15px] font-medium text-white transition-[background-color,transform] hover:bg-[#1B47C4] active:scale-[0.98] disabled:cursor-default disabled:opacity-60"
        >
          {state === "sending" ? copy.sending : copy.submit}
        </button>
      </div>

      <p
        role="status"
        className={`mt-3 min-h-[20px] text-[14px] ${done ? "text-[#1B47C4]" : "text-[#c42b2b]"}`}
      >
        {message}
      </p>
      <p className="mt-1 text-[13px] text-ink-2">
        {copy.note}{" "}
        <Link to="/privacy" className="link-line">
          {copy.privacy}
        </Link>
      </p>
    </form>
  );
}
