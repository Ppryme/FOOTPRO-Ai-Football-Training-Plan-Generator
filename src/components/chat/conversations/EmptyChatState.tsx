import { Dumbbell } from "lucide-react";
import ChatSuggestions from "@/components/chat/suggestions/ChatSuggestions";

export default function EmptyChatState({ onSelectSuggestion }: { onSelectSuggestion: (prompt: string) => void }) {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <div className="flex flex-col items-center gap-4">
        <span className="flex size-14 items-center justify-center rounded-panel bg-primary text-mint-950 shadow-[0_0_40px_-8px_rgba(0,255,159,0.6)]">
          <Dumbbell className="size-7" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">What should we train today?</h2>
          <p className="mx-auto max-w-md text-text-muted">
            Tell me your position, level and weekly schedule, and I’ll build a plan around them.
            Or start from an idea:
          </p>
        </div>
      </div>
      <div className="w-full text-left">
        <ChatSuggestions onSelect={onSelectSuggestion} />
      </div>
    </div>
  );
}