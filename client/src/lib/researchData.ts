export interface Tool {
  id: string;
  name: string;
  category: "direct" | "adjacent" | "learning";
  description: string;
  workflowRelevance: "high" | "moderate" | "low";
  productionReadiness: "production" | "mvp" | "prototype";
  missingSteps: string[];
  githubUrl: string;
  tags: string[];
  saContext?: string;
}

export interface MarketGap {
  id: string;
  title: string;
  description: string;
  priority: "critical" | "high" | "medium";
}

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  keyFocus: string[];
}

export const tools: Tool[] = [
  {
    id: "solumed-pro",
    name: "Solumed Pro",
    category: "direct",
    description:
      "A multi-tiered practice management application specifically designed for South African anaesthetists. Provides accurate billing for standard and specialist codes, supports Specialist Payment Arrangements (SPAs), time-based anaesthetic code billing, EMR integration with South African pathology labs (Ampath, Lancet, iPath), and real-time claiming with medical aids. Cloud-based with POPI Act compliance.",
    workflowRelevance: "high",
    productionReadiness: "production",
    missingSteps: [
      "AI-assisted coding optimization",
      "Advanced denial management",
      "Offline-first mobile capture",
    ],
    githubUrl: "https://solumed.co.za/anaesthetist/",
    tags: [
      "Practice Management",
      "Billing",
      "EMR",
      "Medical Aid Integration",
      "POPI Compliant",
      "Cloud-Based",
    ],
    saContext:
      "Fully South African—supports all major medical schemes, uses local tariffs, SARS compliant.",
  },
  {
    id: "healthbridge-ihealth",
    name: "Healthbridge (with iHealth)",
    category: "direct",
    description:
      "A comprehensive cloud-based practice management platform partnered with iHealth clinical software. Designed for South African anaesthetists with features including patient scheduling with theatre list integration, bedside patient quotation, pre-op assessment capture, optical data recognition (captures Life, Netcare, Mediclinic stickers via camera), intelligent coding engine, and same-day invoicing. Supports in-house billing, outsourced billing, and bureau services.",
    workflowRelevance: "high",
    productionReadiness: "production",
    missingSteps: [
      "Advanced analytics and reporting",
      "Offline-first mobile support",
      "Denial appeal automation",
    ],
    githubUrl: "https://healthbridge.co.za/specialist-anaesthetists-clinical-software/",
    tags: [
      "Clinical Software",
      "Practice Management",
      "Mobile App",
      "Optical Recognition",
      "Theatre Integration",
      "Bedside Capture",
    ],
    saContext:
      "Tailored for South African anaesthetists; integrates with local medical schemes and supports SA tariff structures.",
  },
  {
    id: "create-a-bill-mxnode",
    name: "Create-A-Bill (MxNode Partnership)",
    category: "adjacent",
    description:
      "A specialized medical billing service partnered with MxNode, a billing platform designed specifically for anaesthetists by anaesthetists. Provides personalized billing services with expert attention to South African coding accuracy, medical scheme navigation, and cash flow optimization. Performance-linked fees ensure you only pay on collections. Combines software (MxNode for anaesthetists, iHealth for other specialists) with expert billing bureau services.",
    workflowRelevance: "high",
    productionReadiness: "production",
    missingSteps: ["Direct integration with practice management systems"],
    githubUrl: "https://createabill.co.za/",
    tags: [
      "Billing Bureau",
      "Specialist Services",
      "MxNode Platform",
      "Performance-Based Fees",
      "Expert Coding",
    ],
    saContext:
      "Boutique South African service with deep expertise in local medical scheme coding and compliance.",
  },
  {
    id: "medinol-sa",
    name: "Medinol",
    category: "adjacent",
    description:
      "A South African medical billing software solution that automates manual billing and administrative tasks. Streamlines practice management workflow with focus on reducing administrative burden and improving cash flow. Integrates with South African medical schemes and supports local tariff structures.",
    workflowRelevance: "moderate",
    productionReadiness: "production",
    missingSteps: [
      "Theatre-specific features",
      "Bedside capture capabilities",
      "Advanced coding intelligence",
    ],
    githubUrl: "https://medinol.co.za/",
    tags: ["Billing Automation", "Practice Management", "Administrative Efficiency"],
    saContext: "South African platform with local medical scheme integration.",
  },
  {
    id: "goodx-billing",
    name: "GoodX Medical Manager",
    category: "adjacent",
    description:
      "A full practice billing solution designed for South African medical practitioners. Helps doctors stay organized, get paid faster, and reduce administrative stress. Provides comprehensive billing and practice management functionality tailored to South African healthcare context.",
    workflowRelevance: "moderate",
    productionReadiness: "production",
    missingSteps: [
      "Specialist anaesthetic features",
      "Theatre integration",
      "Mobile capture",
    ],
    githubUrl: "https://goodx.co.za/",
    tags: ["Billing System", "Practice Management", "Administrative Tools"],
    saContext: "South African solution with local compliance and medical scheme support.",
  },
  {
    id: "healthfocus-eminance",
    name: "Health Focus (Eminance)",
    category: "adjacent",
    description:
      "A robust medical practice management system designed for South African GPs and specialists. Eminance combines EHR, billing, and practice management into a comprehensive platform. Integrates clinical and financial data to streamline workflows and improve patient care delivery.",
    workflowRelevance: "moderate",
    productionReadiness: "production",
    missingSteps: [
      "Anaesthetic-specific features",
      "Theatre capture",
      "Time-based billing optimization",
    ],
    githubUrl: "https://healthfocus.co.za/",
    tags: ["EHR", "Practice Management", "Billing", "Clinical Integration"],
    saContext: "South African EHR system with local medical scheme integration.",
  },
  {
    id: "sa-billing-regulations",
    name: "South African Medical Billing Regulations & Standards",
    category: "learning",
    description:
      "Comprehensive guide to South African healthcare billing regulations including ICD-10 coding standards (adopted 1996), SARS tax compliance for medical practitioners, POPI Act requirements, medical scheme regulations (CMS), and PPBU coding guidelines. Includes information on Specialist Payment Arrangements (SPAs), medical aid tariff structures, and time-based billing calculations for anaesthetists.",
    workflowRelevance: "high",
    productionReadiness: "production",
    missingSteps: [],
    githubUrl: "https://www.health.gov.za/",
    tags: [
      "Regulations",
      "ICD-10",
      "SARS Compliance",
      "POPI Act",
      "Medical Schemes",
      "Coding Standards",
    ],
    saContext:
      "Essential reference for understanding South African healthcare billing framework.",
  },
  {
    id: "sasa-guidelines",
    name: "SASA Practice Guidelines",
    category: "learning",
    description:
      "South African Society of Anaesthesiologists (SASA) practice guidelines setting standards for safe anaesthesia practice across South Africa. Includes guidance on billing practices, ethical considerations, and professional standards relevant to anaesthetic practice in the South African context.",
    workflowRelevance: "high",
    productionReadiness: "production",
    missingSteps: [],
    githubUrl: "https://sasaweb.com/",
    tags: [
      "Professional Guidelines",
      "Best Practices",
      "Ethical Standards",
      "Anaesthesia Practice",
    ],
    saContext: "Official South African professional standards for anaesthetists.",
  },
];

