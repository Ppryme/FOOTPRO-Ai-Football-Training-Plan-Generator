import { useEffect, useRef } from "react";

type ChatInputProps = {
  value: string;
  onChange: (value: string) => void;
  /** Called when the user presses Enter (desktop only). */
  onSubmit: () => void;
  placeholder?: string;
  autoFocus?: boolean;
  maxLength?: number;
};

const MAX_HEIGHT = 192; // px, about 7 lines

export default function ChatInput({
  value,
  onChange,
  onSubmit,
  placeholder,
  autoFocus,
  maxLength = 2000,
}: ChatInputProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  // Grow with the content, up to MAX_HEIGHT
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, MAX_HEIGHT)}px`;
  }, [value]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
    // On phones Enter should add a new line; the send button submits
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;
    e.preventDefault();
    onSubmit();
  }

  return (
    <textarea
      ref={ref}
      rows={1}
      value={value}
      maxLength={maxLength}
      autoFocus={autoFocus}
      placeholder={placeholder}
      aria-label="Message"
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={handleKeyDown}
      // text-base (16px) stops iOS zooming the page when the field is focused
      className="min-h-11 flex-1 resize-none bg-transparent px-2.5 py-2.5 text-base leading-6 text-text-main placeholder:text-text-dimmed focus:outline-none"
    />
  );
}