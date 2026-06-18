import ComparisonTable from "@/components/ComparisonTable";

export default function Comparison() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 py-12 md:py-16">
        <div className="container max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
            Solution Comparison Matrix
          </h1>
          <p className="text-lg text-slate-200">
            Side-by-side comparison of all 8 South African anaesthetic billing solutions across key features and capabilities.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Feature Comparison
          </h2>
          <p className="text-muted-foreground mb-6">
            Use this matrix to compare features across all solutions. Click on category headers to expand or collapse sections. Green checkmarks indicate full support, red X marks indicate no support, and "Partial" indicates limited or conditional support.
          </p>
        </div>

        <ComparisonTable />

        {/* Key Insights */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-3">
              🏥 Best for Theatre Integration
            </h3>
            <p className="text-sm text-muted-foreground">
              <strong>Healthbridge (iHealth)</strong> leads with optical data recognition, bedside capture, and pre-op assessment templates—ideal for practices prioritizing mobile-first theatre workflows.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-3">
              💼 Best for Comprehensive Billing
            </h3>
            <p className="text-sm text-muted-foreground">
              <strong>Solumed Pro</strong> excels in time-based billing, specialist arrangements, modifier support, and automated communications—comprehensive for office-side billing management.
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-3">
              🤝 Best for Expert Support
            </h3>
            <p className="text-sm text-muted-foreground">
              <strong>Create-A-Bill</strong> offers expert coding support and outsourced billing services—ideal for practices wanting professional billing bureau expertise alongside software.
            </p>
          </div>
        </div>

        {/* Feature Categories Guide */}
        <div className="mt-12 bg-slate-50 border border-border rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Feature Categories Explained
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Theatre & Capture
              </h3>
              <p className="text-sm text-muted-foreground">
                Features for capturing data in the theatre environment, including real-time theatre list access, mobile capture, optical recognition of patient stickers, and offline functionality.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Billing & Coding
              </h3>
              <p className="text-sm text-muted-foreground">
                Core billing functionality including time-based anaesthetic billing, specialist payment arrangements, modifier application, AI-assisted coding, and ICD-10 support.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Medical Scheme Integration
              </h3>
              <p className="text-sm text-muted-foreground">
                Integration with South African medical schemes including real-time claiming, benefit checks, electronic remittance advice processing, and direct scheme connectivity.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                EMR & Documentation
              </h3>
              <p className="text-sm text-muted-foreground">
                Electronic medical records management, pathology lab integration, document capture, and pre-operative assessment templates for comprehensive patient documentation.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Patient Communication
              </h3>
              <p className="text-sm text-muted-foreground">
                Automated patient engagement including email, SMS, WhatsApp communications, bedside quotations, and appointment reminders.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Practice Management
              </h3>
              <p className="text-sm text-muted-foreground">
                Administrative tools including appointment scheduling, patient account management, payment tracking, credit control, and financial reporting.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Compliance & Security
              </h3>
              <p className="text-sm text-muted-foreground">
                South African regulatory compliance (POPI Act, SARS), data encryption, cloud backup, and disaster recovery capabilities.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Deployment & Access
              </h3>
              <p className="text-sm text-muted-foreground">
                How solutions are deployed and accessed, including cloud-based hosting, web interfaces, native mobile apps, and calendar integration.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">
                Support & Service Model
              </h3>
              <p className="text-sm text-muted-foreground">
                Service delivery models including in-house billing software, outsourced billing services, and access to expert coding support.
              </p>
            </div>
          </div>
        </div>

        {/* Selection Guide */}
        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-6">
            How to Choose
          </h2>
          <div className="space-y-4 text-sm text-blue-900">
            <div>
              <p className="font-semibold mb-1">1. Identify Your Priority</p>
              <p>
                Do you need mobile-first theatre capture, comprehensive office-side billing, or expert bureau support? Your primary need should guide your selection.
              </p>
            </div>
            <div>
              <p className="font-semibold mb-1">2. Check Critical Features</p>
              <p>
                Ensure the solution supports time-based anaesthetic billing, specialist payment arrangements, and real-time claiming with your medical schemes.
              </p>
            </div>
            <div>
              <p className="font-semibold mb-1">3. Verify Compliance</p>
              <p>
                All solutions listed support POPI Act and SARS compliance, but verify specific requirements for your practice (encryption, backup, audit trails).
              </p>
            </div>
            <div>
              <p className="font-semibold mb-1">4. Consider Integration</p>
              <p>
                Check if the solution integrates with your existing systems (medical schemes, pathology labs, calendar systems) and whether it offers API access for custom integrations.
              </p>
            </div>
            <div>
              <p className="font-semibold mb-1">5. Request a Demo</p>
              <p>
                Contact the solution provider for a demonstration tailored to your specific workflow and practice size.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border bg-card py-8 mt-12">
        <div className="container max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            Comparison data compiled April 2026 | Based on publicly available documentation
          </p>
        </div>
      </div>
    </div>
  );
}
