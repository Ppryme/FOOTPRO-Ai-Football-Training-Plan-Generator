import { Target } from "lucide-react";
import GuidanceCard from "../GuidanceCard";

export default function PlanObjectives({ objectives }: { objectives: string[] }) {
  return <GuidanceCard title="Your objectives" icon={<Target />} items={objectives} marker="check" />;
}