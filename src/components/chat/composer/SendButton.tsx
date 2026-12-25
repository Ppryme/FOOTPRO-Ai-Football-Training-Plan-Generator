import { ArrowUp } from "lucide-react";
import  IconButton  from "@/components/ui/IconButton";

export default function SendButton({ disabled }: { disabled?: boolean }) {
  return (
    <IconButton type="submit" variant="primary" aria-label="Send message" disabled={disabled}>
      <ArrowUp />
    </IconButton>
  );
}