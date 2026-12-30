import { Clock } from "lucide-react";
import Badge from "@/components/ui/Badge";
import { formatMinutes } from "@/utils/utils";

export default function SessionDuration({ minutes }: { minutes: number }) {
  return (
    <Badge className="shrink-0">
      <Clock aria-hidden="true" className="size-3.5" />
      {formatMinutes(minutes)}
    </Badge>
  );
}