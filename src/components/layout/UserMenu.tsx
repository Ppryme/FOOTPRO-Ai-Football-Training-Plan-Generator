"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { LogOut, SlidersHorizontal, User } from "lucide-react";
import type { AppUser } from "@/nav-config";

type UserMenuProps = {
  user: AppUser;
  onSignOut: () => void;
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

const itemClass =
  "flex h-10 w-full items-center gap-3 rounded-control px-3 text-left text-sm " +
  "hover:bg-white/[0.06] focus-visible:bg-white/[0.06] focus-visible:outline-none " +
  "[&_svg]:size-[1.125rem] [&_svg]:shrink-0";

export default function UserMenu({ user, onSignOut }: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    // Move focus into the menu when it opens
    rootRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function onMenuKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(index + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(index - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((v) => !v)}
        className="flex size-9 items-center justify-center overflow-hidden rounded-full bg-primary/15 font-display text-sm font-semibold text-primary transition-colors hover:bg-primary/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" className="size-full object-cover" />
        ) : (
          initials(user.name)
        )}
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label="Account"
          onKeyDown={onMenuKeyDown}
          className="absolute top-full right-0 z-40 mt-2 w-64 origin-top-right rounded-card border border-dark-border bg-dark-surface p-1.5 shadow-card motion-safe:animate-pop-in"
        >
          <div className="px-3 py-2">
            <p className="truncate text-sm font-medium text-text-main">{user.name}</p>
            <p className="truncate text-sm text-text-muted">{user.email}</p>
          </div>
          <div role="separator" className="my-1.5 h-px bg-dark-border" />
          <Link
            href="/profile"
            role="menuitem"
            onClick={() => setOpen(false)}
            className={`${itemClass} text-text-main`}
          >
            <User aria-hidden="true" />
            Profile
          </Link>
          <Link
            href="/preferences"
            role="menuitem"
            onClick={() => setOpen(false)}
            className={`${itemClass} text-text-main`}
          >
            <SlidersHorizontal aria-hidden="true" />
            Training preferences
          </Link>
          <div role="separator" className="my-1.5 h-px bg-dark-border" />
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
            className={`${itemClass} text-danger hover:bg-danger/10 focus-visible:bg-danger/10`}
          >
            <LogOut aria-hidden="true" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}