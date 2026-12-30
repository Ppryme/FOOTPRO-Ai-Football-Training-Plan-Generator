"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { PositionTrainingPlan } from "@/types/training-plan";
import Button from "@/components/ui/Button";
import { formatPlanAsText } from "@/utils/utils";

export default function CopyPlanButton({ plan }: { plan: PositionTrainingPlan }) {
  const [copied, setCopied] = useState(false);

  // Reset the "Copied" label after 2 seconds
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(formatPlanAsText(plan));
      setCopied(true);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); nothing useful to do
    }
  }

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        leftIcon={copied ? <Check className="text-primary" /> : <Copy />}
        onClick={handleCopy}
      >
        {copied ? "Copied" : "Copy plan"}
      </Button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Plan copied to clipboard" : ""}
      </span>
    </>
  );
}