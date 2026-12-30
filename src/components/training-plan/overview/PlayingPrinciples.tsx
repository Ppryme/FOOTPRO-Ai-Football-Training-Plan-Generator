import { BookOpen } from "lucide-react";
import GuidanceCard from "../GuidanceCard";

export default function PlayingPrinciples({ principles }: { principles: string[] }) {
  return <GuidanceCard title="Playing principles" icon={<BookOpen />} items={principles} />;
}