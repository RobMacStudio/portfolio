"use client";

import { useCallback, useEffect, useState } from "react";
import { TopNav } from "@/components/TopNav";
import { Sidebar } from "@/components/Sidebar";
import { BottomNav } from "@/components/BottomNav";
import { StatusFooter } from "@/components/StatusFooter";
import { TerminalPrompt } from "@/components/TerminalPrompt";
import { SystemDialog } from "@/components/SystemDialog";
import { AvatarDialog } from "@/components/AvatarDialog";
import { LoginDialog } from "@/components/LoginDialog";
import { BootSequence } from "@/components/BootSequence";
import { useDialogs } from "@/contexts/DialogContext";

const BOOT_KEY = "sys_booted_v1";

// ── Dialog layer — rendered at AppShell level so z-index is never clipped ──

function DialogLayer({ onReplay }: { onReplay: () => void }) {
  const { dialogs, zOrder } = useDialogs();
  return (
    <>
      {dialogs.map((dlg) => {
        const cascadeIndex = zOrder.indexOf(dlg.id);
        if (dlg.type === "system") {
          return <SystemDialog key={dlg.id} id={dlg.id} cascadeIndex={cascadeIndex} onReplay={onReplay} />;
        }
        if (dlg.type === "avatar") {
          return (
            <AvatarDialog
              key={dlg.id}
              id={dlg.id}
              cascadeIndex={cascadeIndex}
              avatarUrl={dlg.data.avatarUrl}
              displayName={dlg.data.displayName}
              email={dlg.data.email}
            />
          );
        }
        if (dlg.type === "login") {
          return (
            <LoginDialog
              key={dlg.id}
              id={dlg.id}
              cascadeIndex={cascadeIndex}
              from={dlg.data.from}
            />
          );
        }
        return null;
      })}
    </>
  );
}

// ── AppShell ──────────────────────────────────────────────────────────────

export function AppShell({ children }: { children: React.ReactNode }) {
  const { open, closeAll } = useDialogs();
  const [booted, setBooted] = useState<boolean | null>(null);

  useEffect(() => {
    setBooted(!!sessionStorage.getItem(BOOT_KEY));
  }, []);

  const handleBootComplete = useCallback(() => {
    sessionStorage.setItem(BOOT_KEY, "1");
    setBooted(true);
  }, []);

  const handleReplay = useCallback(() => {
    closeAll();
    sessionStorage.removeItem(BOOT_KEY);
    setBooted(false);
  }, [closeAll]);

  function openSystemMenu() {
    open({ type: "system", data: {} });
  }

  const navsVisible = booted === true;

  return (
    <>
      {booted === false && <BootSequence onComplete={handleBootComplete} />}

      {navsVisible && <TopNav className="nav-enter-top" onOpenSystemMenu={openSystemMenu} />}
      {navsVisible && <Sidebar className="nav-enter-left" />}

      <main className="md:ml-64 md:pt-16 flex flex-col min-h-screen md:h-screen md:overflow-hidden">
        <div className="flex-1 md:overflow-y-auto scrollbar-hide pb-16 md:pb-0">
          {children}
        </div>
        {navsVisible && (
          <div className="hidden md:block">
            <TerminalPrompt />
          </div>
        )}
      </main>

      {navsVisible && <BottomNav className="nav-enter-bottom" onOpenSystemMenu={openSystemMenu} />}
      {navsVisible && <StatusFooter className="nav-enter-footer" />}

      {/* Dialogs — above all layout, never clipped by overflow:hidden panels */}
      <DialogLayer onReplay={handleReplay} />
    </>
  );
}
