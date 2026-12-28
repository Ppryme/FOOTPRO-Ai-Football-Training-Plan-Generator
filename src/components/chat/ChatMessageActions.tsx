"use client";

import { useEffect, useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import  IconButton  from "@/components/ui/IconButton";

type ChatMessageActionsProps = {
  /** The text copied to the clipboard. */
  text: string;
  /** Pass only for the latest assistant message. */
  onRegenerate?: () => void;
};

export default function ChatMessageActions({ text, onRegenerate }: ChatMessageActionsProps) {
  const [copied, setCopied] = useState(false);

  // Reset the "Copied" state after 2 seconds
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); nothing useful to do
    }
  }

  return (
    <div className="-ml-2 flex items-center gap-0.5">
      <IconButton
        aria-label={copied ? "Copied" : "Copy response"}
        title={copied ? "Copied" : "Copy"}
        size="sm"
        onClick={handleCopy}
      >
        {copied ? <Check className="text-primary" /> : <Copy />}
      </IconButton>
      {onRegenerate && (
        <IconButton aria-label="Regenerate response" title="Regenerate" size="sm" onClick={onRegenerate}>
          <RefreshCw />
        </IconButton>
      )}
      <span className="sr-only relative" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}