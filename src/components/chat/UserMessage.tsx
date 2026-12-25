import ChatMessage from "./ChatMessage";

export default function UserMessage({ content }: { content: string }) {
  return (
    <ChatMessage role="user">
      <p className="wrap-break-word whitespace-pre-wrap">{content}</p>
    </ChatMessage>
  );
}