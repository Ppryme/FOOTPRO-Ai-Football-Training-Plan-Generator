export type ChatRole = "user" | "assistant";

/**
 * Same names the AI SDK uses for its chat status, so wiring it up later is a 1:1 mapping.
 * submitted = request sent, nothing back yet · streaming = tokens arriving
 */
export type ChatStatus = "ready" | "submitted" | "streaming" | "error";

export type ChatMessageData = {
  id: string;
  role: ChatRole;
  /** Plain text / markdown. */
  content: string;
};