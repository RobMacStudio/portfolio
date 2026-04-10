"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useDialogs } from "@/contexts/DialogContext";

const PROTECTED = ["/system"];

export default function LoginInterceptor() {
  const { open } = useDialogs();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") ?? "";
  const isProtected = PROTECTED.some((p) => from === p || from.startsWith(`${p}/`));

  // Store the opened dialog id so the cleanup can close the exact instance
  useEffect(() => {
    if (!isProtected) return;
    // open() is stable (reads dialogs via ref internally) so this only fires once
    open({ type: "login", data: { from } });
    // No cleanup — LoginDialog auto-closes via its own pathname watcher
  // open is stable; from/isProtected are derived from URL and don't change
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Render nothing — the dialog is rendered by DialogLayer inside AppShell
  return null;
}
