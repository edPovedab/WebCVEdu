// Centralized portfolio data for Eduardo Poveda Benavides
// Source: CV (Eduardo_Poveda_CV.pdf)

export const profile = {
  name: "Eduardo Poveda Benavides",
  firstName: "Eduardo",
  lastName: "Poveda Benavides",
  initials: "EP",
  roles: [
    "Accounts Payable Analyst",
    "Process Automation Engineer",
    "Data & SAP Specialist",
  ],
  tagline:
    "Bilingual Accounts Payable Analyst with 5+ years of experience in invoice processing, vendor master data management, and ERP operations. Building automation solutions that turn finance bottlenecks into measurable results — and currently transitioning into data & process automation engineering.",
  location: "San José, Costa Rica",
  email: "edupove24@gmail.com",
  phone: "+506 8819-0674",
  linkedin: "https://linkedin.com/in/eduardo-poveda-benavides",
  linkedinLabel: "linkedin.com/in/eduardo-poveda-benavides",
  availability: "Open to Data & Automation Engineering roles",
};

export const stats = [
  {
    value: "5+",
    label: "Years in AP & Finance Operations",
    description: "Across Roche and Accenture, supporting NORAM & EMEA regions.",
  },
  {
    value: "80%",
    label: "SAP Invoice Backlog Eliminated",
    description: "Self-initiated automation script cleared 7,000 invoices in one week.",
  },
  {
    value: "30%",
    label: "Process Time Reduced",
    description: "Automated Excel templates with Power Query adopted team-wide.",
  },
  {
    value: "2",
    label: "Languages — Full Professional",
    description: "Spanish (native) & English (B2 business fluency, written & spoken).",
  },
];

export const aboutParagraphs = [
  "I'm a bilingual finance-operations professional who learned that the best way to fix a repetitive process is to automate it. Over five years at Accenture and Roche, I've handled full-cycle accounts payable, vendor master data, and ERP operations across NORAM and EMEA — while quietly building the scripts and tools that made the team faster.",
  "My turning point came at Roche, where I wrote a SAP automation script that auto-posted invoices from the GEP portal and eliminated 80% of a 7,000-invoice backlog in a single week. I followed it with a Python QA tool that cross-references PDF invoice data against SAP FI reports, giving the team systematic visibility over posting accuracy for the first time.",
  "Today I'm completing my Bachelor's in Systems Engineering (74% done) and actively transitioning into data & process automation engineering — combining deep finance-domain knowledge with growing technical skills in Python, SQL, and cloud platforms.",
];

export const quickFacts = [
  { label: "Based in", value: "San José, Costa Rica" },
  { label: "Current role", value: "AP Analyst @ Roche" },
  { label: "Languages", value: "Spanish (native) · English (B2)" },
  { label: "Studying", value: "Systems Engineering (74%)" },
  { label: "Focus", value: "Automation · Data · SAP FI" },
  { label: "Availability", value: "Open to new opportunities" },
];

export type SkillCategory = {
  title: string;
  icon: string;
  highlight?: boolean;
  skills: { name: string; level?: "core" | "advanced" | "learning" }[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "ERP Systems",
    icon: "Building2",
    highlight: true,
    skills: [
      { name: "SAP FI Module", level: "core" },
      { name: "FB60 / FB08 / FB03", level: "advanced" },
      { name: "FBL1N / ME23N / MIRO", level: "advanced" },
      { name: "VIM", level: "advanced" },
      { name: "GEP Procurement Portal", level: "advanced" },
    ],
  },
  {
    title: "Programming & Automation",
    icon: "Code2",
    highlight: true,
    skills: [
      { name: "Python", level: "advanced" },
      { name: "Pandas", level: "advanced" },
      { name: "Data Extraction", level: "advanced" },
      { name: "SAP Scripting", level: "advanced" },
      { name: "SQL", level: "core" },
    ],
  },
  {
    title: "Data & Reporting",
    icon: "BarChart3",
    skills: [
      { name: "Excel Advanced", level: "core" },
      { name: "Power Query", level: "advanced" },
      { name: "Pivot Tables", level: "advanced" },
      { name: "Macros / VBA", level: "advanced" },
      { name: "Power BI", level: "learning" },
    ],
  },
  {
    title: "AP & Finance Operations",
    icon: "ReceiptText",
    skills: [
      { name: "Full-Cycle Accounts Payable", level: "core" },
      { name: "Three-Way Match", level: "core" },
      { name: "Vendor Master Data", level: "core" },
      { name: "Monthly Close & Reconciliation", level: "advanced" },
      { name: "Supplier Onboarding", level: "advanced" },
    ],
  },
  {
    title: "Methodologies",
    icon: "Workflow",
    skills: [
      { name: "Process Automation", level: "core" },
      { name: "Root Cause Analysis", level: "advanced" },
      { name: "Quality Assurance", level: "advanced" },
      { name: "Process Documentation", level: "advanced" },
      { name: "Cross-Functional Collaboration", level: "core" },
    ],
  },
  {
    title: "Productivity & Tools",
    icon: "Wrench",
    skills: [
      { name: "MS Office Suite", level: "core" },
      { name: "Outlook / Word / Teams", level: "core" },
      { name: "ERP Ticketing Systems", level: "advanced" },
      { name: "NORAM Multi-Country Ops", level: "advanced" },
    ],
  },
];

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  highlights: { text: string; metric?: string }[];
};

