export type Suggestion = { title: string; prompt: string };

export const defaultSuggestions: Suggestion[] = [
  {
    title: "Pre-season conditioning",
    prompt:
      "Create a 6-week pre-season conditioning plan for an amateur midfielder training 4 days a week.",
  },
  {
    title: "Speed and agility",
    prompt: "Build a 4-week speed and agility plan for a winger who has access to a gym.",
  },
  {
    title: "Goalkeeper power",
    prompt:
      "Design a goalkeeper plan focused on explosive power and reaction speed, 3 days a week, no gym.",
  },
  {
    title: "Low-impact return",
    prompt:
      "Give me a 3-week low-impact plan to rebuild fitness after a minor ankle sprain that my physio has cleared.",
  },
];

type ChatSuggestionsProps = {
  onSelect: (prompt: string) => void;
  suggestions?: Suggestion[];
};

export default function ChatSuggestions({
  onSelect,
  suggestions = defaultSuggestions,
}: ChatSuggestionsProps) {
  return (
    <div role="group" aria-label="Suggested prompts" className="grid gap-2.5 sm:grid-cols-2">
      {suggestions.map((s) => (
        <button
          key={s.title}
          type="button"
          onClick={() => onSelect(s.prompt)}
          className="flex flex-col gap-1 rounded-card border border-dark-border bg-dark-surface-card p-4 text-left transition-colors hover:border-primary/40 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span className="font-display text-[0.9375rem] font-semibold">{s.title}</span>
          <span className="line-clamp-3 text-sm text-text-muted">{s.prompt}</span>
        </button>
      ))}
    </div>
  );
}