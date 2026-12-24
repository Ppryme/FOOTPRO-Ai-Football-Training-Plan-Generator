"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { SidebarContent } from "./Sidebar";
import type { Conversation } from "@/nav-config";

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
  conversations: Conversation[];
  className?: string;
};

// A slide-in drawer on the native <dialog>: focus trap, Esc and the top layer come free.
export default function MobileSidebar({ open, onClose, conversations, className }: MobileSidebarProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Sync the `open` prop with the native dialog
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Lock page scroll while open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Close if the screen grows to desktop size (e.g. rotating a tablet)
  useEffect(() => {
    if (!open) return;
    const mql = window.matchMedia("(min-width: 1024px)");
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) onClose();
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [open, onClose]);

  return (
    <dialog
      ref={ref}
      aria-label="Navigation"
      onClose={() => {
        if (open) onClose();
      }}
      onClick={(e) => {
        // A click on the backdrop targets the dialog element itself
        if (e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r border-dark-border",
        "bg-dark-surface p-0 text-text-main",
        "backdrop:bg-black/70 backdrop:backdrop-blur-sm",
        "open:motion-safe:animate-slide-in-left",
        className,
      )}
    >
      <SidebarContent conversations={conversations} onNavigate={onClose} onClose={onClose} />
    </dialog>
  );
}