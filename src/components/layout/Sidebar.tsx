"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dumbbell, Plus, X } from "lucide-react";
import  IconButton  from "@/components/ui/IconButton";
import { buttonClasses } from "@/components/ui/ButtonStyles";
import SidebarItem from "@/components/layout/SidebarItem";
import {
  APP_NAME,
  NEW_PLAN_HREF,
  isActivePath,
  navItems,
  type Conversation,
} from "@/nav-config";

type SidebarContentProps = {
  conversations: Conversation[];
  /** Called when a link is clicked (the mobile drawer uses it to close itself). */
  onNavigate?: () => void;
  /** When provided, a close button is shown (mobile drawer only). */
  onClose?: () => void;
};

// Shared by the desktop sidebar and the mobile drawer
export function SidebarContent({ conversations, onNavigate, onClose }: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full min-h-0 w-full flex-col">
      <div className="flex h-14 shrink-0 items-center justify-between px-4">
        <Link
          href={NEW_PLAN_HREF}
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-control focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <span className="flex size-8 items-center justify-center rounded-control bg-primary text-mint-950">
            <Dumbbell className="size-4.5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold">{APP_NAME}</span>
        </Link>
        {onClose && (
          <IconButton aria-label="Close navigation" size="sm" onClick={onClose}>
            <X />
          </IconButton>
        )}
      </div>

      <div className="px-3 pt-1 pb-3">
        <Link
          href={NEW_PLAN_HREF}
          onClick={onNavigate}
          className={buttonClasses({ variant: "primary", size: "md", fullWidth: true })}
        >
          <Plus aria-hidden="true" />
          New plan
        </Link>
      </div>

      <nav aria-label="Main" className="flex flex-col gap-1 px-3">
        {navItems.map((item) => (
          <SidebarItem
            key={item.href}
            href={item.href}
            label={item.label}
            icon={item.icon}
            badge={item.badge}
            disabled={item.disabled}
            active={isActivePath(pathname, item.href)}
            onClick={onNavigate}
          />
        ))}
      </nav>

      <div className="mt-5 flex min-h-0 flex-1 flex-col">
        <h2 className="px-6 pb-2 text-xs font-medium text-text-dimmed">Recent plans</h2>
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
          {conversations.length === 0 ? (
            <p className="px-3 text-sm text-text-dimmed">Your generated plans will show up here.</p>
          ) : (
            <ul className="flex flex-col gap-1">
              {conversations.map((c) => {
                const href = `${NEW_PLAN_HREF}/${c.id}`;
                return (
                  <li key={c.id}>
                    <SidebarItem
                      href={href}
                      label={c.title}
                      active={pathname === href}
                      onClick={onNavigate}
                    />
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// Desktop sidebar: hidden below the lg breakpoint (MobileSidebar takes over there)
export default function Sidebar({ conversations }: { conversations: Conversation[] }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-dark-border bg-dark-surface lg:flex">
      <SidebarContent conversations={conversations} />
    </aside>
  );
}