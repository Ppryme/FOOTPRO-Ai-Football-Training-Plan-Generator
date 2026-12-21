"use client";

import  Button from "@/components/ui/Button";
import { useToast } from "./Toast";

export default function ToastDemo() {
  const toast = useToast();

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={() => toast.success("Plan saved", "Find it in your history.")}>
        Success
      </Button>
      <Button size="sm" variant="danger" onClick={() => toast.error("Couldn’t generate plan", "Check your connection and try again.")}>
        Error
      </Button>
      <Button size="sm" variant="secondary" onClick={() => toast.warning("Offline", "Changes will sync later.")}>
        Warning
      </Button>
      <Button size="sm" variant="outline" onClick={() => toast.info("New session added")}>
        Info
      </Button>
    </div>
  );
}