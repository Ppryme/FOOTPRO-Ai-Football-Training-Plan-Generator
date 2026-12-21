"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import IconButton from "./IconButton";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: "sm" | "md" | "lg";
  /** Buttons shown at the bottom. */
  footer?: ReactNode;
  /** false = Esc, backdrop click and the X button do nothing (e.g. while saving). */
  dismissible?: boolean;
  children?: ReactNode;
  className?: string;
};

const sizes = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-2xl" };

// Built on the native <dialog>: focus trapping, Esc and the top layer come free.
export default function Modal({
  open,
  onClose,
  title,
  description,
  size = "md",
  footer,
  dismissible = true,
  children,
  className,
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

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

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      // Fires on Esc and on dialog.close(); only report it if the parent still thinks it's open
      onClose={() => {
        if (open) onClose();
      }}
      onCancel={(e) => {
        if (!dismissible) e.preventDefault();
      }}
      onClick={(e) => {
        if (dismissible && e.target === e.currentTarget) onClose();
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-y-auto rounded-panel border border-dark-border",
        "bg-dark-surface p-0 text-text-main shadow-card",
        "backdrop:bg-black/70 backdrop:backdrop-blur-sm",
        "open:motion-safe:animate-pop-in",
        sizes[size],
        className,
      )}
    >
      {open && (
        <div className="flex flex-col gap-5 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h2 id={titleId} className="font-display text-xl font-semibold">
                {title}
              </h2>
              {description && (
                <p id={descId} className="text-sm text-text-muted">
                  {description}
                </p>
              )}
            </div>
            {dismissible && (
              <IconButton
                aria-label="Close"
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="-mt-1 -mr-1.5"
              >
                <X />
              </IconButton>
            )}
          </div>
          {children && <div>{children}</div>}
          {footer && (
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">{footer}</div>
          )}
        </div>
      )}
    </dialog>
  );
}