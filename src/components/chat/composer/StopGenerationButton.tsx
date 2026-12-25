import { Square } from "lucide-react";
import  IconButton  from "@/components/ui/IconButton";

// Same size as SendButton so the composer doesn't jump when they swap.
export default function StopGenerationButton({ onStop }: { onStop: () => void }) {
  return (
    <IconButton variant="secondary" aria-label="Stop generating" title="Stop" onClick={onStop}>
      <Square className="fill-current" />
    </IconButton>
  );
}