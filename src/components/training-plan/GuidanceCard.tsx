import type { ReactNode } from "react";
import Card from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import BulletList from "./BulletList";

type GuidanceCardProps = {
  title: string;
  icon?: ReactNode;
  items: string[];
  marker?: "dot" | "check";
  className?: string;
};

// A titled card containing a short list. Used for principles, objectives, sleep, rest, nutrition...
export default function GuidanceCard({ title, icon, items, marker = "dot", className }: GuidanceCardProps) {
  if (items.length === 0) return null;

  return (
    <Card padding="none" className={cn("flex min-w-0 flex-col gap-3 p-4 sm:gap-3.5 sm:p-6", className)}>
      <div className="flex items-start gap-2 sm:items-center sm:gap-2.5">
        {icon && (
          <span aria-hidden="true" className="mt-0.5 shrink-0 text-primary sm:mt-0 [&_svg]:size-4 sm:[&_svg]:size-5">
            {icon}
          </span>
        )}
        <h4 className="min-w-0 font-display text-base font-semibold break-words">{title}</h4>
      </div>
      <BulletList items={items} marker={marker} />
    </Card>
  );
}