"use client";

import { useState } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import Button from "@/components/ui/Button";

type SavePlanButtonProps = {
  /** Throw (or reject) to show the error state. */
  onSave: () => void | Promise<void>;
  /** Already saved, e.g. when viewing a plan from the user's history. */
  saved?: boolean;
};

type SaveState = "idle" | "saving" | "saved" | "error";

export default function SavePlanButton({ onSave, saved = false }: SavePlanButtonProps) {
  const [state, setState] = useState<SaveState>("idle");
  const isSaved = saved || state === "saved";

  async function handleSave() {
    setState("saving");
    try {
      await onSave();
      setState("saved");
    } catch {
      setState("error");
    }
  }

  return (
    <>
      <Button
        variant={isSaved ? "ghost" : "primary"}
        size="sm"
        loading={state === "saving"}
        disabled={isSaved}
        leftIcon={isSaved ? <BookmarkCheck /> : <Bookmark />}
        onClick={handleSave}
      >
        {isSaved ? "Saved" : state === "error" ? "Retry save" : "Save plan"}
      </Button>
      {state === "error" && (
        <p role="alert" className="w-full text-sm text-danger">
          Couldn’t save the plan. Check your connection and try again.
        </p>
      )}
    </>
  );
}