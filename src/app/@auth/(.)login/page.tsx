"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { useDialogs } from "@/contexts/DialogContext";

const PROTECTED = ["/system"];

export default function LoginInterceptor() {
  const { open, close } = useDialogs();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") ?? "";
  const isProtected = PROTECTED.some((p) => from === p || from.startsWith(`${p}/`));

  // Store the opened dialog id so the cleanup can close the exact instance
  const idRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isProtected) return;
    // open() is stable (reads dialogs via ref internally) so this only fires once
    idRef.current = open({ type: "login", data: { from } });
    return () => {
      if (idRef.current) close(idRef.current);
    };
  // open and close are stable; from/isProtected are derived from URL and don't change
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Render nothing — the dialog is rendered by DialogLayer inside AppShell
  return null;
}
