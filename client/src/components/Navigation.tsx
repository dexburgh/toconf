import { Link } from "wouter";
import { BarChart3 } from "lucide-react";

export default function Navigation() {
  return (
    <nav className="border-b border-border bg-card sticky top-0 z-40">
      <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-foreground hover:text-primary transition-colors">
          <span>🏥</span>
          <span>SA Anaesthetic Billing Hub</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Research
          </Link>
          <Link href="/comparison" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <BarChart3 className="w-4 h-4" />
            Comparison
          </Link>
        </div>
      </div>
    </nav>
  );
}
