"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import  Button  from "@/components/ui/Button";
import  Modal  from "@/components/ui/Modal";
import { NEW_PLAN_HREF, type Conversation } from "@/nav-config";
import ConversationItem from "@/components/chat/conversations/ConversationItem";

type ConversationListProps = {
  conversations: Conversation[];
  onNavigate?: () => void;
  /** Omit to hide delete buttons. Throw to keep the confirmation open (e.g. on a network error). */
  onDelete?: (id: string) => void | Promise<void>;
};

export default function ConversationList({ conversations, onNavigate, onDelete }: ConversationListProps) {
  const pathname = usePathname();
  const [pending, setPending] = useState<Conversation | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function confirmDelete() {
    if (!pending || !onDelete) return;
    setDeleting(true);
    try {
      await onDelete(pending.id);
      setPending(null);
    } catch {
      // The caller reports the error; keep the dialog open so the user can retry
    } finally {
      setDeleting(false);
    }
  }

  if (conversations.length === 0) {
    return <p className="px-3 text-sm text-text-dimmed">Your generated plans will show up here.</p>;
  }

  return (
    <>
      <ul className="flex flex-col gap-1">
        {conversations.map((c) => {
          const href = `${NEW_PLAN_HREF}/${c.id}`;
          return (
            <li key={c.id}>
              <ConversationItem
                href={href}
                title={c.title}
                active={pathname === href}
                onNavigate={onNavigate}
                onDelete={onDelete ? () => setPending(c) : undefined}
              />
            </li>
          );
        })}
      </ul>

      <Modal
        open={pending !== null}
        onClose={() => setPending(null)}
        size="sm"
        dismissible={!deleting}
        title="Delete this plan?"
        description={pending ? `“${pending.title}” will be permanently deleted.` : undefined}
        footer={
          <>
            <Button variant="secondary" disabled={deleting} onClick={() => setPending(null)}>
              Cancel
            </Button>
            <Button variant="danger" loading={deleting} onClick={confirmDelete}>
              Delete
            </Button>
          </>
        }
      />
    </>
  );
}