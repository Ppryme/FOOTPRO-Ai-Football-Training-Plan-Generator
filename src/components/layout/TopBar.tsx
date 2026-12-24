import type { ReactNode } from "react";
import Link from "next/link";
import { Menu, Settings } from "lucide-react";
import  IconButton  from "@/components/ui/IconButton";
import { iconButtonClasses } from "@/components/ui/ButtonStyles";
import UserMenu from "./UserMenu";
import type { AppUser } from "@/nav-config";

type TopBarProps = {
  title: string;
  onMenuClick: () => void;
  user: AppUser;
  onSignOut: () => void;
  actions?: ReactNode;
};

export default function TopBar({ title, onMenuClick, user, onSignOut, actions }: TopBarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-dark-border bg-dark-bg px-3 sm:px-4">
      <IconButton
        aria-label="Open navigation"
        variant="ghost"
        onClick={onMenuClick}
        className="lg:hidden"
      >
        <Menu />
      </IconButton>

      <h1 className="min-w-0 flex-1 truncate font-display text-lg font-semibold">{title}</h1>

      <div className="flex shrink-0 items-center gap-1">
        {actions}
        <Link
          href="/settings"
          aria-label="Settings"
          className={iconButtonClasses({ variant: "ghost", size: "md" })}
        >
          <Settings />
        </Link>
        <UserMenu user={user} onSignOut={onSignOut} />
      </div>
    </header>
  );
}