export const marketGaps: MarketGap[] = [
  {
    id: "gap-1",
    title: "Integrated Mobile-First Theatre Capture",
    description:
      "While South African platforms like Healthbridge and Solumed exist, there is a gap for a truly mobile-first application optimized for the fast-paced theatre environment. Most solutions are web-first with mobile as an afterthought. A purpose-built mobile app for bedside capture with offline-first architecture would address connectivity challenges in some South African regions.",
    priority: "critical",
  },
  {
    id: "gap-2",
    title: "AI-Assisted Coding for South African Context",
    description:
      "Current solutions provide code selection but lack intelligent AI-assisted coding specifically trained on South African medical scheme tariffs, modifiers (BMI, physical status, provider type), and Specialist Payment Arrangements (SPAs). An AI engine trained on local coding rules and historical claim data could significantly improve accuracy and reduce denials.",
    priority: "critical",
  },
  {
    id: "gap-3",
    title: "Denial Management & Appeal Automation",
    description:
      "South African platforms focus on claims submission but provide limited tools for managing medical scheme denials, appeals, and reconciliation. A specialized denial management module with appeal letter generation and tracking would help practices recover revenue from rejected claims.",
    priority: "high",
  },
  {
    id: "gap-4",
    title: "Open-Source Solutions for South Africa",
    description:
      "The South African market is dominated by commercial vendors. There are no significant open-source billing platforms tailored to South African healthcare requirements, creating an opportunity for community-driven solutions that could serve smaller practices and rural areas.",
    priority: "high",
  },
];

