import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

type BulletListProps = {
  items: string[];
  /** Numbered steps instead of bullets. */
  ordered?: boolean;
  marker?: "dot" | "check";
  className?: string;
};

export default function BulletList({
  items,
  ordered = false,
  marker = "dot",
  className,
}: BulletListProps) {
  if (items.length === 0) return null;
  const List = ordered ? "ol" : "ul";

  return (
    // role="list" keeps list semantics in Safari, which drops them when list-style is none
    <List role="list" className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item, i) => (
        <li key={`${i}-${item}`} className="flex gap-2.5 text-sm leading-6 text-text-main/85 sm:gap-3">
          {ordered ? (
            <span
              aria-hidden="true"
              className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary"
            >
              {i + 1}
            </span>
          ) : marker === "check" ? (
            <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />
          ) : (
            <span aria-hidden="true" className="mt-2.25 size-1.5 shrink-0 rounded-full bg-primary" />
          )}
          <span className="min-w-0 flex-1 break-words">{item}</span>
        </li>
      ))}
    </List>
  );
}