import { Apple } from "lucide-react";
import GuidanceCard from "../GuidanceCard";

export default function NutritionRecommendations({ items }: { items: string[] }) {
  return <GuidanceCard title="Eating for training" icon={<Apple />} items={items} />;
}