export const opportunities: Opportunity[] = [
  {
    id: "opp-1",
    title: "Mobile-First Theatre Capture for South Africa",
    description:
      "Develop a purpose-built mobile application optimized for South African theatre environments. The app should support rapid bedside capture of surgeon details, procedure codes, start/end times, and patient information. Include offline-first architecture for regions with unreliable connectivity, quick-select menus for common procedures, and voice-to-text for hands-free operation. Integrate with existing South African practice management systems via APIs.",
    keyFocus: [
      "Mobile-First Design",
      "Offline-First Architecture",
      "Theatre Workflow",
      "Connectivity Resilience",
      "Voice Input",
      "API Integration",
    ],
  },
  {
    id: "opp-2",
    title: "AI-Driven Coding Engine for SA Medical Schemes",
    description:
      "Build an intelligent coding engine specifically trained on South African medical scheme tariffs, coding rules, and modifiers. The system should learn from historical claim data to optimize code selection, automatically apply relevant modifiers (BMI, physical status, provider type), and support Specialist Payment Arrangements (SPAs). Integrate with optical recognition to extract data from patient stickers and clinical notes.",
    keyFocus: [
      "AI/ML",
      "South African Tariffs",
      "Modifier Application",
      "SPA Support",
      "Optical Recognition",
      "Claim Optimization",
    ],
  },
  {
    id: "opp-3",
    title: "Denial Management & Revenue Recovery Platform",
    description:
      "Create a specialized platform for managing medical scheme denials and appeals in the South African context. Features should include automated denial tracking, appeal letter generation based on medical scheme guidelines, claim resubmission workflows, and analytics on denial patterns by medical scheme. Integrate with existing billing systems to streamline the revenue recovery process.",
    keyFocus: [
      "Denial Tracking",
      "Appeal Automation",
      "Revenue Recovery",
      "Medical Scheme Rules",
      "Analytics",
      "Workflow Integration",
    ],
  },
  {
    id: "opp-4",
    title: "Open-Source Billing Platform for South Africa",
    description:
      "Develop an open-source medical billing platform tailored to South African healthcare requirements. The platform should support ICD-10 coding, local medical scheme tariffs, SARS compliance, and POPI Act requirements. Design it to be modular and extensible, allowing smaller practices and rural clinics to adopt and customize it. Create comprehensive documentation and community support.",
    keyFocus: [
      "Open-Source",
      "South African Compliance",
      "Modular Architecture",
      "Community-Driven",
      "Documentation",
      "Accessibility",
    ],
  },
];

export const categoryLabels = {
  direct: "Direct Competitors (South African)",
  adjacent: "Adjacent Tools & Services",
  learning: "Learning Resources & Standards",
};

export const relevanceColors = {
  high: "bg-emerald-100 text-emerald-800 border-emerald-300",
  moderate: "bg-amber-100 text-amber-800 border-amber-300",
  low: "bg-gray-100 text-gray-800 border-gray-300",
};

export const readinessColors = {
  production: "bg-emerald-100 text-emerald-800",
  mvp: "bg-blue-100 text-blue-800",
  prototype: "bg-amber-100 text-amber-800",
};

export const readinessLabels = {
  production: "Production Ready",
  mvp: "MVP",
  prototype: "Prototype",
};
