"use client";

import { useState } from "react";

const COMMANDS: Record<string, string> = {
  help: "Available: help, clear, whoami, status",
  whoami: "COMMANDER // LVL 99 ARCHITECT // ACTIVE_CORE",
  status: "CONNECTION: SECURE | KERNEL: STABLE | PACKET_LOSS: 0.00%",
  clear: "__CLEAR__",
};

export function TerminalPrompt() {
  const [value, setValue] = useState("");
  const [output, setOutput] = useState<string | null>(null);

  function handleKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "Enter") return;
    const cmd = value.trim().toLowerCase();
    const response = COMMANDS[cmd] ?? `Command not found: ${cmd}`;
    if (response === "__CLEAR__") {
      setOutput(null);
    } else {
      setOutput(response);
    }
    setValue("");
  }

  return (
    <div className="px-8 py-2 bg-[#353437]/30 border-t border-[#3a494b]/10 space-y-1">
      {output && (
        <p className="text-[10px] font-mono text-[#00F3FF]/70 pl-4">{output}</p>
      )}
      <div className="flex items-center">
        <span className="text-[#00F3FF] font-mono text-[10px] mr-2 animate-pulse select-none">
          &gt;
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          className="bg-transparent border-none outline-none text-[10px] font-mono text-[#e3fdff]/80 w-full placeholder:text-[#00F3FF]/20 focus:ring-0"
          placeholder="AWAITING_INPUT_FOR_COMMANDER... (try: help)"
          spellCheck={false}
          autoComplete="off"
        />
        <div className="flex space-x-4 ml-4 shrink-0">
          <div className="text-[9px] font-mono text-[#FE00FE]/60 hidden sm:block">
            SYS_TEMP: 42°C
          </div>
          <div className="text-[9px] font-mono text-[#00F3FF]/60">
            PACKET_LOSS: 0.00%
          </div>
        </div>
      </div>
    </div>
  );
}
