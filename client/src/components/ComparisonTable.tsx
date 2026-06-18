import { useState } from "react";
import { comparisonFeatures, comparisonMatrix, solutionNames, solutionColors } from "@/lib/comparisonData";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Check, X } from "lucide-react";

export default function ComparisonTable() {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    "Theatre & Capture": true,
    "Billing & Coding": true,
    "Medical Scheme Integration": true,
    "EMR & Documentation": false,
    "Patient Communication": false,
    "Practice Management": false,
    "Compliance & Security": false,
    "Deployment & Access": false,
    "Support & Service Model": false,
  });

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const renderCell = (value: boolean | string) => {
    if (value === true) {
      return (
        <div className="flex justify-center">
          <Check className="w-5 h-5 text-emerald-600" />
        </div>
      );
    }
    if (value === false) {
      return (
        <div className="flex justify-center">
          <X className="w-5 h-5 text-gray-300" />
        </div>
      );
    }
    return (
      <div className="text-center text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded">
        {value}
      </div>
    );
  };

  const groupedFeatures = comparisonFeatures.reduce(
    (acc, feature) => {
      if (!acc[feature.category]) {
        acc[feature.category] = [];
      }
      acc[feature.category].push(feature);
      return acc;
    },
    {} as Record<string, typeof comparisonFeatures>
  );

  const solutions = Object.keys(solutionNames) as Array<keyof typeof solutionNames>;

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-max">
        {/* Header */}
        <div className="grid gap-0 border border-border rounded-lg overflow-hidden">
          {/* Column Headers */}
          <div className="grid gap-0 bg-card border-b border-border" style={{ gridTemplateColumns: "280px repeat(8, 1fr)" }}>
            <div className="p-4 font-semibold text-foreground border-r border-border bg-slate-100">
              Feature
            </div>
            {solutions.map((solution) => (
              <div
                key={solution}
                className={`p-3 font-semibold text-center text-sm border-r border-border last:border-r-0 ${solutionColors[solution]}`}
              >
                <div>{solutionNames[solution]}</div>
              </div>
            ))}
          </div>

          {/* Feature Rows */}
          {Object.entries(groupedFeatures).map(([category, features]) => (
            <div key={category}>
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category)}
                className="w-full grid gap-0 border-b border-border hover:bg-slate-50 transition-colors"
                style={{ gridTemplateColumns: "280px repeat(8, 1fr)" }}
              >
                <div className="p-4 font-semibold text-foreground text-left bg-slate-50 border-r border-border flex items-center gap-2">
                  {expandedCategories[category] ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                  {category}
                </div>
                {solutions.map((solution) => (
                  <div key={solution} className="p-3 border-r border-border last:border-r-0 bg-slate-50" />
                ))}
              </button>

              {/* Features */}
              {expandedCategories[category] &&
                features.map((feature, idx) => (
                  <div
                    key={feature.id}
                    className="grid gap-0 border-b border-border hover:bg-slate-50 transition-colors last:border-b-0"
                    style={{ gridTemplateColumns: "280px repeat(8, 1fr)" }}
                  >
                    <div className="p-4 text-sm text-foreground border-r border-border">
                      <div className="font-medium">{feature.feature}</div>
                      {feature.description && (
                        <div className="text-xs text-muted-foreground mt-1">
                          {feature.description}
                        </div>
                      )}
                    </div>
                    {solutions.map((solution) => (
                      <div
                        key={`${feature.id}-${solution}`}
                        className="p-3 border-r border-border last:border-r-0 flex items-center justify-center"
                      >
                        {renderCell(comparisonMatrix[feature.id]?.[solution] ?? false)}
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-border">
        <h3 className="font-semibold text-foreground mb-3">Legend</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-emerald-600" />
            <span className="text-foreground">Fully Supported</span>
          </div>
          <div className="flex items-center gap-2">
            <X className="w-5 h-5 text-gray-300" />
            <span className="text-foreground">Not Supported</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-amber-700 bg-amber-50 px-2 py-1 rounded">
              Partial
            </span>
            <span className="text-foreground">Partially Supported</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-900">
        <p className="font-semibold mb-2">Notes:</p>
        <ul className="list-disc list-inside space-y-1 text-xs">
          <li>SA Regulations and SASA Guidelines are reference standards, not software solutions</li>
          <li>All solutions support ICD-10 coding and POPI Act compliance</li>
          <li>Features marked "Partial" may require additional configuration or have limited scope</li>
          <li>Information based on publicly available documentation as of April 2026</li>
        </ul>
      </div>
    </div>
  );
}
