import { Opportunity } from "@/lib/researchData";
import { Lightbulb } from "lucide-react";

interface OpportunityCardProps {
  opportunity: Opportunity;
}

export default function OpportunityCard({ opportunity }: OpportunityCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start gap-4">
        <Lightbulb className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">
            {opportunity.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            {opportunity.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {opportunity.keyFocus.map((focus) => (
              <span
                key={focus}
                className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full font-medium"
              >
                {focus}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
