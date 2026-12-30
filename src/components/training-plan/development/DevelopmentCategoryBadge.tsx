import type { DevelopmentCategory } from "@/types/training-plan";
import Badge, { type BadgeVariant } from "@/components/ui/Badge";
import { developmentCategoryLabels } from "@/utils/utils";

const variants: Record<DevelopmentCategory, BadgeVariant> = {
  technical: "mint",
  tactical: "info",
  physical: "warning",
  mental: "neutral",
};

type DevelopmentCategoryBadgeProps = {
  category: DevelopmentCategory;
  size?: "sm" | "md";
};

export default function DevelopmentCategoryBadge({ category, size = "md" }: DevelopmentCategoryBadgeProps) {
  return (
    <Badge variant={variants[category]} size={size}>
      {developmentCategoryLabels[category]}
    </Badge>
  );
}