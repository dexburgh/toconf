import { MarketGap } from "@/lib/researchData";
import { AlertCircle, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface GapCardProps {
  gap: MarketGap;
}

export default function GapCard({ gap }: GapCardProps) {
  const priorityColor =
    gap.priority === "critical"
      ? "bg-rose-100 text-rose-800"
      : gap.priority === "high"
        ? "bg-amber-100 text-amber-800"
        : "bg-blue-100 text-blue-800";

  const Icon = gap.priority === "critical" ? AlertCircle : Zap;

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start gap-4">
        <Icon className="w-6 h-6 text-foreground flex-shrink-0 mt-1" />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-foreground">
              {gap.title}
            </h3>
            <Badge className={priorityColor}>
              {gap.priority === "critical" ? "Critical" : gap.priority === "high" ? "High" : "Medium"} Priority
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">{gap.description}</p>
        </div>
      </div>
    </div>
  );
}
