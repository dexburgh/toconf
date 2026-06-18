import { Tool, relevanceColors, readinessLabels, readinessColors } from "@/lib/researchData";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ToolCardProps {
  tool: Tool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const relevanceColor = relevanceColors[tool.workflowRelevance];
  const readinessColor = readinessColors[tool.productionReadiness];

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-foreground">{tool.name}</h3>
        <a
          href={tool.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors"
          title="View on GitHub"
        >
          <Github className="w-5 h-5" />
        </a>
      </div>

      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
        {tool.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        <Badge variant="outline" className={relevanceColor}>
          {tool.workflowRelevance === "high" && "High Relevance"}
          {tool.workflowRelevance === "moderate" && "Moderate Relevance"}
          {tool.workflowRelevance === "low" && "Low Relevance"}
        </Badge>
        <Badge className={readinessColor}>
          {readinessLabels[tool.productionReadiness]}
        </Badge>
      </div>

      {tool.saContext && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded text-xs text-blue-900">
          <p className="font-semibold mb-1">South African Context:</p>
          <p>{tool.saContext}</p>
        </div>
      )}

      {tool.missingSteps.length > 0 && (
        <div className="mb-4">
          <p className="text-xs font-semibold text-muted-foreground mb-2">
            Missing Steps:
          </p>
          <div className="flex flex-wrap gap-1">
            {tool.missingSteps.map((step) => (
              <span
                key={step}
                className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded"
              >
                {step}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-1 mb-4">
        {tool.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href={tool.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
      >
        View Repository
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  );
}
