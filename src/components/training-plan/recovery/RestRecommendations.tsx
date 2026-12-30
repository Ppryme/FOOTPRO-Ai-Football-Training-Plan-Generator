import { BatteryCharging } from "lucide-react";
import GuidanceCard from "../GuidanceCard";

export default function RestRecommendations({ items }: { items: string[] }) {
  return <GuidanceCard title="Rest" icon={<BatteryCharging />} items={items} />;
}