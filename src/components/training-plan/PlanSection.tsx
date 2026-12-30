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
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col gap-3.5 sm:gap-4">
      <div className="flex items-start gap-2.5 sm:items-center sm:gap-3">
        {icon && (
          <span
            aria-hidden="true"
            className="flex size-8 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary sm:size-9 [&_svg]:size-4 sm:[&_svg]:size-5"
          >
            {icon}
          </span>
        )}
        <div className="min-w-0 flex-1">
          <h3 id={headingId} className="font-display text-base font-semibold sm:text-lg">
            {title}
          </h3>
          {description && <p className="text-sm text-text-muted">{description}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}