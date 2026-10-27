import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { DiscussSheet } from "@/components/discuss/DiscussSheet";

const OpenDiscuss = createContext<() => void>(() => {});

/** One "Discuss a project" sheet for the whole site; any button can open it. */
export function DiscussProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);
  return (
    <OpenDiscuss.Provider value={show}>
      {children}
      <DiscussSheet open={open} onClose={hide} />
    </OpenDiscuss.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useOpenDiscuss = () => useContext(OpenDiscuss);
