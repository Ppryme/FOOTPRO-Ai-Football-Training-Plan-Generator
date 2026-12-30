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
    <Card padding="md" className={cn("flex flex-col gap-3.5", className)}>
      <div className="flex items-center gap-2.5">
        {icon && (
          <span aria-hidden="true" className="text-primary [&_svg]:size-5">
            {icon}
          </span>
        )}
        <h4 className="font-display text-base font-semibold">{title}</h4>
      </div>
      <BulletList items={items} marker={marker} />
    </Card>
  );
}