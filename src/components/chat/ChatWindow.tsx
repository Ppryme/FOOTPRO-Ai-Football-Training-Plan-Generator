"use client";

import { useEffect, useRef } from "react";
import PageContainer from "@/components/layout/PageContainer";
import AiGenerationIndicator from "@/components/chat/states/AiGenerationIndicator";
import AssistantMessage from "./AssistantMessage";
import ChatComposer from "@/components/chat/composer/ChatComposer";
import ChatMessage from "./ChatMessage";
import EmptyChatState from "@/components/chat/conversations/EmptyChatState";
import UserMessage from "./UserMessage";
import type { ChatMessageData, ChatStatus } from "@/types/chat-data";
import GenerationError from "@/components/chat/states/GenerationError";

type ChatWindowProps = {
  messages: ChatMessageData[];
  status: ChatStatus;
  /** Message shown when a request fails. */
  error?: string | null;
  onSend: (text: string) => void;
  onStop: () => void;
  onRegenerate: () => void;
};

export default function ChatWindow({
  messages,
  status,
  error,
  onSend,
  onStop,
  onRegenerate,
}: ChatWindowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);

  const busy = status === "submitted" || status === "streaming";
  const isEmpty = messages.length === 0 && status === "ready" && !error;

  // Follow new text while the user is at the bottom; leave them alone if they scrolled up
  function handleScroll() {
    const el = scrollRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  }

  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTo({ top: el.scrollHeight });
  }, [messages, status, error]);

  function send(text: string) {
    stickToBottom.current = true; // sending always jumps to the latest message
    onSend(text);
  }

  const lastMessage = messages[messages.length - 1];

  return (
    <div className="flex h-full flex-col relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
      <div ref={scrollRef} onScroll={handleScroll} className="min-h-0 flex-1 overflow-y-auto">
        <PageContainer
          size="narrow"
          className={isEmpty ? "flex min-h-full flex-col justify-center" : "flex flex-col gap-6"}
        >
          {isEmpty ? (
            <EmptyChatState onSelectSuggestion={send} />
          ) : (
            <>
              {messages.map((m, i) => {
                if (m.role === "user") return <UserMessage key={m.id} content={m.content} />;
                const isLast = i === messages.length - 1;
                return (
                  <AssistantMessage
                    key={m.id}
                    content={m.content}
                    isStreaming={status === "streaming" && isLast}
                    onRegenerate={isLast && !busy ? onRegenerate : undefined}
                  />
                );
              })}

              {/* Request sent, but no assistant message has started yet */}
              {status === "submitted" && (
                <ChatMessage role="assistant">
                  <AiGenerationIndicator />
                </ChatMessage>
              )}

              {error && (
                <GenerationError message={error} onRetry={lastMessage ? onRegenerate : undefined} />
              )}
            </>
          )}
        </PageContainer>
      </div>

      {/* Screen-reader announcement once a response is complete */}
      <div className="sr-only" aria-live="polite">
        {status === "ready" && lastMessage?.role === "assistant" ? "Response ready" : ""}
      </div>

      <div className="shrink-0 border-t border-dark-border bg-dark-bg">
        <PageContainer
          size="narrow"
          className="py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:py-4"
        >
          <ChatComposer onSend={send} onStop={onStop} status={status} autoFocus />
        </PageContainer>
      </div>
    </div>
  );
}