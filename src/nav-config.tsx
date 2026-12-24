import type { ReactNode } from "react";
import { ClipboardList, TrendingUp } from "lucide-react";

export const APP_NAME = "FootPro";
export const NEW_PLAN_HREF = "/chat";

export type NavItem = {
  href: string;
  label: string;
  icon: ReactNode;
  disabled?: boolean;
  badge?: string;
};

export type Conversation = { id: string; title: string };
export type AppUser = { name: string; email: string; avatarUrl?: string | null };

// Edit these to match your real routes
export const navItems: NavItem[] = [
  { href: "/plans", label: "Saved plans", icon: <ClipboardList /> },
  { href: "/progress", label: "Progress", icon: <TrendingUp />, disabled: true, badge: "Soon" },
];

export function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}