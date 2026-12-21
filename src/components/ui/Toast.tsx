"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/cn";
import IconButton from "./IconButton";

type ToastVariant = "success" | "error" | "warning" | "info";

type ToastOptions = {
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Milliseconds. 0 = stays until dismissed. Default 4000. */
  duration?: number;
};

type ToastItem = {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
};

type ToastApi = {
  show: (options: ToastOptions) => number;
  success: (title: string, description?: string) => number;
  error: (title: string, description?: string) => number;
  warning: (title: string, description?: string) => number;
  info: (title: string, description?: string) => number;
  dismiss: (id: number) => void;
};

const MAX_VISIBLE = 3;

const styles: Record<ToastVariant, { icon: ReactNode; color: string }> = {
  success: { icon: <CircleCheck className="size-5" aria-hidden="true" />, color: "text-success" },
  error: { icon: <CircleX className="size-5" aria-hidden="true" />, color: "text-danger" },
  warning: { icon: <TriangleAlert className="size-5" aria-hidden="true" />, color: "text-warning" },
  info: { icon: <Info className="size-5" aria-hidden="true" />, color: "text-info" },
};

const ToastContext = createContext<ToastApi | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const nextId = useRef(1);

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    ({ title, description, variant = "info", duration = 4000 }: ToastOptions) => {
      const id = nextId.current++;
      setToasts((prev) => [...prev, { id, title, description, variant }].slice(-MAX_VISIBLE));
      if (duration > 0) {
        timers.current.set(
          id,
          setTimeout(() => dismiss(id), duration),
        );
      }
      return id;
    },
    [dismiss],
  );

  // Clear pending timers on unmount
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => clearTimeout(timer));
  }, []);

  const api = useMemo<ToastApi>(
    () => ({
      show,
      dismiss,
      success: (title, description) => show({ title, description, variant: "success" }),
      error: (title, description) => show({ title, description, variant: "error", duration: 6000 }),
      warning: (title, description) => show({ title, description, variant: "warning" }),
      info: (title, description) => show({ title, description, variant: "info" }),
    }),
    [show, dismiss],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-60 flex flex-col gap-2 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:left-auto sm:w-104"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role={t.variant === "error" ? "alert" : "status"}
            className="pointer-events-auto flex items-start gap-3 rounded-card border border-dark-border bg-dark-surface p-3.5 shadow-card motion-safe:animate-toast-in"
          >
            <span className={cn("mt-0.5 shrink-0", styles[t.variant].color)}>
              {styles[t.variant].icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-text-main">{t.title}</p>
              {t.description && <p className="mt-0.5 text-sm text-text-muted">{t.description}</p>}
            </div>
            <IconButton
              aria-label="Dismiss notification"
              variant="ghost"
              size="sm"
              onClick={() => dismiss(t.id)}
              className="-my-1 -mr-1"
            >
              <X />
            </IconButton>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}