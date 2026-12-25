import type { ReactNode } from "react";
import { Dumbbell } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ChatRole } from "@/types/chat-data";

type ChatMessageProps = {
  role: ChatRole;
  children: ReactNode;
  /** Shown under assistant messages (e.g. copy / regenerate). */
  footer?: ReactNode;
  className?: string;
};

// The shared structure: user messages are bubbles on the right,
// assistant messages are full-width text with an avatar on the left.
export default function ChatMessage({ role, children, footer, className }: ChatMessageProps) {
  if (role === "user") {
    return (
      <article aria-label="Your message" className={cn("flex justify-end", className)}>
        <div className="max-w-[85%] rounded-panel rounded-br-md border border-primary/20 bg-primary/10 px-4 py-2.5 text-[0.9375rem] leading-6">
          {children}
        </div>
      </article>
    );
  }

  return (
    <article aria-label="Assistant message" className={cn("flex gap-3", className)}>
      <span
        aria-hidden="true"
        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-control bg-primary text-mint-950"
      >
        <Dumbbell className="size-[1.125rem]" />
      </span>
      <div className="min-w-0 flex-1">
        {children}
        {footer && <div className="mt-2">{footer}</div>}
      </div>
    </article>
  );
}