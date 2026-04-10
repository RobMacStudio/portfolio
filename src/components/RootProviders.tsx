"use client";

import { DialogProvider } from "@/contexts/DialogContext";
import { SystemNameProvider } from "@/contexts/SystemNameContext";
import { TooltipProvider } from "@/components/ui/tooltip";

export function RootProviders({ children }: { children: React.ReactNode }) {
  return (
    <SystemNameProvider>
      <DialogProvider>
        <TooltipProvider>
          {children}
        </TooltipProvider>
      </DialogProvider>
    </SystemNameProvider>
  );
}
