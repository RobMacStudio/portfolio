"use client";

import { DialogProvider } from "@/contexts/DialogContext";
import { TooltipProvider } from "@/components/ui/tooltip";

export function RootProviders({ children }: { children: React.ReactNode }) {
  return (
    <DialogProvider>
      <TooltipProvider>
        {children}
      </TooltipProvider>
    </DialogProvider>
  );
}
