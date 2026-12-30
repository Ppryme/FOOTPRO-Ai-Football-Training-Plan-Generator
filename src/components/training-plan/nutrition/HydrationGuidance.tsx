import { Droplets } from "lucide-react";
import GuidanceCard from "../GuidanceCard";

export default function HydrationGuidance({ items }: { items: string[] }) {
  return <GuidanceCard title="Hydration" icon={<Droplets />} items={items} />;
}