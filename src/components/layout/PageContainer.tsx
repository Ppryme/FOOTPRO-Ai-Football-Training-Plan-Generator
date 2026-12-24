import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type PageContainerProps = ComponentProps<"div"> & {
  /** narrow: forms and chat · default: most pages · wide: dashboards */
  size?: "narrow" | "default" | "wide";
};

const sizes = {
  narrow: "max-w-2xl",
  default: "max-w-5xl",
  wide: "max-w-7xl",
};

export default function PageContainer({ size = "default", className, ...props }: PageContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-4 py-6 sm:px-6 sm:py-8 lg:px-8", sizes[size], className)}
      {...props}
    />
  );
}