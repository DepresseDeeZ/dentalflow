"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

export function CopyCodeBlock({ title, code }: { title: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-2.5 dark:border-white/[0.08]">
        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${title}`}
          className="t-press inline-flex items-center gap-1.5 rounded-md border border-zinc-200 px-2.5 py-1 font-mono text-[11px] text-zinc-600 hover:bg-zinc-100 dark:border-white/[0.1] dark:text-zinc-300 dark:hover:bg-white/[0.06]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#00e599]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-zinc-950 p-4 font-mono text-xs leading-relaxed text-zinc-200 dark:bg-[#09090b]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
