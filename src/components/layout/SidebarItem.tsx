import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import  Badge  from "@/components/ui/Badge";

type SidebarItemProps = {
  href: string;
  label: string;
  icon?: ReactNode;
  badge?: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
};

const base =
  "flex h-10 w-full items-center gap-3 rounded-control px-3 text-sm font-medium transition-colors " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary " +
  "[&_svg]:size-[1.125rem] [&_svg]:shrink-0";

export default function SidebarItem({
  href,
  label,
  icon,
  badge,
  active = false,
  disabled = false,
  onClick,
  className,
}: SidebarItemProps) {
  const content = (
    <>
      {icon}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {badge && (
        <Badge size="sm" className="shrink-0">
          {badge}
        </Badge>
      )}
    </>
  );

  // Disabled items aren't links, so they can't be focused or followed
  if (disabled) {
    return (
      <span aria-disabled="true" className={cn(base, "cursor-not-allowed text-text-dimmed", className)}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        base,
        active
          ? "bg-primary/10 text-primary"
          : "text-text-muted hover:bg-white/6 hover:text-text-main",
        className,
      )}
    >
      {content}
    </Link>
  );
}