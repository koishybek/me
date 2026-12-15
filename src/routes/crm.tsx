import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  CRM_CONVEX_URL,
  CRM_KEY_STORAGE,
  CRM_KINDS,
  CRM_STATUSES,
  type CrmData,
  type CrmProject,
  type CrmStatus,
} from "@/data/crm";

// Private owner tool, see src/data/crm.ts. Rendered on the client only: the key never reaches the server.

export const Route = createFileRoute("/crm")({
  head: () => ({
    meta: [{ title: "CRM" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: CrmPage,
});

type Call = (
  kind: "query" | "mutation",
  path: string,
  args?: Record<string, unknown>,
) => Promise<unknown>;

function makeCall(key: string): Call {
  return (kind, path, args = {}) => rawCall(kind, path, { k: key, ...args });
}

async function rawCall(
  kind: "query" | "mutation",
  path: string,
  args: Record<string, unknown>,
): Promise<unknown> {
  {
    const r = await fetch(`${CRM_CONVEX_URL}/api/${kind}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, args, format: "json" }),
    });
    const body: unknown = await r.json().catch(() => null);
    const res = (body ?? {}) as { status?: string; value?: unknown; errorMessage?: string };
    if (!r.ok || res.status !== "success") {
      const msg = res.errorMessage ?? `HTTP ${r.status}`;
      throw new Error(/forbidden/.test(msg) ? "forbidden" : msg);
    }
    return res.value;
  }
}

const tg = (n: number) => `${(Math.round(n) || 0).toLocaleString("ru-RU")} ₸`;
const almatyDay = (ms: number) => new Date(ms + 5 * 3600_000).toISOString().slice(0, 10);
const human = (iso: string) => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(2, 4)}`;
const MONTHS = [
  "январь",
  "февраль",
  "март",
  "апрель",
  "май",
  "июнь",
  "июль",
  "август",
  "сентябрь",
  "октябрь",
  "ноябрь",
  "декабрь",
];

function CrmPage() {
  const [key, setKey] = useState<string | null | undefined>(undefined); // undefined = not read yet
  const [data, setData] = useState<CrmData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [showLost, setShowLost] = useState(false);
  const [doneAll, setDoneAll] = useState(false);
  const [open, setOpen] = useState<{ project: CrmProject | null; status?: CrmStatus } | null>(null);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    const m = /[#&]k=([^&]+)/.exec(window.location.hash);
    if (m) {
      localStorage.setItem(CRM_KEY_STORAGE, decodeURIComponent(m[1] ?? ""));
      history.replaceState(null, "", window.location.pathname);
    }
    setKey(localStorage.getItem(CRM_KEY_STORAGE));
  }, []);

  const call = useMemo(() => (key ? makeCall(key) : null), [key]);

  const say = useCallback((t: string) => {
    setToast(t);
    window.setTimeout(() => setToast((cur) => (cur === t ? null : cur)), 3500);
  }, []);

  const load = useCallback(async () => {
    if (!call) return;
    try {
      setData((await call("query", "crm:all")) as CrmData);
      setError(null);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg === "forbidden") {
        localStorage.removeItem(CRM_KEY_STORAGE);
        setKey(null);
        setError("Сессия закончилась, войди заново.");
      } else setError(msg);
    }
  }, [call]);

  useEffect(() => {
    void load();
    const t = window.setInterval(() => {
      if (document.visibilityState === "visible" && !document.querySelector("dialog[open]"))
        void load();
    }, 15000);
    return () => window.clearInterval(t);
  }, [load]);

  if (key === undefined) return <Shell>Загружаю…</Shell>;
  if (!key || !call)
    return (
      <Shell>
        <h1 className="text-[28px] tracking-[-0.02em]">CRM</h1>
        <form
          className="mx-auto mt-5 flex max-w-[320px] gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const password = String(new FormData(form).get("password") ?? "").trim();
            if (!password) return;
            setError(null);
            try {
              const r = (await rawCall("mutation", "crm:login", { password })) as {
                ok: boolean;
                token?: string;
                lockedFor?: number;
              };
              if (r.ok && r.token) {
                localStorage.setItem(CRM_KEY_STORAGE, r.token);
                setKey(r.token);
              } else {
                form.reset();
                setError(
                  r.lockedFor
                    ? `Слишком много попыток. Попробуй через ${r.lockedFor} мин.`
                    : "Неверный пароль.",
                );
              }
            } catch (err) {
              setError(`Не удалось войти: ${err instanceof Error ? err.message : err}`);
            }
          }}
        >
          <input
            name="password"
            type="password"
            inputMode="numeric"
            autoComplete="current-password"
            aria-label="Пароль"
            placeholder="Пароль"
            autoFocus
            className="min-w-0 flex-1 rounded-[10px] border border-line bg-bg px-3 py-2 text-[16px]"
          />
          <button type="submit" className="rounded-[10px] bg-ink px-4 py-2 text-bg">
            Войти
          </button>
        </form>
        {error && <p className="mt-3 text-[14px] text-[#b91c1c]">{error}</p>}
      </Shell>
    );
  if (!data) return <Shell>{error ? `CRM не загрузилась: ${error}` : "Загружаю CRM…"}</Shell>;

  const needle = q.trim().toLowerCase();
  const list = data.projects.filter(
    (p) => !needle || `${p.name} ${p.client} ${p.kind ?? ""}`.toLowerCase().includes(needle),
  );
  const t = data.totals;

  const setStatus = async (slug: string, status: CrmStatus) => {
    const p = data.projects.find((x) => x.slug === slug);
    if (!p || p.status === status) return;
    setData({
      ...data,
      projects: data.projects.map((x) => (x.slug === slug ? { ...x, status } : x)),
    });
    try {
      await call("mutation", "crm:upsertMine", { slug, status });
    } catch (e) {
      say(`Не сохранилось: ${e instanceof Error ? e.message : e}`);
    }
    void load();
  };

  return (
    <Shell wide>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-[28px] tracking-[-0.02em]">CRM</h1>
        <p className="text-[14px] text-ink-2">
          {data.projects.filter((p) => p.status === "progress").length} в процессе ·{" "}
          {data.projects.length} всего ·{" "}
          <button
            type="button"
            className="link-line"
            onClick={() => {
              void call("mutation", "crm:logout").catch(() => {});
              localStorage.removeItem(CRM_KEY_STORAGE);
              setData(null);
              setKey(null);
            }}
          >
            выйти
          </button>
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
        <Tile label="В работе" value={tg(t.inWork)} hint="в процессе + готово" />
        <Tile label="Ждёт оплаты" value={tg(t.waiting)} hint="договор − получено" />
        <Tile
          label="Получено за месяц"
          value={tg(t.receivedMonth)}
          hint={MONTHS[new Date(Date.now() + 5 * 3600_000).getUTCMonth()] ?? ""}
        />
        <Tile label="Получено всего" value={tg(t.receivedTotal)} hint="за всё время" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Поиск: проект, клиент"
          aria-label="Поиск"
          className="min-w-[180px] flex-1 rounded-[10px] border border-line bg-bg px-3 py-2 text-[16px]"
        />
        <button
          type="button"
          className="chip-btn"
          onClick={() => setOpen({ project: null, status: "progress" })}
        >
          + Проект
        </button>
        <button type="button" className="chip-btn" onClick={() => setShowLost(!showLost)}>
          {showLost
            ? "Скрыть отказ/паузу"
            : `Отказ/пауза (${data.projects.filter((p) => p.status === "lost").length})`}
        </button>
        <button type="button" className="chip-btn" onClick={() => setImporting(true)}>
          Импорт
        </button>
      </div>

      <div
        className={`mt-4 grid gap-3 ${showLost ? "lg:grid-cols-5" : "lg:grid-cols-4"} md:grid-cols-2`}
      >
        {CRM_STATUSES.filter((s) => s.id !== "lost" || showLost).map((s) => {
          let items = list
            .filter((p) => p.status === s.id)
            .sort((a, b) =>
              s.id === "done"
                ? (b.doneAt ?? 0) - (a.doneAt ?? 0)
                : (a.nextDate ?? "9999").localeCompare(b.nextDate ?? "9999"),
            );
          const total = items.length;
          if (s.id === "done" && !doneAll && !needle) items = items.slice(0, 12);
          return (
            <Column key={s.id} status={s.id} onDrop={setStatus}>
              <div className="mb-2 flex items-baseline justify-between gap-2 px-1">
                <b className="text-[15px]" style={{ color: s.color }}>
                  {s.label}
                </b>
                <span className="text-[12px] text-ink-2">
                  {total} ·{" "}
                  {tg(list.filter((p) => p.status === s.id).reduce((n, p) => n + p.amount, 0))}
                </span>
              </div>
              <div className="grid gap-2">
                {items.map((p) => (
                  <Card key={p.slug} p={p} color={s.color} onOpen={() => setOpen({ project: p })} />
                ))}
                {s.id === "done" && total > items.length && (
                  <button type="button" className="chip-btn" onClick={() => setDoneAll(true)}>
                    Показать все {total}
                  </button>
                )}
                {s.id === "lead" && (
                  <button
                    type="button"
                    className="chip-btn"
                    onClick={() => setOpen({ project: null, status: "lead" })}
                  >
                    + лид
                  </button>
                )}
              </div>
            </Column>
          );
        })}
      </div>

      {open && (
        <ProjectDialog
          key={open.project?.slug ?? "new"}
          project={open.project}
          status={open.status}
          data={data}
          call={call}
          say={say}
          onClose={() => setOpen(null)}
          reload={load}
        />
      )}
      {importing && (
        <ImportDialog call={call} say={say} onClose={() => setImporting(false)} reload={load} />
      )}
      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-[10px] bg-ink px-4 py-2 text-[14px] text-bg"
        >
          {toast}
        </div>
      )}
    </Shell>
  );
}

function Shell({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <main
      className={`mx-auto px-[var(--gutter)] py-8 ${wide ? "max-w-[1400px]" : "max-w-[560px] text-center"}`}
    >
      {children}
    </main>
  );
}

function Tile({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-[12px] bg-chip p-3">
      <div className="text-[12px] text-ink-2">{label}</div>
      <div className="mt-1 text-[17px] font-medium tabular-nums md:text-[20px]">{value}</div>
      <div className="text-[12px] text-ink-2">{hint}</div>
    </div>
  );
}

function Column({
  status,
  onDrop,
  children,
}: {
  status: CrmStatus;
  onDrop: (slug: string, status: CrmStatus) => void;
  children: ReactNode;
}) {
  const [over, setOver] = useState(false);
  return (
    <section
      aria-label={CRM_STATUSES.find((s) => s.id === status)?.label}
      className={`min-h-[120px] rounded-[14px] border p-2 ${over ? "border-ink" : "border-line"}`}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const slug = e.dataTransfer.getData("text/plain");
        if (slug) onDrop(slug, status);
      }}
    >
      {children}
    </section>
  );
}

