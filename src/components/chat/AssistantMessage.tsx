import AiGenerationIndicator from "@/components/chat/states/AiGenerationIndicator";
import ChatMessage from "./ChatMessage";
import ChatMessageActions from "@/components/chat/ChatMessageActions";
import MarkdownContent from "@/components/chat/MarkdownContent";

type AssistantMessageProps = {
  content: string;
  isStreaming?: boolean;
  /** Pass only for the latest assistant message. */
  onRegenerate?: () => void;
};

export default function AssistantMessage({
  content,
  isStreaming = false,
  onRegenerate,
}: AssistantMessageProps) {
  const waitingForText = isStreaming && content.length === 0;

  return (
    <ChatMessage
      role="assistant"
      footer={
        !isStreaming && content ? (
          <ChatMessageActions text={content} onRegenerate={onRegenerate} />
        ) : null
      }
    >
      {waitingForText ? <AiGenerationIndicator /> : <MarkdownContent content={content} />}
    </ChatMessage>
  );
}