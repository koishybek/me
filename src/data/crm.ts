// /crm — the owner's private CRM. It is a personal tool, not part of the public site:
// Russian only, noindex, not linked anywhere, blocked in robots.txt. Data lives in Convex
// (deployment perfect-finch-52, functions convex/crm.ts in INSTA FACTORY); every call carries
// the owner key from the secret link /crm#k=…, without it the backend answers "forbidden".

export const CRM_CONVEX_URL = "https://perfect-finch-52.convex.cloud";
export const CRM_KEY_STORAGE = "crm-k";

export type CrmStatus = "lead" | "progress" | "ready" | "done" | "lost";

export interface CrmProject {
  slug: string;
  name: string;
  client: string;
  status: CrmStatus;
  kind?: string;
  amount: number;
  received: number;
  nextStep?: string;
  nextDate?: string;
  source?: string;
  note?: string;
  createdAt: number;
  doneAt?: number;
}

export interface CrmLog {
  slug: string;
  date: string;
  text: string;
  at: number;
}

export interface CrmData {
  projects: CrmProject[];
  logs: CrmLog[];
  totals: { inWork: number; waiting: number; receivedTotal: number; receivedMonth: number };
}

export const CRM_STATUSES: ReadonlyArray<{ id: CrmStatus; label: string; color: string }> = [
  { id: "lead", label: "Лид", color: "#2563eb" },
  { id: "progress", label: "В процессе", color: "#15803d" },
  { id: "ready", label: "Готово", color: "#b45309" },
  { id: "done", label: "Завершено", color: "#666666" },
  { id: "lost", label: "Отказ / пауза", color: "#b91c1c" },
];

export const CRM_KINDS = ["клиент", "свой продукт", "хакатон", "работа", "учёба"] as const;