export const experiences: Experience[] = [
  {
    company: "Roche",
    role: "Accounts Payable Analyst",
    period: "Jan 2025 — Present",
    location: "San José, Costa Rica",
    current: true,
    summary:
      "Driving AP automation and invoice processing accuracy for regional NORAM operations on SAP FI.",
    highlights: [
      {
        text: "Developed a SAP automation script that auto-posted invoices from the GEP portal, reducing a 7,000-invoice backlog by 80% within one week.",
        metric: "80% backlog cleared",
      },
      {
        text: "Built a Python-based QA tool that cross-references PDF invoice data against SAP FI reports, enabling systematic monitoring of posting accuracy.",
        metric: "Custom QA tool",
      },
      {
        text: "Process and post invoices in SAP FI using three-way match (PO, GR, invoice), ensuring compliance with accounting policies and regulations.",
      },
      {
        text: "Resolve Goods Receipt rejections by analyzing Purchase Order mismatches, identifying root causes, and coordinating corrective actions with procurement and warehouse teams.",
      },
      {
        text: "Provide invoice troubleshooting and escalation support for regional teams across NORAM, collaborating cross-functionally with suppliers, finance, and procurement.",
      },
      {
        text: "Lead quality assurance initiative by extracting invoice data, generating accuracy reports, and identifying improvement opportunities in the AP process.",
      },
    ],
  },
  {
    company: "Accenture",
    role: "Procurement / Vendor Master Data Analyst",
    period: "Apr 2021 — Jan 2025",
    location: "San José, Costa Rica",
    summary:
      "Managed end-to-end vendor master data and refund workflows across global regions, and standardized team processes through automation.",
    highlights: [
      {
        text: "Managed end-to-end vendor master data lifecycle (creation, maintenance, modifications) across global regions following KL Group guidelines, ensuring data integrity and compliance.",
      },
      {
        text: "Designed and implemented automated Excel templates with Power Query and macros, reducing process management time by 30% and standardizing workflows across the team.",
        metric: "30% time saved",
      },
      {
        text: "Processed refund workflows using dummy forms, handling end-to-end refund request validation, credit/debit memo processing, and supporting documentation.",
      },
      {
        text: "Developed comprehensive process documentation and training materials for refunds, credits, and debits, serving as invoice processing trainer for new team members.",
        metric: "Team trainer",
      },
      {
        text: "Performed quality control and validation of banking, tax, and transactional documentation to ensure regulatory compliance.",
      },
      {
        text: "Managed task tickets, supported supplier onboarding, and executed quality assurance reviews across multi-country AP operations.",
      },
    ],
  },
];

export type Achievement = {
  metric: string;
  title: string;
  description: string;
  icon: string;
};

export const achievements: Achievement[] = [
  {
    metric: "80%",
    title: "Backlog Eliminated in One Week",
    description:
      "Reduced a 7,000-invoice SAP backlog by 80% through self-initiated automation scripting — no prior request from management.",
    icon: "TrendingDown",
  },
  {
    metric: "30%",
    title: "Process Time Saved Team-Wide",
    description:
      "Cut process management time at Accenture by designing automated Excel templates with Power Query adopted across the team.",
    icon: "Clock",
  },
  {
    metric: "1→0",
    title: "QA Tool Built From Scratch",
    description:
      "Created and deployed a Python QA monitoring tool to measure invoice posting accuracy across the AP team — filling a visibility gap.",
    icon: "ShieldCheck",
  },
  {
    metric: "Team",
    title: "Trainer & Standard-Setter",
    description:
      "Acted as invoice processing trainer at Accenture, developing standardized guides still used by the team today.",
    icon: "GraduationCap",
  },
];

export type Education = {
  institution: string;
  degree: string;
  period: string;
  location: string;
  status?: string;
  progress?: number;
};

export const education: Education[] = [
  {
    institution: "Universidad Fidélitas",
    degree: "Bachelor's Degree in Systems Engineering",
    period: "2022 — Present",
    location: "San José, Costa Rica",
    status: "In Progress",
    progress: 74,
  },
  {
    institution: "Universidad de Costa Rica",
    degree: "Business Administration",
    period: "Completed",
    location: "Puntarenas, Costa Rica",
    status: "Completed",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