function Card({ p, color, onOpen }: { p: CrmProject; color: string; onOpen: () => void }) {
  const late =
    !!p.nextDate &&
    p.nextDate < almatyDay(Date.now()) &&
    p.status !== "done" &&
    p.status !== "lost";
  const due = p.amount - p.received;
  return (
    <button
      type="button"
      draggable
      onDragStart={(e) => e.dataTransfer.setData("text/plain", p.slug)}
      onClick={onOpen}
      className="grid gap-0.5 rounded-[10px] border-l-[3px] bg-chip px-3 py-2 text-left hover:bg-chip-hover"
      style={{ borderLeftColor: color }}
    >
      <b className="text-[14px] font-medium">{p.name}</b>
      <span className="text-[12px] text-ink-2">
        {[p.client, p.kind].filter(Boolean).join(" · ") || "—"}
      </span>
      {(p.amount > 0 || p.received > 0) && (
        <span className="text-[12px] text-ink-2">
          {tg(p.received)} из {tg(p.amount)}
          {due > 0 && p.status !== "lost" ? ` · ждём ${tg(due)}` : ""}
        </span>
      )}
      {(p.nextStep || p.nextDate) && (
        <span className={`text-[12px] ${late ? "font-medium text-[#b91c1c]" : "text-ink"}`}>
          {p.nextDate ? `${human(p.nextDate)}: ` : ""}
          {p.nextStep}
          {late ? " (просрочено)" : ""}
        </span>
      )}
    </button>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
      className="m-auto w-[min(640px,calc(100vw-24px))] max-h-[calc(100svh-24px)] rounded-[16px] bg-bg p-0 text-ink backdrop:bg-black/40"
    >
      <div className="grid gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-[20px] tracking-[-0.015em]">{title}</h2>
          <button
            type="button"
            aria-label="Закрыть"
            className="chip-btn"
            onClick={() => ref.current?.close()}
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

const inputCls = "w-full rounded-[10px] border border-line bg-bg px-3 py-2 text-[16px]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1 text-[13px] text-ink-2">
      {label}
      {children}
    </label>
  );
}

