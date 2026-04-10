"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

// ── Dialog type definitions ───────────────────────────────────────────────

export type DialogDef =
  | { id: string; type: "system"; data: Record<string, never> }
  | { id: string; type: "avatar"; data: { avatarUrl: string; displayName: string; email: string } }
  | { id: string; type: "login";  data: { from: string } };

interface DialogContextValue {
  dialogs: DialogDef[];
  zOrder: string[];
  open: (def: Omit<DialogDef, "id">) => string;
  close: (id: string) => void;
  closeAll: () => void;
  focus: (id: string) => void;
  zIndexOf: (id: string) => number;
  isTop: (id: string) => boolean;
}

const Ctx = createContext<DialogContextValue | null>(null);

export const DIALOG_BASE_Z = 400;
const Z_STEP = 10;

// ── Provider ──────────────────────────────────────────────────────────────

export function DialogProvider({ children }: { children: React.ReactNode }) {
  const [dialogs, setDialogs] = useState<DialogDef[]>([]);
  const [zOrder, setZOrder]   = useState<string[]>([]);
  const counter = useRef(0);

  // Mirror dialogs in a ref so open() can read current state without being
  // declared as a dependency — this keeps open() referentially stable.
  const dialogsRef = useRef<DialogDef[]>([]);
  dialogsRef.current = dialogs;

  const open = useCallback((def: Omit<DialogDef, "id">): string => {
    // Deduplicate: one dialog per type
    const match = dialogsRef.current.find((d) => d.type === def.type);
    if (match) {
      setZOrder((prev) => {
        if (prev[prev.length - 1] === match.id) return prev;
        return [...prev.filter((z) => z !== match.id), match.id];
      });
      return match.id;
    }
    const id = `dlg-${counter.current++}`;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const newDlg = { ...def, id } as any;
    // Update the ref immediately so a second open() call in the same
    // render cycle (e.g. interceptor + page both mounting) sees it.
    dialogsRef.current = [...dialogsRef.current, newDlg];
    setDialogs((prev) => [...prev, newDlg]);
    setZOrder((prev) => [...prev, id]);
    return id;
  // stable — intentionally no deps; reads dialogs via ref
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback((id: string) => {
    setDialogs((prev) => prev.filter((d) => d.id !== id));
    setZOrder((prev) => prev.filter((z) => z !== id));
  }, []);

  const closeAll = useCallback(() => {
    setDialogs([]);
    setZOrder([]);
  }, []);

  const focus = useCallback((id: string) => {
    setZOrder((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter((z) => z !== id), id];
    });
  }, []);

  const zIndexOf = useCallback(
    (id: string) => {
      const idx = zOrder.indexOf(id);
      return DIALOG_BASE_Z + Math.max(0, idx) * Z_STEP;
    },
    [zOrder]
  );

  const isTop = useCallback(
    (id: string) => zOrder[zOrder.length - 1] === id,
    [zOrder]
  );

  return (
    <Ctx.Provider value={{ dialogs, zOrder, open, close, closeAll, focus, zIndexOf, isTop }}>
      {children}
    </Ctx.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────────────────

export function useDialogs() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useDialogs must be used within DialogProvider");
  return ctx;
}
