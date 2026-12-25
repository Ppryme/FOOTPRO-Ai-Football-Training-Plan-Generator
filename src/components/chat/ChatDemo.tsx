"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ChatWindow from "@/components/chat/ChatWindow";
import type { ChatMessageData, ChatStatus } from "@/types/chat-data";

const DEMO_REPLY = `Here’s a **4-week speed and agility plan** for a winger.

| Day | Session | Focus |
| --- | --- | --- |
| Mon | Sprint mechanics | 6 × 30 m accelerations, full recovery |
| Wed | Agility ladder + cone drills | Change of direction, 4 sets |
| Fri | Gym: lower-body power | Squats, jump lunges, hip thrusts |

### Notes
- Warm up for **10 minutes** before every session.
- Add one extra recovery day if you feel sore.
- Stop and rest if you feel sharp pain.`;

// Temporary: fakes a streamed reply so the chat UI can be tested without a backend.
export default function ChatDemo() {
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [status, setStatus] = useState<ChatStatus>("ready");
  const runId = useRef(0);

  // Cancel any running fake stream on unmount
  useEffect(() => {
    const run = runId;
    return () => {
      run.current += 1;
    };
  }, []);

  const simulateReply = useCallback(() => {
    const id = ++runId.current;
    const messageId = crypto.randomUUID();
    const words = DEMO_REPLY.split(/(?<=\s)/);

    setStatus("submitted");
    setTimeout(() => {
      if (runId.current !== id) return;
      setStatus("streaming");
      setMessages((prev) => [...prev, { id: messageId, role: "assistant", content: "" }]);

      let count = 0;
      const tick = () => {
        if (runId.current !== id) return;
        count += 1;
        const content = words.slice(0, count).join("");
        setMessages((prev) => prev.map((m) => (m.id === messageId ? { ...m, content } : m)));
        if (count < words.length) setTimeout(tick, 40);
        else setStatus("ready");
      };
      tick();
    }, 900);
  }, []);

  function handleSend(text: string) {
    setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: "user", content: text }]);
    simulateReply();
  }

  function handleStop() {
    runId.current += 1;
    setStatus("ready");
  }

  function handleRegenerate() {
    setMessages((prev) => (prev[prev.length - 1]?.role === "assistant" ? prev.slice(0, -1) : prev));
    simulateReply();
  }

  return (
    <ChatWindow
      messages={messages}
      status={status}
      onSend={handleSend}
      onStop={handleStop}
      onRegenerate={handleRegenerate}
    />
  );
}