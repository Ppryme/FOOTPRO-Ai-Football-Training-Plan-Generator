import { Trash2 } from "lucide-react";
import  IconButton  from "@/components/ui/IconButton";
import SidebarItem from "@/components/layout/SidebarItem";

type ConversationItemProps = {
  href: string;
  title: string;
  active?: boolean;
  onNavigate?: () => void;
  /** When provided, a delete button appears on hover / focus (always visible on touch screens). */
  onDelete?: () => void;
};

export default function ConversationItem({
  href,
  title,
  active = false,
  onNavigate,
  onDelete,
}: ConversationItemProps) {
  return (
    <div className="group relative">
      <SidebarItem
        href={href}
        label={title}
        active={active}
        onClick={onNavigate}
        className={onDelete ? "pr-11" : undefined}
      />
      {onDelete && (
        <IconButton
          aria-label={`Delete ${title}`}
          size="sm"
          onClick={onDelete}
          className="absolute top-0.5 right-0.5 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100"
        >
          <Trash2 />
        </IconButton>
      )}
    </div>
  );
}