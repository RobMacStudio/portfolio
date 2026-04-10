"use client";

import { createContext, useContext } from "react";
import { useFlavorText } from "@/hooks/useFlavorText";
import { SYSTEM_NAMES } from "@/lib/flavor-texts";

interface SystemNameContextValue {
  name: string;
  glitching: boolean;
}

const SystemNameCtx = createContext<SystemNameContextValue | null>(null);

export function SystemNameProvider({ children }: { children: React.ReactNode }) {
  const { text: name, glitching } = useFlavorText(SYSTEM_NAMES);
  return (
    <SystemNameCtx.Provider value={{ name, glitching }}>
      {children}
    </SystemNameCtx.Provider>
  );
}

export function useSystemName() {
  const ctx = useContext(SystemNameCtx);
  if (!ctx) throw new Error("useSystemName must be used within SystemNameProvider");
  return ctx;
}
