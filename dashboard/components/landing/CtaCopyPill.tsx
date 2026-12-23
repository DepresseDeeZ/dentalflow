"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

const CLONE_CMD = "git clone https://github.com/DepresseDeeZ/dentalflow.git";

export function CtaCopyPill() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(CLONE_CMD);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label="Copy git clone command"
      className="t-press inline-flex h-11 items-center gap-2.5 rounded-full bg-[#34d59a] px-6 font-mono text-xs font-semibold text-black hover:bg-[#4ae0a8]"
    >
      <span>$ git clone .../dentalflow</span>
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
    </button>
  );
}
