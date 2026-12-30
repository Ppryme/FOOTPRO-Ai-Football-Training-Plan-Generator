import { Moon } from "lucide-react";
import GuidanceCard from "../GuidanceCard";

export default function SleepRecommendations({ items }: { items: string[] }) {
  return <GuidanceCard title="Sleep" icon={<Moon />} items={items} />;
}