function ProjectDialog({
  project,
  status: initialStatus,
  data,
  call,
  say,
  onClose,
  reload,
}: {
  project: CrmProject | null;
  status?: CrmStatus | undefined;
  data: CrmData;
  call: Call;
  say: (t: string) => void;
  onClose: () => void;
  reload: () => Promise<void>;
}) {
  const isNew = !project;
  const [f, setF] = useState({
    name: project?.name ?? "",
    client: project?.client ?? "",
    kind: project?.kind ?? "клиент",
    status: project?.status ?? initialStatus ?? "progress",
    amount: project?.amount ? String(project.amount) : "",
    received: project?.received ? String(project.received) : "",
    nextStep: project?.nextStep ?? "",
    nextDate: project?.nextDate ?? "",
    source: project?.source ?? "",
    note: project?.note ?? "",
  });
  const [busy, setBusy] = useState(false);
  const [sure, setSure] = useState(false);
  const [logText, setLogText] = useState("");
  const [logs, setLogs] = useState(() =>
    data.logs.filter((l) => l.slug === project?.slug).sort((a, b) => b.at - a.at),
  );
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) =>
    setF({ ...f, [k]: e.target.value });
  const sources = [
    ...new Set([
      ...data.projects.map((p) => p.source).filter(Boolean),
      "сарафанка",
      "Лаура",
      "холодное",
    ]),
  ];
  const close = () => onClose();

  const save = async () => {
    if (!f.name.trim()) return say("Нужно название");
    setBusy(true);
    try {
      await call("mutation", "crm:upsertMine", {
        ...(isNew ? {} : { slug: project.slug }),
        ...f,
        name: f.name.trim(),
        amount: Number(f.amount) || 0,
        received: Number(f.received) || 0,
      });
      say(isNew ? "Проект заведён" : "Сохранено");
      await reload();
      close();
    } catch (e) {
      say(`Не сохранилось: ${e instanceof Error ? e.message : e}`);
      setBusy(false);
    }
  };

  const addLog = async () => {
    const text = logText.trim();
    if (!text || !project) return;
    try {
      await call("mutation", "crm:addLogMine", { slug: project.slug, text });
      const now = Date.now();
      setLogs([{ slug: project.slug, text, date: almatyDay(now), at: now }, ...logs]);
      setLogText("");
      void reload();
    } catch (e) {
      say(`Не записалось: ${e instanceof Error ? e.message : e}`);
    }
  };

  const remove = async () => {
    if (!project) return;
    if (!sure) return setSure(true);
    setBusy(true);
    try {
      await call("mutation", "crm:removeMine", { slug: project.slug });
      say(`Удалено: ${project.name}`);
      await reload();
      close();
    } catch (e) {
      say(`Не удалилось: ${e instanceof Error ? e.message : e}`);
      setBusy(false);
    }
  };

  return (
    <Modal title={isNew ? "Новый проект" : project.name} onClose={close}>
      <div className="grid gap-3">
        <Field label="Название">
          <input className={inputCls} value={f.name} onChange={set("name")} required />
        </Field>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Клиент">
            <input className={inputCls} value={f.client} onChange={set("client")} />
          </Field>
          <Field label="Тип">
            <select className={inputCls} value={f.kind} onChange={set("kind")}>
              {CRM_KINDS.map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </Field>
        </div>
        <div role="group" aria-label="Статус" className="flex flex-wrap gap-1.5">
          {CRM_STATUSES.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={f.status === s.id}
              onClick={() => setF({ ...f, status: s.id })}
              className={`rounded-full px-3 py-1.5 text-[13px] ${f.status === s.id ? "bg-ink text-bg" : "bg-chip text-ink"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="По договору, ₸">
            <input
              className={inputCls}
              type="number"
              inputMode="numeric"
              min={0}
              value={f.amount}
              onChange={set("amount")}
            />
          </Field>
          <Field label="Получено, ₸">
            <input
              className={inputCls}
              type="number"
              inputMode="numeric"
              min={0}
              value={f.received}
              onChange={set("received")}
            />
          </Field>
        </div>
        <div className="grid gap-3 sm:grid-cols-[1fr_170px]">
          <Field label="Следующий шаг">
            <input className={inputCls} value={f.nextStep} onChange={set("nextStep")} />
          </Field>
          <Field label="Дата шага">
            <input className={inputCls} type="date" value={f.nextDate} onChange={set("nextDate")} />
          </Field>
        </div>
        <Field label="Источник лида">
          <input className={inputCls} value={f.source} onChange={set("source")} list="crm-src" />
          <datalist id="crm-src">
            {sources.map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
        </Field>
        <Field label="Заметка">
          <textarea className={`${inputCls} min-h-[90px]`} value={f.note} onChange={set("note")} />
        </Field>
        <button
          type="button"
          disabled={busy}
          onClick={save}
          className="rounded-[10px] bg-ink px-4 py-2.5 text-bg disabled:opacity-60"
        >
          {isNew ? "Создать" : "Сохранить"}
        </button>
      </div>

      {!isNew && (
        <>
          <div className="grid gap-2">
            <div className="text-[13px] text-ink-2">Журнал крупных изменений</div>
            <div className="flex gap-2">
              <input
                className={inputCls}
                value={logText}
                maxLength={300}
                placeholder="Одной строкой: сменили модель, добавили оплату"
                onChange={(e) => setLogText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void addLog();
                }}
              />
              <button type="button" className="chip-btn shrink-0" onClick={addLog}>
                Записать
              </button>
            </div>
            {logs.length ? (
              <ol className="grid gap-1.5">
                {logs.map((l) => (
                  <li key={l.at} className="grid grid-cols-[64px_1fr] gap-2 text-[14px]">
                    <time className="text-ink-2 tabular-nums">{human(l.date)}</time>
                    <span>{l.text}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-[13px] text-ink-2">Пока пусто.</p>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-ink-2">
            <span>
              Создан {human(almatyDay(project.createdAt))}
              {project.doneAt ? ` · завершён ${human(almatyDay(project.doneAt))}` : ""}
            </span>
            <button
              type="button"
              disabled={busy}
              onClick={remove}
              className={`rounded-[10px] px-3 py-1.5 ${sure ? "bg-[#b91c1c] text-white" : "bg-chip text-ink"}`}
            >
              {sure ? "Точно удалить вместе с журналом?" : "Удалить проект"}
            </button>
          </div>
        </>
      )}
    </Modal>
  );
}

function ImportDialog({
  call,
  say,
  onClose,
  reload,
}: {
  call: Call;
  say: (t: string) => void;
  onClose: () => void;
  reload: () => Promise<void>;
}) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const run = async () => {
    let items: unknown;
    try {
      items = JSON.parse(text);
    } catch {
      return say("Нужен JSON-массив объектов");
    }
    if (!Array.isArray(items)) return say("Нужен JSON-массив объектов");
    setBusy(true);
    try {
      let n = 0;
      for (let i = 0; i < items.length; i += 50)
        n += Number(await call("mutation", "crm:importMine", { items: items.slice(i, i + 50) }));
      say(`Импортировано: ${n}`);
      await reload();
      onClose();
    } catch (e) {
      say(`Ошибка импорта: ${e instanceof Error ? e.message : e}`);
      setBusy(false);
    }
  };
  return (
    <Modal title="Импорт проектов" onClose={onClose}>
      <p className="text-[13px] text-ink-2">
        JSON-массив. name обязательно; client, amount, received, year, kind, status (lead / progress
        / ready / done / lost), note по желанию. Без status проект попадает в «Завершено». Повторный
        импорт с тем же названием обновит проект.
      </p>
      <textarea
        aria-label="JSON"
        className={`${inputCls} min-h-[180px] font-mono text-[13px]`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder='[{"name":"Сайт для Kerege","client":"KEREGE","amount":250000,"received":250000,"year":2026}]'
      />
      <button
        type="button"
        disabled={busy}
        onClick={run}
        className="rounded-[10px] bg-ink px-4 py-2.5 text-bg disabled:opacity-60"
      >
        {busy ? "Импортирую…" : "Импортировать"}
      </button>
    </Modal>
  );
}
