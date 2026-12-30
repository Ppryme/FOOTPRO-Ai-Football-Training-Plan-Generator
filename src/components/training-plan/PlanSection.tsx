import { useId, type ReactNode } from "react";

type PlanSectionProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
};

// Shared wrapper for every section of the plan: icon, heading, optional description.
export default function PlanSection({ title, description, icon, children }: PlanSectionProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        {icon && (
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary [&_svg]:size-5"
          >
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h3 id={headingId} className="font-display text-lg font-semibold">
            {title}
          </h3>
          {description && <p className="text-sm text-text-muted">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}