import { Button } from "@/components/ui/button";
import { categoryLabels } from "@/lib/researchData";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const categories = ["direct", "adjacent", "learning"] as const;

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold text-foreground">Category</h3>
      <div className="flex flex-col gap-2">
        <Button
          variant={selectedCategory === null ? "default" : "outline"}
          onClick={() => onCategoryChange(null)}
          className="justify-start"
        >
          All Tools
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={selectedCategory === cat ? "default" : "outline"}
            onClick={() => onCategoryChange(cat)}
            className="justify-start"
          >
            {categoryLabels[cat]}
          </Button>
        ))}
      </div>
    </div>
  );
}
