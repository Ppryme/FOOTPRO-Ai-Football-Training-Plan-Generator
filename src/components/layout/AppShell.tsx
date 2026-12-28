"use client";

import { useCallback, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import MobileSidebar from "./MobileSidebar";
import TopBar from "@/components/layout/TopBar";
import {
  APP_NAME,
  NEW_PLAN_HREF,
  isActivePath,
  navItems,
  type AppUser,
  type Conversation,
} from "@/nav-config";

type AppShellProps = {
  children: ReactNode;
  user: AppUser;
  conversations?: Conversation[];
  /** Overrides the title worked out from the current route. */
  title?: string;
  /** Extra TopBar buttons, e.g. <InstallButton />. */
  actions?: ReactNode;
};

function resolveTitle(pathname: string, conversations: Conversation[]) {
  const conversation = conversations.find((c) => pathname === `${NEW_PLAN_HREF}/${c.id}`);
  if (conversation) return conversation.title;
  if (pathname === NEW_PLAN_HREF) return "New plan";
  const item = navItems.find((i) => isActivePath(pathname, i.href));
  return item?.label ?? APP_NAME;
}

export default function AppShell({
  children,
  user,
  conversations = [],
  title,
  actions,
}: AppShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // TODO: wire to Supabase once auth exists:
  // await supabase.auth.signOut(); router.replace("/login");
  function handleSignOut() {
    console.warn("Sign out is not wired up yet");
  }

  return (
    <div className="flex relative h-dvh overflow-hidden bg-dark-bg ">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-primary focus:px-3 focus:py-2 focus:text-mint-950"
      >
        Skip to content
      </a>

      <Sidebar conversations={conversations} />
      <MobileSidebar open={drawerOpen} onClose={closeDrawer} conversations={conversations} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          title={title ?? resolveTitle(pathname, conversations)}
          onMenuClick={() => setDrawerOpen(true)}
          user={user}
          onSignOut={handleSignOut}
          actions={actions}
        />
        <main id="main" tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto focus:outline-none">
          {children}
        </main>
      </div>
    </div>
  );
}