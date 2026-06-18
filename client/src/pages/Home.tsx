import { useState, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";
import ToolCard from "@/components/ToolCard";
import GapCard from "@/components/GapCard";
import OpportunityCard from "@/components/OpportunityCard";
import { tools, marketGaps, opportunities, categoryLabels } from "@/lib/researchData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter tools based on search and category
  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.tags.some((tag) =>
          tag.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === null || tool.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Group filtered tools by category
  const groupedTools = useMemo(() => {
    return {
      direct: filteredTools.filter((t) => t.category === "direct"),
      adjacent: filteredTools.filter((t) => t.category === "adjacent"),
      learning: filteredTools.filter((t) => t.category === "learning"),
    };
  }, [filteredTools]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center py-16 md:py-24"
        style={{
          backgroundImage:
            "url(https://d2xsxph8kpxj0f.cloudfront.net/310519663566690710/8VZK3ETVUXu4UMQqjqmbiv/hero-bg-6TUdN8JbHd5zCrSQ2jBTxz.webp)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-slate-800/70"></div>
        <div className="relative container max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            South African Anaesthetic Billing Research Hub
          </h1>
          <p className="text-lg text-slate-100 mb-6">
            A comprehensive analysis of platforms, tools, and best practices for
            anaesthetic billing in South Africa. Covers medical scheme compliance,
            SARS requirements, ICD-10 coding, and revenue cycle management.
          </p>
          <div className="flex gap-4 text-sm text-slate-200">
            <span>🏥 {tools.length} SA Solutions Reviewed</span>
            <span>🎯 {marketGaps.length} Market Gaps Identified</span>
            <span>💡 {opportunities.length} Product Opportunities</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <Tabs defaultValue="tools" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="tools">Solutions & Platforms</TabsTrigger>
            <TabsTrigger value="gaps">Market Gaps</TabsTrigger>
            <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
          </TabsList>

          {/* Tools Tab */}
          <TabsContent value="tools" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-4 space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-3">
                      Search
                    </h3>
                    <SearchBar
                      value={searchQuery}
                      onChange={setSearchQuery}
                      placeholder="Search solutions..."
                    />
                  </div>
                  <CategoryFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                  />
                  {searchQuery && (
                    <div className="text-xs text-muted-foreground">
                      Found {filteredTools.length} solution
                      {filteredTools.length !== 1 ? "s" : ""}
                    </div>
                  )}
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                {filteredTools.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">
                      No solutions found matching your search.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Direct Competitors */}
                    {groupedTools.direct.length > 0 && (
                      <div>
                        <h2 className="text-2xl font-bold text-foreground mb-2">
                          {categoryLabels.direct}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4">
                          Production-ready platforms designed specifically for South African anaesthetists.
                        </p>
                        <div className="grid gap-4">
                          {groupedTools.direct.map((tool) => (
                            <ToolCard key={tool.id} tool={tool} />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Adjacent Tools */}
                    {groupedTools.adjacent.length > 0 && (
                      <div>
                        <h2 className="text-2xl font-bold text-foreground mb-2">
                          {categoryLabels.adjacent}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4">
                          Complementary services and platforms supporting South African medical billing.
                        </p>
                        <div className="grid gap-4">
                          {groupedTools.adjacent.map((tool) => (
                            <ToolCard key={tool.id} tool={tool} />
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Learning Resources */}
                    {groupedTools.learning.length > 0 && (
                      <div>
                        <h2 className="text-2xl font-bold text-foreground mb-2">
                          {categoryLabels.learning}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4">
                          Essential regulations, standards, and professional guidelines for South African anaesthetic billing.
                        </p>
                        <div className="grid gap-4">
                          {groupedTools.learning.map((tool) => (
                            <ToolCard key={tool.id} tool={tool} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Market Gaps Tab */}
          <TabsContent value="gaps">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Key Market Gaps in South Africa
                </h2>
                <p className="text-muted-foreground mb-8">
                  While South Africa has several production-ready billing platforms, significant gaps remain in mobile-first theatre capture, AI-assisted coding for local medical schemes, denial management, and open-source solutions. These gaps represent opportunities for innovation tailored to the South African healthcare context.
                </p>
              </div>
              <div className="grid gap-4">
                {marketGaps.map((gap) => (
                  <GapCard key={gap.id} gap={gap} />
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Opportunities Tab */}
          <TabsContent value="opportunities">
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">
                  Product Opportunities for South Africa
                </h2>
                <p className="text-muted-foreground mb-8">
                  The South African market presents strong opportunities for specialized solutions addressing mobile-first theatre capture, AI-driven coding for local medical schemes, denial management, and open-source alternatives. These opportunities focus on solving real pain points in the current landscape while maintaining compliance with South African regulations (SARS, POPI Act, medical scheme requirements).
                </p>
              </div>
              <div className="grid gap-4">
                {opportunities.map((opp) => (
                  <OpportunityCard key={opp.id} opportunity={opp} />
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-card py-8">
        <div className="container max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            South African Anaesthetic Billing Research | April 2026 | Compiled by Manus AI
          </p>
          <p className="mt-2 text-xs">
            Covers ICD-10 coding, SARS compliance, medical scheme regulations, and local billing practices
          </p>
        </div>
      </div>
    </div>
  );
}
