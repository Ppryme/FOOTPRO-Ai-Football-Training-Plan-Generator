"use client";

import { useState } from "react";
import ChatInput from "@/components/chat/composer/ChatInput";
import SendButton from "@/components/chat/composer/SendButton";
import StopGenerationButton from "@/components/chat/composer/StopGenerationButton";
import type { ChatStatus } from "@/types/chat-data";

type ChatComposerProps = {
  onSend: (text: string) => void;
  onStop: () => void;
  status: ChatStatus;
  placeholder?: string;
  autoFocus?: boolean;
};

export default function ChatComposer({
  onSend,
  onStop,
  status,
  placeholder = "Describe your position, level and weekly schedule…",
  autoFocus,
}: ChatComposerProps) {
  const [value, setValue] = useState("");
  const busy = status === "submitted" || status === "streaming";
  const canSend = value.trim().length > 0 && !busy;

  function submit() {
    if (!canSend) return;
    onSend(value.trim());
    setValue("");
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <div className="flex items-end gap-2 rounded-panel border border-dark-border bg-dark-surface p-1.5 transition-colors focus-within:border-primary/50">
        <ChatInput
          value={value}
          onChange={setValue}
          onSubmit={submit}
          placeholder={placeholder}
          autoFocus={autoFocus}
        />
        {busy ? <StopGenerationButton onStop={onStop} /> : <SendButton disabled={!canSend} />}
      </div>
      <p className="mt-2 text-center text-xs text-text-dimmed">
        AI-generated plans are general guidance, not medical advice.
      </p>
    </form>
  );
}