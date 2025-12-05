import React, { useState, useMemo } from "react";

/* ------------------------------------------------------------------
   STATIC DOMAIN DATA – TRADES, STUDENTS, WORKFLOWS, ETC.
-------------------------------------------------------------------*/

const trades = [
  { name: "Electrical", category: "Core Trades", difficulty: "Intermediate" },
  { name: "Plumbing", category: "Core Trades", difficulty: "Intermediate" },
  {
    name: "HVAC (Heating, Ventilation & Air Conditioning)",
    category: "Mechanical",
    difficulty: "Advanced",
  },
  { name: "Welding", category: "Metalwork", difficulty: "Advanced" },
  { name: "Carpentry", category: "Construction", difficulty: "Beginner" },
  { name: "Roofing", category: "Construction", difficulty: "Intermediate" },
  {
    name: "Masonry & Concrete",
    category: "Construction",
    difficulty: "Intermediate",
  },
  {
    name: "Framing & Drywall",
    category: "Construction",
    difficulty: "Beginner",
  },
  {
    name: "Automotive Repair",
    category: "Transportation",
    difficulty: "Intermediate",
  },
  {
    name: "Diesel Mechanics",
    category: "Transportation",
    difficulty: "Advanced",
  },
  { name: "CNC Machining", category: "Manufacturing", difficulty: "Advanced" },
  {
    name: "Industrial Maintenance",
    category: "Manufacturing",
    difficulty: "Advanced",
  },
  {
    name: "Heavy Equipment Operation",
    category: "Heavy Industry",
    difficulty: "Intermediate",
  },
  {
    name: "Solar & Renewable Energy Installation",
    category: "Green Energy",
    difficulty: "Intermediate",
  },
  {
    name: "Wind Turbine Technician",
    category: "Green Energy",
    difficulty: "Advanced",
  },
  {
    name: "Fire Safety Systems",
    category: "Safety & Compliance",
    difficulty: "Intermediate",
  },
  {
    name: "Elevator & Lift Systems",
    category: "Mechanical",
    difficulty: "Advanced",
  },
  {
    name: "Industrial Electrical Controls",
    category: "Core Trades",
    difficulty: "Advanced",
  },
  {
    name: "Smart Home & Low Voltage Systems",
    category: "Technology",
    difficulty: "Intermediate",
  },
  {
    name: "Building Inspection & Code Compliance",
    category: "Professional Services",
    difficulty: "Advanced",
  },
];

const programs = [
  {
    name: "Core Electrical Foundations",
    trades: [
      "Electrical",
      "Industrial Electrical Controls",
      "Fire Safety Systems",
    ],
    duration: "9 months",
    mode: "Hybrid",
    cohorts: 6,
    aiCoverage: "Tutor + Simulation + Assessment",
  },
  {
    name: "Construction & Roofing Master Path",
    trades: ["Carpentry", "Roofing", "Framing & Drywall", "Masonry & Concrete"],
    duration: "12 months",
    mode: "On-site + Remote Theory",
    cohorts: 4,
    aiCoverage: "Simulation-heavy with safety coaching",
  },
  {
    name: "HVAC & Refrigeration Pro Track",
    trades: [
      "HVAC (Heating, Ventilation & Air Conditioning)",
      "Industrial Maintenance",
    ],
    duration: "10 months",
    mode: "Hybrid",
    cohorts: 5,
    aiCoverage: "Diagnostics, troubleshooting, and code checks",
  },
  {
    name: "Advanced Welding & CNC Fabrication",
    trades: ["Welding", "CNC Machining"],
    duration: "8 months",
    mode: "Lab-Intensive",
    cohorts: 3,
    aiCoverage: "Technique analysis, quality scoring, portfolio drills",
  },
  {
    name: "Green Energy Installer Pathway",
    trades: [
      "Solar & Renewable Energy Installation",
      "Wind Turbine Technician",
    ],
    duration: "7 months",
    mode: "Hybrid",
    cohorts: 3,
    aiCoverage: "Site planning, install simulation, compliance mapping",
  },
];

const statsSummary = {
  totalLayers: 16,
  totalModules: 612,
  totalWorkflows: 2870,
  totalNodes: 14320,
  activeStudents: 1280,
  activeTrades: trades.length,
  partnerEmployers: 140,
  monthlyRevenue: 185000,
  certificationsThisMonth: 94,
};

const liveSimulations = [
  {
    student: "Alex P.",
    trade: "Electrical",
    simulation: "Panel Lockout/Tagout Safety",
    status: "Running",
    started: "2 min ago",
    risk: "Low",
  },
  {
    student: "Maria C.",
    trade: "HVAC",
    simulation: "Commercial Rooftop Unit Diagnostics",
    status: "Running",
    started: "7 min ago",
    risk: "Medium",
  },
  {
    student: "Darnell R.",
    trade: "Welding",
    simulation: "MIG Fillet Weld – Vertical",
    status: "Review Required",
    started: "18 min ago",
    risk: "High",
  },
  {
    student: "Kim S.",
    trade: "Plumbing",
    simulation: "Slab Leak Isolation",
    status: "Completed",
    started: "24 min ago",
    risk: "Low",
  },
];

const cohorts = [
  {
    name: "Electrical Cohort E-2025-A",
    tradeCluster: "Electrical / Controls",
    attendance: 92,
    mastery: 81,
    risk: 8,
  },
  {
    name: "HVAC Cohort H-2025-B",
    tradeCluster: "HVAC / Mechanical",
    attendance: 87,
    mastery: 78,
    risk: 14,
  },
  {
    name: "Construction Cohort C-2025-A",
    tradeCluster: "Construction / Roofing",
    attendance: 79,
    mastery: 72,
    risk: 23,
  },
  {
    name: "Welding Cohort W-2025-A",
    tradeCluster: "Welding / Fabrication",
    attendance: 90,
    mastery: 85,
    risk: 6,
  },
];

const funnelStats = {
  leads: 420,
  contacted: 280,
  qualified: 160,
  enrolled: 96,
  tuitionPaid: 82,
};

const workflows = [
  {
    id: "WF-L03-HVAC-001",
    name: "Commercial HVAC Diagnostic Simulation",
    layer: "L3 Simulation Engine",
    category: "HVAC",
    status: "Production",
    nodes: 24,
    description:
      "Guides apprentices through a full HVAC diagnostic cycle: symptom intake, sensor reading analysis, fault prediction, and remediation planning.",
    nodeChain: [
      "Context: Load Student + Unit Profile",
      "Sensor Stream Ingest",
      "Fault Pattern Classifier",
      "Safety Compliance Check",
      "Remediation Plan Generator",
      "Session Outcome Logger",
    ],
  },
  {
    id: "WF-L07-PLUMB-002",
    name: "Plumbing Leak-Triage Tutor Session",
    layer: "L7 AI Tutor Engine",
    category: "Plumbing",
    status: "Pilot",
    nodes: 15,
    description:
      "Real-time AI tutoring for diagnosing residential and light commercial leaks, including code-aligned recommendations and safety guidance.",
    nodeChain: [
      "Load Student Context",
      "Map Symptom to Fixture",
      "Dynamic Question Tree Builder",
      "LLM Tutor Turn Node",
      "Follow-up Drill Generator",
      "Tutor Session Logger",
    ],
  },
  {
    id: "WF-L08-ANLYT-001",
    name: "Cohort Skill Mastery Heatmap",
    layer: "L8 Analytics",
    category: "All Trades",
    status: "Production",
    nodes: 18,
    description:
      "Aggregates simulations, assessments, and attendance into a single mastery score and dropout risk per cohort.",
    nodeChain: [
      "Cohort Loader",
      "Score Aggregation Node",
      "Rubric Normalizer",
      "Risk Scoring Node",
      "Heatmap Generator",
      "Snapshot Persistence",
    ],
  },
  {
    id: "WF-L10-CERT-001",
    name: "Multi-Trade Certification Issuance",
    layer: "L10 Certification Engine",
    category: "Certification",
    status: "Production",
    nodes: 20,
    description:
      "Validates all requirements for certification, generates certificates, and updates partner placement portals.",
    nodeChain: [
      "Eligibility Rule Loader",
      "Completion Validator",
      "Safety Compliance Checker",
      "Certificate Renderer",
      "Partner Sync Node",
      "Audit Log Writer",
    ],
  },
  {
    id: "WF-L14-MKT-003",
    name: "Trade Lead Nurture Funnel",
    layer: "L14 Marketing & Funnels",
    category: "Leads & Enrollment",
    status: "Production",
    nodes: 12,
    description:
      "Automates lead nurture across multiple trades, with trade-specific messaging, reminders, and conversion tracking.",
    nodeChain: [
      "Lead Intake Node",
      "Trade Interest Classifier",
      "Email Sequence Orchestrator",
      "Reminder Scheduler",
      "Enrollment Conversion Tracker",
      "Pipeline Analytics Writer",
    ],
  },
];

const students = [
  {
    name: "Jesse Brown",
    trade: "Electrical",
    program: "Core Electrical Foundations",
    cohort: "Electrical Cohort E-2025-A",
    attendance: 96,
    mastery: 84,
    risk: "Low",
    certifications: 2,
    tuitionStatus: "On Track",
  },
  {
    name: "Maria Chavez",
    trade: "HVAC (Heating, Ventilation & Air Conditioning)",
    program: "HVAC & Refrigeration Pro Track",
    cohort: "HVAC Cohort H-2025-B",
    attendance: 88,
    mastery: 79,
    risk: "Medium",
    certifications: 1,
    tuitionStatus: "Payment Plan",
  },
  {
    name: "Leo Kim",
    trade: "Welding",
    program: "Advanced Welding & CNC Fabrication",
    cohort: "Welding Cohort W-2025-A",
    attendance: 91,
    mastery: 86,
    risk: "Low",
    certifications: 1,
    tuitionStatus: "Paid in Full",
  },
  {
    name: "Aisha Singh",
    trade: "Carpentry",
    program: "Construction & Roofing Master Path",
    cohort: "Construction Cohort C-2025-A",
    attendance: 77,
    mastery: 70,
    risk: "High",
    certifications: 0,
    tuitionStatus: "Behind",
  },
];

const instructors = [
  {
    name: "Daniel Ruiz",
    tradeCluster: "Electrical / Controls",
    activeCohorts: 2,
    students: 46,
    pendingReviews: 18,
    avgResponseTime: "1.5 hrs",
    aiAssistRatio: "72% of sessions AI-prepared",
  },
  {
    name: "Sarah Thompson",
    tradeCluster: "HVAC / Mechanical",
    activeCohorts: 2,
    students: 38,
    pendingReviews: 11,
    avgResponseTime: "2.1 hrs",
    aiAssistRatio: "64% of diagnostics auto-scored",
  },
  {
    name: "Miguel Santos",
    tradeCluster: "Construction / Roofing",
    activeCohorts: 3,
    students: 52,
    pendingReviews: 24,
    avgResponseTime: "3.2 hrs",
    aiAssistRatio: "58% AI-flagged safety issues",
  },
  {
    name: "Rachel Green",
    tradeCluster: "Welding / Fabrication",
    activeCohorts: 1,
    students: 22,
    pendingReviews: 7,
    avgResponseTime: "1.1 hrs",
    aiAssistRatio: "81% bead-quality pre-scored",
  },
];

const instructorMetrics = {
  totalInstructors: 24,
  avgStudentLoad: 46,
  avgResponseTime: "2.3 hrs",
  aiPreparedSessions: "69% of sessions pre-processed by AI",
};

const simulations = [
  {
    name: "Residential Panel Lockout/Tagout",
    trade: "Electrical",
    difficulty: "Intermediate",
    steps: 12,
    safetyCritical: true,
    completionRate: 94,
    avgScore: 88,
  },
  {
    name: "Rooftop Unit Refrigerant Charge",
    trade: "HVAC (Heating, Ventilation & Air Conditioning)",
    difficulty: "Advanced",
    steps: 18,
    safetyCritical: true,
    completionRate: 87,
    avgScore: 82,
  },
  {
    name: "MIG Fillet Weld – Vertical Up",
    trade: "Welding",
    difficulty: "Advanced",
    steps: 15,
    safetyCritical: true,
    completionRate: 81,
    avgScore: 84,
  },
  {
    name: "Slope Roof Tear-Off & Re-Sheet",
    trade: "Roofing",
    difficulty: "Intermediate",
    steps: 14,
    safetyCritical: true,
    completionRate: 89,
    avgScore: 80,
  },
  {
    name: "Solar Array String Wiring",
    trade: "Solar & Renewable Energy Installation",
    difficulty: "Intermediate",
    steps: 16,
    safetyCritical: true,
    completionRate: 92,
    avgScore: 86,
  },
];

const simulationStats = {
  totalSimulations: 145,
  avgSteps: 14,
  safetyCriticalPercent: 78,
  avgCompletionRate: 88,
};

const certifications = [
  {
    name: "Certified Residential Electrician – SkillForge",
    trades: ["Electrical"],
    requirements: "Completion of E-Track modules, 2 simulations, final exam",
    inProgress: 34,
    issued: 112,
  },
  {
    name: "Certified HVAC Technician – SkillForge",
    trades: ["HVAC (Heating, Ventilation & Air Conditioning)"],
    requirements: "HVAC program completion, leak test sim, code quiz",
    inProgress: 27,
    issued: 89,
  },
  {
    name: "Construction & Roofing Professional – SkillForge",
    trades: ["Carpentry", "Roofing"],
    requirements: "Multi-trade labs, OSHA safety module, supervisor signoff",
    inProgress: 19,
    issued: 64,
  },
];

const certificationStats = {
  totalTracks: 18,
  issuedLast12Months: 1240,
  avgPassRate: 86,
  autoIssuedPercent: 91,
};

const leads = [
  {
    name: "James Carter",
    tradeInterest: "Welding",
    source: "Meta Ads",
    status: "Qualified",
    region: "USA – Midwest",
  },
  {
    name: "Ana Rodriguez",
    tradeInterest: "Electrical",
    source: "Referral",
    status: "Contacted",
    region: "Mexico – North",
  },
  {
    name: "BuildRight Services",
    tradeInterest: "Construction & Roofing",
    source: "Website Form",
    status: "Enrolled",
    region: "USA – Southwest",
  },
  {
    name: "GreenFuture Solar",
    tradeInterest: "Solar & Renewable Energy Installation",
    source: "LinkedIn",
    status: "New",
    region: "EU – West",
  },
];

const leadStats = {
  avgResponseTime: "37 min",
  monthlyLeadVolume: 720,
  costPerLead: "$21.40",
  enrollmentRate: "23% lead → enrolled",
};

const modelProviders = [
  "OpenAI – Core reasoning, tutoring and curriculum generation",
  "Anthropic – Safety-first instructional models and policy alignment",
  "Local LLM Cluster – On-prem, trade-sensitive simulations",
  "Vision Models – Weld bead inspection, site imagery, equipment recognition",
];

const dataSources = [
  "SkillForge Curriculum Library – 80+ trade blueprints and lesson packs",
  "Code & Compliance Repository – NEC, IPC, IMC, OSHA-aligned structures",
  "Simulation Telemetry – HVAC, welding, CNC, and electrical practice logs",
  "Assessment Warehouse – Rubrics, scoring matrices, skill mastery history",
  "Lead & Enrollment Funnel – Marketing and admissions pipeline data",
];

const nodeTypes = [
  "Simulation Node – Executes step-by-step trade procedures",
  "Tutor Node – Generates turn-by-turn AI guidance",
  "Assessment Node – Scores performance using rubrics",
  "Compliance Node – Validates against safety and code rules",
  "Orchestration Node – Connects workflows, events, and APIs",
  "Analytics Node – Aggregates scores, risk, and mastery metrics",
  "Notification Node – Email, SMS, and in-portal alerts",
  "Integration Node – Bridges LMS, HRIS, and payment systems",
];

const workflowRuntimeStats = [
  {
    layer: "L3 Simulation Engine",
    workflows: 420,
    medianMs: 340,
    errorRate: "0.7%",
  },
  {
    layer: "L7 AI Tutor Engine",
    workflows: 360,
    medianMs: 820,
    errorRate: "0.9%",
  },
  {
    layer: "L8 Analytics",
    workflows: 210,
    medianMs: 640,
    errorRate: "0.4%",
  },
  {
    layer: "L10 Certification",
    workflows: 120,
    medianMs: 510,
    errorRate: "0.3%",
  },
  {
    layer: "L14 Marketing & Funnels",
    workflows: 180,
    medianMs: 290,
    errorRate: "0.5%",
  },
];

const attendanceAlerts = [
  {
    cohort: "Construction Cohort C-2025-A",
    reason: "Rolling 14-day attendance dropped below 80%",
    severity: "High",
  },
  {
    cohort: "HVAC Cohort H-2025-B",
    reason: "3 students missed 3 consecutive labs",
    severity: "Medium",
  },
  {
    cohort: "Electrical Cohort E-2025-A",
    reason: "Absences concentrated on night shift section",
    severity: "Medium",
  },
];

const integrationTargets = [
  {
    name: "Canvas / LMS",
    type: "Academic LMS",
    role: "Sync grades, cohorts, and enrollment rosters.",
  },
  {
    name: "Stripe / Payment Gateway",
    type: "Finance",
    role: "Process tuition, B2B contracts, and recurring plans.",
  },
  {
    name: "Workday / HRIS",
    type: "HR & Workforce",
    role: "Push job placement and apprenticeship completion data.",
  },
  {
    name: "Employer Partner Portals",
    type: "Placement",
    role: "Expose job-ready graduates and certification status.",
  },
];

/* ------------------------------------------------------------------
   LAYOUT COMPONENTS
-------------------------------------------------------------------*/

const TopBar = () => {
  return (
    <header className="sf-topbar">
      <div className="sf-topbar-left">
        <div className="sf-logo-badge">
          <span>SF</span>
        </div>
        <div>
          <div className="sf-product-title">SkillForge AI</div>
          <div className="sf-product-subtitle">
            AI Trade School · 16-Layer Enterprise Architecture
          </div>
        </div>
      </div>
      <div className="sf-topbar-right">
        <div className="sf-env-pill">Environment: CU · Production Pattern</div>
        <div className="sf-user-profile">
          <div className="sf-user-avatar">MR</div>
          <div className="sf-user-text">
            <span className="sf-user-name">Maria Robles</span>
            <span className="sf-user-role">Founder · Original IP Owner</span>
          </div>
        </div>
      </div>
    </header>
  );
};

const Sidebar = ({ currentPage, setCurrentPage }) => {
  const items = [
    { id: "dashboard", label: "Dashboard" },
    { id: "trades", label: "Trades & Programs" },
    { id: "students", label: "Students" },
    { id: "instructors", label: "Instructors" },
    { id: "simulations", label: "Simulations" },
    { id: "workflows", label: "AI Workflows" },
    { id: "curriculum", label: "Curriculum Builder" },
    { id: "certifications", label: "Certifications" },
    { id: "attendance", label: "Attendance" },
    { id: "leads", label: "Leads & Funnels" },
    { id: "integrations", label: "Integrations" },
    { id: "admin", label: "Admin & RBAC" },
    { id: "legal", label: "Legal & IP" },
  ];

  return (
    <aside className="sf-sidebar">
      <div className="sf-sidebar-section">
        <div className="sf-sidebar-heading">Navigation</div>
        <ul className="sf-sidebar-list">
          {items.map((item) => (
            <li
              key={item.id}
              className={
                currentPage === item.id
                  ? "sf-sidebar-item sf-sidebar-item-active"
                  : "sf-sidebar-item"
              }
              onClick={() => setCurrentPage(item.id)}
            >
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sf-sidebar-section sf-sidebar-meta">
        <div className="sf-sidebar-heading">Architecture Snapshot</div>
        <ul>
          <li>Layers: {statsSummary.totalLayers}</li>
          <li>Modules: {statsSummary.totalModules}</li>
          <li>Workflows: {statsSummary.totalWorkflows}</li>
          <li>Nodes: {statsSummary.totalNodes.toLocaleString()}</li>
        </ul>
      </div>
    </aside>
  );
};

const Footer = () => (
  <footer className="sf-footer">
    <div>
      © {new Date().getFullYear()} SkillForge AI · All Rights Reserved ·{" "}
      <strong>Original Creator & IP Owner: Maria Robles</strong>
    </div>
    <div className="sf-footer-sub">
      AI-First Trade School Platform · Enterprise Control UI · Clean IP
      Guarantee
    </div>
  </footer>
);

/* ------------------------------------------------------------------
   PAGE COMPONENTS
-------------------------------------------------------------------*/

// DASHBOARD
const DashboardPage = () => {
  const conversionRate =
    funnelStats.leads === 0
      ? 0
      : Math.round((funnelStats.enrolled / funnelStats.leads) * 100);

  return (
    <div className="sf-page">
      <section className="sf-page-header">
        <h1>Trade School Command Center</h1>
        <p>
          Real-time view across trades, simulations, cohorts, revenue, and AI
          workflows—designed for operators, CTOs, and investors.
        </p>
      </section>

      <section className="sf-kpi-grid">
        <div className="sf-kpi-card sf-kpi-primary">
          <div className="sf-kpi-label">Active Students</div>
          <div className="sf-kpi-value">{statsSummary.activeStudents}</div>
          <p className="sf-kpi-caption">
            Apprentices actively running SkillForge AI simulations, tutor
            sessions, and assessments.
          </p>
        </div>
        <div className="sf-kpi-card">
          <div className="sf-kpi-label">Active Trades</div>
          <div className="sf-kpi-value">{statsSummary.activeTrades}</div>
          <p className="sf-kpi-caption">
            Electrical, HVAC, roofing, welding, green energy, automotive, and
            more—fully templated.
          </p>
        </div>
        <div className="sf-kpi-card">
          <div className="sf-kpi-label">Monthly Revenue</div>
          <div className="sf-kpi-value">
            ${statsSummary.monthlyRevenue.toLocaleString()}
          </div>
          <p className="sf-kpi-caption">
            Tuition, B2B training contracts, and white-label licensing
            potential.
          </p>
        </div>
        <div className="sf-kpi-card">
          <div className="sf-kpi-label">Certifications This Month</div>
          <div className="sf-kpi-value">
            {statsSummary.certificationsThisMonth}
          </div>
          <p className="sf-kpi-caption">
            Automated certificate issuance via Layer 10 Certification Engine.
          </p>
        </div>
      </section>

      <section className="sf-dashboard-split">
        <div className="sf-card">
          <div className="sf-card-header">
            <h2>Live Simulation Activity</h2>
            <p>
              Who is in the lab right now? AI runs the simulation logic and
              scores in real time.
            </p>
          </div>
          <div className="sf-table-wrapper">
            <table className="sf-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Trade</th>
                  <th>Simulation</th>
                  <th>Status</th>
                  <th>Risk</th>
                  <th>Started</th>
                </tr>
              </thead>
              <tbody>
                {liveSimulations.map((s, idx) => (
                  <tr key={idx}>
                    <td>{s.student}</td>
                    <td>{s.trade}</td>
                    <td>{s.simulation}</td>
                    <td>
                      <span
                        className={`sf-pill sf-pill-${s.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {s.status}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`sf-pill sf-pill-risk-${s.risk.toLowerCase()}`}
                      >
                        {s.risk}
                      </span>
                    </td>
                    <td>{s.started}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="sf-card sf-funnel-card">
          <div className="sf-card-header">
            <h2>Lead & Enrollment Funnel</h2>
            <p>From first click to enrolled apprentice—fully automated.</p>
          </div>
          <div className="sf-funnel-steps">
            <div className="sf-funnel-step">
              <div className="sf-funnel-label">Leads</div>
              <div className="sf-funnel-value">{funnelStats.leads}</div>
            </div>
            <div className="sf-funnel-step">
              <div className="sf-funnel-label">Contacted</div>
              <div className="sf-funnel-value">{funnelStats.contacted}</div>
            </div>
            <div className="sf-funnel-step">
              <div className="sf-funnel-label">Qualified</div>
              <div className="sf-funnel-value">{funnelStats.qualified}</div>
            </div>
            <div className="sf-funnel-step">
              <div className="sf-funnel-label">Enrolled</div>
              <div className="sf-funnel-value">{funnelStats.enrolled}</div>
            </div>
            <div className="sf-funnel-step">
              <div className="sf-funnel-label">Tuition Paid</div>
              <div className="sf-funnel-value">{funnelStats.tuitionPaid}</div>
            </div>
          </div>
          <div className="sf-funnel-conversion">
            Overall funnel conversion: <strong>{conversionRate}%</strong> from
            lead → enrolled.
          </div>
        </div>
      </section>

      <section className="sf-dashboard-split">
        <div className="sf-card">
          <div className="sf-card-header">
            <h2>Cohort Health Heatmap</h2>
            <p>
              Attendance, skill mastery, and dropout risk for live cohorts—
              perfect for investor demos.
            </p>
          </div>
          <div className="sf-cohort-grid">
            {cohorts.map((c) => (
              <div key={c.name} className="sf-cohort-card">
                <div className="sf-cohort-title">{c.name}</div>
                <div className="sf-cohort-sub">{c.tradeCluster}</div>
                <div className="sf-cohort-bars">
                  <div className="sf-bar-row">
                    <span>Attendance</span>
                    <div className="sf-bar">
                      <div
                        className="sf-bar-fill sf-bar-attendance"
                        style={{ width: `${c.attendance}%` }}
                      />
                    </div>
                    <span className="sf-bar-value">{c.attendance}%</span>
                  </div>
                  <div className="sf-bar-row">
                    <span>Mastery</span>
                    <div className="sf-bar">
                      <div
                        className="sf-bar-fill sf-bar-mastery"
                        style={{ width: `${c.mastery}%` }}
                      />
                    </div>
                    <span className="sf-bar-value">{c.mastery}%</span>
                  </div>
                  <div className="sf-bar-row">
                    <span>Risk</span>
                    <div className="sf-bar">
                      <div
                        className="sf-bar-fill sf-bar-risk"
                        style={{ width: `${c.risk}%` }}
                      />
                    </div>
                    <span className="sf-bar-value">{c.risk}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="sf-card">
          <div className="sf-card-header">
            <h2>Programs Snapshot</h2>
            <p>High-value multi-trade programs ready to commercialize.</p>
          </div>
          <ul className="sf-program-list">
            {programs.map((p) => (
              <li key={p.name} className="sf-program-item">
                <div className="sf-program-title">{p.name}</div>
                <div className="sf-program-meta">
                  <span>{p.duration}</span>
                  <span> · {p.mode}</span>
                  <span> · Cohorts: {p.cohorts}</span>
                </div>
                <div className="sf-program-trades">
                  Trades: {p.trades.join(", ")}
                </div>
                <div className="sf-program-coverage">
                  AI Coverage: {p.aiCoverage}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

// TRADES & PROGRAMS
const TradesPage = () => {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(trades.map((t) => t.category)))],
    []
  );
  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredTrades = trades.filter((t) => {
    const catOK = categoryFilter === "All" || t.category === categoryFilter;
    const diffOK =
      difficultyFilter === "All" || t.difficulty === difficultyFilter;
    return catOK && diffOK;
  });

  return (
    <div className="sf-page">
      <section className="sf-page-header">
        <h1>Trades & Programs</h1>
        <p>
          SkillForge AI is engineered to support all major skilled trades—from
          electrical and HVAC to roofing, green energy, and inspection.
        </p>
      </section>

      <section className="sf-filter-bar">
        <div>
          <label className="sf-filter-label">Category</label>
          <select
            className="sf-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="sf-filter-label">Difficulty</label>
          <select
            className="sf-select"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
          >
            {difficulties.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="sf-filter-summary">
          Showing <strong>{filteredTrades.length}</strong> of{" "}
          <strong>{trades.length}</strong> trades.
        </div>
      </section>

      <section className="sf-trades-grid">
        {filteredTrades.map((t) => (
          <article key={t.name} className="sf-trade-card">
            <header className="sf-trade-header">
              <h2>{t.name}</h2>
              <span
                className={`sf-pill sf-pill-diff-${t.difficulty.toLowerCase()}`}
              >
                {t.difficulty}
              </span>
            </header>
            <div className="sf-trade-category">{t.category}</div>
            <p className="sf-trade-body">
              SkillForge AI auto-generates simulations, AI tutor paths, lesson
              plans, and assessments for this trade—aligned to safety codes,
              certification outcomes, and real employer expectations.
            </p>
            <footer className="sf-trade-footer">
              <button className="sf-secondary-btn">
                View Example Curriculum
              </button>
              <button className="sf-outline-btn">Show Simulation Bundle</button>
            </footer>
          </article>
        ))}
      </section>
    </div>
  );
};

// STUDENTS
const StudentsPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Students</h1>
      <p>
        Central view of apprentices across every trade, with attendance, mastery
        and financial status in one place.
      </p>
    </section>

    <section className="sf-card">
      <div className="sf-card-header">
        <h2>Student Roster</h2>
        <p>Representative student data for SkillForge AI&apos;s SIS layer.</p>
      </div>
      <div className="sf-table-wrapper">
        <table className="sf-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Trade</th>
              <th>Program</th>
              <th>Cohort</th>
              <th>Attendance</th>
              <th>Mastery</th>
              <th>Risk</th>
              <th>Certs</th>
              <th>Tuition</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.name}>
                <td>{s.name}</td>
                <td>{s.trade}</td>
                <td>{s.program}</td>
                <td>{s.cohort}</td>
                <td>{s.attendance}%</td>
                <td>{s.mastery}%</td>
                <td>
                  <span
                    className={`sf-pill sf-pill-risk-${s.risk.toLowerCase()}`}
                  >
                    {s.risk}
                  </span>
                </td>
                <td>{s.certifications}</td>
                <td>{s.tuitionStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  </div>
);

// INSTRUCTORS
const InstructorsPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Instructors</h1>
      <p>
        Instructor load, AI assistance, and review queues—showing exactly how
        SkillForge AI amplifies human experts instead of replacing them.
      </p>
    </section>

    <section className="sf-kpi-grid">
      <div className="sf-kpi-card sf-kpi-primary">
        <div className="sf-kpi-label">Total Instructors</div>
        <div className="sf-kpi-value">{instructorMetrics.totalInstructors}</div>
        <p className="sf-kpi-caption">
          Skilled trade professionals teaching through AI-enhanced workflows.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Avg Student Load</div>
        <div className="sf-kpi-value">{instructorMetrics.avgStudentLoad}</div>
        <p className="sf-kpi-caption">
          Balanced cohorts to prevent burnout and keep instruction personal.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Avg Response Time</div>
        <div className="sf-kpi-value">{instructorMetrics.avgResponseTime}</div>
        <p className="sf-kpi-caption">
          Instructor follow-up time with AI-prepared context and suggestions.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">AI-Prepared Sessions</div>
        <div className="sf-kpi-value">
          {instructorMetrics.aiPreparedSessions}
        </div>
        <p className="sf-kpi-caption">
          Tutor engine pre-summarizes student history before each interaction.
        </p>
      </div>
    </section>

    <section className="sf-dashboard-split">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Instructor Load & AI Assist</h2>
          <p>
            Snapshot across trade clusters, pending reviews, and AI augmentation
            percentages.
          </p>
        </div>
        <div className="sf-table-wrapper">
          <table className="sf-table">
            <thead>
              <tr>
                <th>Instructor</th>
                <th>Trade Cluster</th>
                <th>Active Cohorts</th>
                <th>Students</th>
                <th>Pending Reviews</th>
                <th>Avg Response Time</th>
                <th>AI Assist</th>
              </tr>
            </thead>
            <tbody>
              {instructors.map((i) => (
                <tr key={i.name}>
                  <td>{i.name}</td>
                  <td>{i.tradeCluster}</td>
                  <td>{i.activeCohorts}</td>
                  <td>{i.students}</td>
                  <td>{i.pendingReviews}</td>
                  <td>{i.avgResponseTime}</td>
                  <td>{i.aiAssistRatio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>How SkillForge AI Supports Instructors</h2>
          <p>
            Layered support model that turns each instructor into a
            high-leverage coach.
          </p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>AI-prepared grading queues:</strong> simulations arrive with
            suggested scores and highlighted segments that need human review.
          </li>
          <li>
            <strong>Context packs for each student:</strong> prior attempts,
            risk alerts, and recent attendance compiled for one-click review.
          </li>
          <li>
            <strong>Automatic rubric alignment:</strong> AI ensures instructor
            feedback matches rubrics and certification requirements.
          </li>
          <li>
            <strong>Escalation routing:</strong> high-risk safety violations
            auto-route to senior instructors or admins.
          </li>
          <li>
            <strong>Instructor coaching analytics:</strong> response time,
            grading consistency, and student outcomes tracked over time.
          </li>
        </ul>
      </div>
    </section>
  </div>
);

// SIMULATIONS
const SimulationsPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Simulations</h1>
      <p>
        Layer 3 Simulation Engine turns dangerous, expensive, or complex trade
        tasks into repeatable digital practice, with built-in scoring and
        safety.
      </p>
    </section>

    <section className="sf-kpi-grid">
      <div className="sf-kpi-card sf-kpi-primary">
        <div className="sf-kpi-label">Total Simulation Scenarios</div>
        <div className="sf-kpi-value">{simulationStats.totalSimulations}</div>
        <p className="sf-kpi-caption">
          Trade-specific, step-by-step procedures ready to launch on day one.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Average Steps per Scenario</div>
        <div className="sf-kpi-value">{simulationStats.avgSteps}</div>
        <p className="sf-kpi-caption">
          Detailed, atomic actions suitable for safety and skills evaluation.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Safety-Critical Simulations</div>
        <div className="sf-kpi-value">
          {simulationStats.safetyCriticalPercent}%
        </div>
        <p className="sf-kpi-caption">
          Lockout/tagout, fall protection, welding safety, refrigerant handling.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Avg Completion Rate</div>
        <div className="sf-kpi-value">{simulationStats.avgCompletionRate}%</div>
        <p className="sf-kpi-caption">
          Designed to be challenging but achievable with real-world pacing.
        </p>
      </div>
    </section>

    <section className="sf-dashboard-split">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Flagship Simulation Library</h2>
          <p>
            A sample of the scenarios SkillForge AI can ship out-of-the-box for
            your buyers.
          </p>
        </div>
        <section className="sf-trades-grid">
          {simulations.map((sim) => (
            <div key={sim.name} className="sf-trade-card">
              <div className="sf-trade-header">
                <h2>{sim.name}</h2>
                <span
                  className={`sf-pill sf-pill-diff-${sim.difficulty.toLowerCase()}`}
                >
                  {sim.difficulty}
                </span>
              </div>
              <div className="sf-trade-category">{sim.trade}</div>
              <p className="sf-trade-body">
                Steps: {sim.steps} · Safety Critical:{" "}
                {sim.safetyCritical ? "Yes" : "No"}
              </p>
              <p className="sf-trade-body">
                Completion Rate: {sim.completionRate}% · Avg Score:{" "}
                {sim.avgScore}%
              </p>
              <div className="sf-trade-footer">
                <button className="sf-secondary-btn">Preview Node Chain</button>
                <button className="sf-outline-btn">
                  View Instructor Dashboard
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Simulation Telemetry</h2>
          <p>
            How each run feeds analytics, risk scoring, and curriculum
            improvement.
          </p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>Step-level analytics:</strong> which actions cause most
            failures, confusion, or safety violations.
          </li>
          <li>
            <strong>Trade-by-trade mastery:</strong> identify whether HVAC,
            welding, electrical, or roofing apprentices are ahead or behind.
          </li>
          <li>
            <strong>Lab utilization:</strong> digital labs track &quot;time in
            skill&quot; without needing a physical trainer in the room.
          </li>
          <li>
            <strong>Auto-remediation:</strong> repeated mistakes in a step
            dynamically spawn micro-lessons and tutor turns.
          </li>
          <li>
            <strong>Employer-grade reporting:</strong> export simulation logs
            and mastery data for employer partners and auditors.
          </li>
        </ul>
      </div>
    </section>
  </div>
);

// AI WORKFLOWS
const WorkflowsPage = () => {
  const [selectedId, setSelectedId] = useState(workflows[0].id);
  const selected = workflows.find((w) => w.id === selectedId);

  return (
    <div className="sf-page">
      <section className="sf-page-header">
        <h1>AI Workflows & Runtime Engine</h1>
        <p>
          2,870 workflows and 14,320 nodes orchestrating tutoring, simulations,
          analytics, marketing and governance across every trade.
        </p>
      </section>

      <section className="sf-dashboard-split">
        <div className="sf-card sf-workflows-list-card">
          <div className="sf-card-header">
            <h2>Key Workflows by Domain</h2>
            <p>Representative workflows from different architecture layers.</p>
          </div>
          <ul className="sf-workflow-list">
            {workflows.map((wf) => (
              <li
                key={wf.id}
                className={
                  wf.id === selectedId
                    ? "sf-workflow-item sf-workflow-item-active"
                    : "sf-workflow-item"
                }
                onClick={() => setSelectedId(wf.id)}
              >
                <div className="sf-workflow-name">{wf.name}</div>
                <div className="sf-workflow-meta">
                  <span>{wf.layer}</span>
                  <span> · {wf.category}</span>
                  <span> · Nodes: {wf.nodes}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {selected && (
          <div className="sf-card sf-workflows-detail-card">
            <div className="sf-card-header">
              <h2>Workflow Details</h2>
              <p>
                How this workflow coordinates individual nodes inside the
                SkillForge AI runtime.
              </p>
            </div>

            <div className="sf-detail-grid">
              <div className="sf-detail-item">
                <h3>Workflow ID</h3>
                <p>{selected.id}</p>
              </div>
              <div className="sf-detail-item">
                <h3>Layer</h3>
                <p>{selected.layer}</p>
              </div>
              <div className="sf-detail-item">
                <h3>Category</h3>
                <p>{selected.category}</p>
              </div>
              <div className="sf-detail-item">
                <h3>Status</h3>
                <p>{selected.status}</p>
              </div>
              <div className="sf-detail-item">
                <h3>Nodes</h3>
                <p>{selected.nodes}</p>
              </div>
              <div className="sf-detail-item">
                <h3>Runtime Role</h3>
                <p>Orchestrates domain logic for this trade operation.</p>
              </div>
            </div>

            <div className="sf-detail-block">
              <h3>Description</h3>
              <p>{selected.description}</p>
            </div>

            <div className="sf-detail-block">
              <h3>Node Chain</h3>
              <p className="sf-node-chain">
                {selected.nodeChain.join("  →  ")}
              </p>
              <p className="sf-node-caption">
                Each node is a stateless, testable unit. Engineers can extend or
                replace nodes while preserving the overall workflow contract.
              </p>
            </div>

            <div className="sf-detail-block">
              <h3>Engine Guarantees</h3>
              <p className="sf-node-caption">
                The SkillForge workflow runtime is designed for:
              </p>
              <ul className="sf-layer-list">
                <li>
                  Deterministic sequencing of nodes with traceable audit logs.
                </li>
                <li>
                  Separation of I/O from pure calculation nodes for easier
                  testing.
                </li>
                <li>
                  Pluggable AI model calls that can be swapped without changing
                  workflow contracts.
                </li>
                <li>
                  Layer-aware routing so each workflow is bound to a
                  domain-specific responsibility.
                </li>
              </ul>
            </div>

            <div className="sf-detail-actions">
              <button
                className="sf-primary-btn"
                onClick={() =>
                  alert(
                    `Simulating workflow:\n\n${selected.name}\n\nIn production, this would trigger the SkillForge AI runtime.`
                  )
                }
              >
                Run Simulation
              </button>
              <button className="sf-outline-btn">
                Export Workflow Definition
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="sf-card" style={{ marginTop: "1rem" }}>
        <div className="sf-card-header">
          <h2>Runtime Analytics</h2>
          <p>
            Workflows are not just configuration—they act as a measurable,
            observable compute fabric.
          </p>
        </div>
        <div className="sf-table-wrapper">
          <table className="sf-table">
            <thead>
              <tr>
                <th>Layer</th>
                <th>Workflows</th>
                <th>Median Exec Time (ms)</th>
                <th>Error Rate</th>
              </tr>
            </thead>
            <tbody>
              {workflowRuntimeStats.map((r) => (
                <tr key={r.layer}>
                  <td>{r.layer}</td>
                  <td>{r.workflows}</td>
                  <td>{r.medianMs}</td>
                  <td>{r.errorRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

// CURRICULUM
const CurriculumPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Curriculum Builder</h1>
      <p>
        Layer 9 & 13: AI-generated lessons, quizzes, simulations, and
        certification-blueprint content for any trade.
      </p>
    </section>

    <section className="sf-dashboard-split">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Blueprint-Driven Curriculum Engine</h2>
          <p>
            Every trade is represented as a blueprint: AI can create entire
            programs in minutes instead of months.
          </p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>Trade Profiles:</strong> wiring diagrams, load calculations,
            airflow, pitch, weld types, torque specs, pressure ranges and more.
          </li>
          <li>
            <strong>Lesson Templates:</strong> theory blocks, safety emphasis,
            step-by-step lab instructions, printable checklists.
          </li>
          <li>
            <strong>Assessment Blocks:</strong> quizzes, performance-based
            rubrics, scenario-based troubleshooting, oral exam prompts.
          </li>
          <li>
            <strong>Simulation Hooks:</strong> each lesson can link to one or
            more simulations and share scoring logic.
          </li>
          <li>
            <strong>Certification Mapping:</strong> trade outcomes mapped to
            certification requirements and employer expectations.
          </li>
        </ul>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Example Generated Curriculum – Electrical Foundations</h2>
          <p>
            A concrete example of what an AI-generated SkillForge program looks
            like.
          </p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>Module 1: Safety & Fundamentals</strong>
            <br />
            PPE, lockout/tagout, voltage vs current vs resistance, basic
            terminology, OSHA alignment.
          </li>
          <li>
            <strong>Module 2: Circuit Theory & Diagrams</strong>
            <br />
            Series and parallel circuits, panel schedules, branch circuits,
            reading and redlining plans.
          </li>
          <li>
            <strong>Module 3: Residential Wiring Practices</strong>
            <br />
            Receptacle wiring, lighting circuits, kitchen and bathroom codes,
            GFCI/AFCI.
          </li>
          <li>
            <strong>Module 4: Troubleshooting & Diagnostics</strong>
            <br />
            Common faults, multi-meter usage, systematic isolation, simulation
            tie-ins to real failures.
          </li>
          <li>
            <strong>Module 5: Inspection & Job-Ready Skills</strong>
            <br />
            Close-out checklists, documenting work, interacting with inspectors,
            employer-ready habits.
          </li>
        </ul>
      </div>
    </section>
  </div>
);

// CERTIFICATIONS
const CertificationsPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Certifications</h1>
      <p>
        Multi-trade certification engine that automatically validates
        requirements and issues industry-grade credentials.
      </p>
    </section>

    <section className="sf-kpi-grid">
      <div className="sf-kpi-card sf-kpi-primary">
        <div className="sf-kpi-label">Active Certification Tracks</div>
        <div className="sf-kpi-value">{certificationStats.totalTracks}</div>
        <p className="sf-kpi-caption">
          Standalone and multi-trade credentials mapped to real employer demand.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Certs Issued (Last 12 Months)</div>
        <div className="sf-kpi-value">
          {certificationStats.issuedLast12Months}
        </div>
        <p className="sf-kpi-caption">
          Proof that the system can operate at real-world scale.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Average Pass Rate</div>
        <div className="sf-kpi-value">{certificationStats.avgPassRate}%</div>
        <p className="sf-kpi-caption">
          Challenging but fair, tuned with feedback from instructors and
          employers.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Auto-Issued Certificates</div>
        <div className="sf-kpi-value">
          {certificationStats.autoIssuedPercent}%
        </div>
        <p className="sf-kpi-caption">
          Generated via Layer 10 rules engine and workflow orchestration.
        </p>
      </div>
    </section>

    <section className="sf-card">
      <div className="sf-card-header">
        <h2>Certification Catalog</h2>
        <p>Representative SkillForge AI certifications by trade.</p>
      </div>
      <div className="sf-table-wrapper">
        <table className="sf-table">
          <thead>
            <tr>
              <th>Certification</th>
              <th>Trades</th>
              <th>Requirements</th>
              <th>In Progress</th>
              <th>Issued</th>
            </tr>
          </thead>
          <tbody>
            {certifications.map((c) => (
              <tr key={c.name}>
                <td>{c.name}</td>
                <td>{c.trades.join(", ")}</td>
                <td>{c.requirements}</td>
                <td>{c.inProgress}</td>
                <td>{c.issued}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <section className="sf-card" style={{ marginTop: "1rem" }}>
      <div className="sf-card-header">
        <h2>Certification Pipeline</h2>
        <p>
          How a student moves from first login to verifiable, job-ready
          SkillForge credential.
        </p>
      </div>
      <ul className="sf-layer-list">
        <li>
          <strong>1. Enrollment & Trade Selection:</strong> student or employer
          chooses the pathway (electrical, HVAC, welding, etc.).
        </li>
        <li>
          <strong>2. Curriculum Completion:</strong> completion of mapped
          lessons, labs, and simulations tracked automatically.
        </li>
        <li>
          <strong>3. Assessment & Simulation Thresholds:</strong> rubric-backed
          scores must clear defined thresholds for each module.
        </li>
        <li>
          <strong>4. Safety & Compliance Signoff:</strong> safety-critical
          simulations and compliance nodes must pass without unresolved
          violations.
        </li>
        <li>
          <strong>5. Final Exam & Supervisor Review:</strong> optional human
          review step for high-stakes certifications.
        </li>
        <li>
          <strong>6. Certificate Generation & Logging:</strong> certificate
          rendered, stored, and exposed to employer portals; audit events
          written to Layer 16.
        </li>
      </ul>
    </section>
  </div>
);

// ATTENDANCE
const AttendancePage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Attendance</h1>
      <p>
        Attendance flows into risk scoring, cohort health, funding compliance,
        and certification eligibility.
      </p>
    </section>

    <section className="sf-dashboard-split">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Cohort-Level Attendance</h2>
          <p>Integrated with workflow engine for alerts and escalations.</p>
        </div>
        <div className="sf-table-wrapper">
          <table className="sf-table">
            <thead>
              <tr>
                <th>Cohort</th>
                <th>Trade Cluster</th>
                <th>Attendance</th>
                <th>Mastery</th>
                <th>Risk</th>
              </tr>
            </thead>
            <tbody>
              {cohorts.map((c) => (
                <tr key={c.name}>
                  <td>{c.name}</td>
                  <td>{c.tradeCluster}</td>
                  <td>{c.attendance}%</td>
                  <td>{c.mastery}%</td>
                  <td>{c.risk}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Attendance Alerts</h2>
          <p>
            When SkillForge AI sees early warning signs, it opens a loop with
            instructors and admins.
          </p>
        </div>
        <ul className="sf-layer-list">
          {attendanceAlerts.map((a) => (
            <li key={a.cohort}>
              <strong>{a.cohort}:</strong> {a.reason} (
              <span style={{ textTransform: "capitalize" }}>{a.severity}</span>{" "}
              severity)
            </li>
          ))}
        </ul>
        <p className="sf-legal-text" style={{ marginTop: "0.6rem" }}>
          Attendance events feed into Layer 12 (Student Success) and Layer 8
          (Analytics), generating risk scores, intervention suggestions, and
          compliance reporting for programs that are funded or accredited.
        </p>
      </div>
    </section>
  </div>
);

// LEADS & FUNNELS
const LeadsPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Leads & Funnels</h1>
      <p>
        Layer 14 Marketing & Funnels: treat SkillForge as its own admissions
        engine with CRM-grade intelligence.
      </p>
    </section>

    <section className="sf-kpi-grid">
      <div className="sf-kpi-card sf-kpi-primary">
        <div className="sf-kpi-label">Monthly Lead Volume</div>
        <div className="sf-kpi-value">
          {leadStats.monthlyLeadVolume.toLocaleString()}
        </div>
        <p className="sf-kpi-caption">
          Across paid campaigns, referrals, and partner pipelines.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Average Response Time</div>
        <div className="sf-kpi-value">{leadStats.avgResponseTime}</div>
        <p className="sf-kpi-caption">
          Automated sequences and counselor notifications keep this fast.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Cost per Lead</div>
        <div className="sf-kpi-value">{leadStats.costPerLead}</div>
        <p className="sf-kpi-caption">
          Optimized by trade, geography, and campaign type.
        </p>
      </div>
      <div className="sf-kpi-card">
        <div className="sf-kpi-label">Enrollment Rate</div>
        <div className="sf-kpi-value">{leadStats.enrollmentRate}</div>
        <p className="sf-kpi-caption">
          From raw inbound to fully enrolled, tuition-paying students.
        </p>
      </div>
    </section>

    <section className="sf-dashboard-split">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Lead Pipeline</h2>
          <p>
            Full-funnel view showing how SkillForge can act as your admissions
            control tower.
          </p>
        </div>
        <div className="sf-table-wrapper">
          <table className="sf-table">
            <thead>
              <tr>
                <th>Name / Org</th>
                <th>Trade Interest</th>
                <th>Source</th>
                <th>Status</th>
                <th>Region</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.name}>
                  <td>{l.name}</td>
                  <td>{l.tradeInterest}</td>
                  <td>{l.source}</td>
                  <td>{l.status}</td>
                  <td>{l.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Automation Playbook</h2>
          <p>
            Example of how an operator could set up SkillForge AI to run
            admissions on autopilot.
          </p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>Multi-channel capture:</strong> ads, referrals, web forms,
            employer pipelines feed into a unified lead object.
          </li>
          <li>
            <strong>Trade-aware messaging:</strong> welding vs HVAC vs solar
            each get different sequences and value propositions.
          </li>
          <li>
            <strong>Timed outreach:</strong> AI chooses optimal send windows by
            region and historical conversions.
          </li>
          <li>
            <strong>Rep handoff:</strong> when a lead crosses a score or
            threshold, it is auto-assigned to a counselor.
          </li>
          <li>
            <strong>Closed-loop tracking:</strong> when a student enrolls, the
            workflow attributes the conversion back to the original campaign.
          </li>
        </ul>
      </div>
    </section>
  </div>
);

// INTEGRATIONS
const IntegrationsPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Integrations</h1>
      <p>
        SkillForge AI is designed to plug into existing LMS, finance, HR, and
        employer ecosystems, instead of forcing a rip-and-replace.
      </p>
    </section>

    <section className="sf-dashboard-split">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Integration Surface</h2>
          <p>Representative integration targets for a buyer to expand into.</p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>LMS & SIS:</strong> Canvas, Moodle, or internal SIS via REST
            APIs plus webhooks for event-based sync.
          </li>
          <li>
            <strong>Payment Gateways:</strong> Stripe, PayPal, and regional
            processors for tuition, refunds, and B2B contracts.
          </li>
          <li>
            <strong>HR & Workforce Systems:</strong> HRIS platforms for job
            placement, apprenticeship hours, and compliance evidence.
          </li>
          <li>
            <strong>Employer Portals:</strong> direct placement dashboards for
            partner companies seeking specific trades and regions.
          </li>
          <li>
            <strong>Identity Providers:</strong> SSO/SAML/OIDC for multi-campus
            sign-on aligned with institutional identity policies.
          </li>
        </ul>

        <div className="sf-table-wrapper" style={{ marginTop: "0.7rem" }}>
          <table className="sf-table">
            <thead>
              <tr>
                <th>System</th>
                <th>Type</th>
                <th>Role in Ecosystem</th>
              </tr>
            </thead>
            <tbody>
              {integrationTargets.map((i) => (
                <tr key={i.name}>
                  <td>{i.name}</td>
                  <td>{i.type}</td>
                  <td>{i.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Multi-Tenant Deployment Layout</h2>
          <p>
            A typical buyer might run SkillForge as a multi-campus, multi-org
            control plane.
          </p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>Tenant boundary:</strong> each organization (school,
            training provider, employer) is isolated at the DB and auth layers.
          </li>
          <li>
            <strong>Shared core engine:</strong> workflows, nodes, and runtime
            are reused across tenants to keep maintenance low.
          </li>
          <li>
            <strong>Integration per tenant:</strong> each org can connect its
            own LMS, HRIS, and payment stack independently.
          </li>
          <li>
            <strong>Central observability:</strong> global admins can see
            runtime health, error rates, and usage across all tenants.
          </li>
          <li>
            <strong>Upsell ready:</strong> additional trades, modules, and
            features can be enabled on a tenant-by-tenant basis.
          </li>
        </ul>
      </div>
    </section>
  </div>
);

// ADMIN / RBAC
const AdminPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Admin & RBAC</h1>
      <p>
        Role-based access, tenant configuration, and platform governance for
        real schools, governments, and enterprise buyers.
      </p>
    </section>

    <section className="sf-dashboard-split">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Role Matrix</h2>
          <p>
            Example role definitions implemented in Layer 2 Identity & Access
            and mirrored in the UI.
          </p>
        </div>
        <div className="sf-table-wrapper">
          <table className="sf-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Can View</th>
                <th>Can Manage</th>
                <th>Restricted Areas</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Student</td>
                <td>Simulations, Tutor Sessions, Personal Progress</td>
                <td>Own schedule & profile</td>
                <td>Finance, global analytics, other students</td>
              </tr>
              <tr>
                <td>Instructor</td>
                <td>Cohorts, student performance, simulation runs</td>
                <td>Grades, feedback, curriculum adjustments</td>
                <td>Billing, global configuration</td>
              </tr>
              <tr>
                <td>Org Admin</td>
                <td>All org-level data, revenue, usage</td>
                <td>Users, trades, programs, integrations</td>
                <td>Other organizations in a multi-tenant setup</td>
              </tr>
              <tr>
                <td>Global Admin</td>
                <td>All tenants, system health, logs</td>
                <td>Platform configuration, safety policies</td>
                <td>—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Tenant & Governance Controls</h2>
          <p>
            What a sophisticated buyer can do from the SkillForge AI admin
            layers.
          </p>
        </div>
        <ul className="sf-layer-list">
          <li>
            <strong>Tenant configuration:</strong> define campuses, programs,
            and custom branding per organization.
          </li>
          <li>
            <strong>Feature flags:</strong> enable or disable trades, AI
            features, and integrations on a per-tenant basis.
          </li>
          <li>
            <strong>Policy enforcement:</strong> restrict AI tutor behavior for
            minors, regulated programs, or high-risk tasks.
          </li>
          <li>
            <strong>Audit & incident view:</strong> inspect student data access,
            escalations, and system-level overrides.
          </li>
          <li>
            <strong>API key management:</strong> control access for integrations
            and external automation safely.
          </li>
        </ul>
      </div>
    </section>
  </div>
);

// LEGAL & IP
const LegalPage = () => (
  <div className="sf-page">
    <section className="sf-page-header">
      <h1>Legal & IP Ownership</h1>
      <p>
        Clean IP, single-owner architecture created to pass technical and legal
        due diligence with confidence.
      </p>
    </section>

    <section className="sf-legal-grid">
      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Ownership Statement</h2>
          <p>Full ownership of architecture, code, workflows, and CU.</p>
        </div>
        <p className="sf-legal-text">
          <strong>SkillForge AI</strong> is a fully original AI-powered trade
          school platform. All source code, workflows, nodes, database schemas,
          documentation, and user interface components were created solely and
          exclusively by <strong>Maria Robles</strong>. No external developers,
          agencies, freelancers, or co-owners have contributed to this system.
        </p>
        <p className="sf-legal-text">
          Upon acquisition, the buyer receives{" "}
          <strong>100% ownership and transfer rights</strong> to the SkillForge
          AI platform, including this control UI, architectural blueprints, and
          all supporting assets, subject to agreed purchase terms.
        </p>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Clean IP Guarantee</h2>
          <p>Structured specifically for low-friction acquisition.</p>
        </div>
        <ul className="sf-legal-list">
          <li>No external contractors, no agencies, no shared IP.</li>
          <li>No GPL or restrictive licenses embedded in the core.</li>
          <li>No copy-paste from proprietary third-party codebases.</li>
          <li>
            All AI-generated components are original and belong entirely to the
            creator.
          </li>
          <li>
            Architecture intentionally separated into layers, modules,
            workflows, and nodes for audit review.
          </li>
        </ul>
      </div>

      <div className="sf-card">
        <div className="sf-card-header">
          <h2>Usage & Licensing Summary</h2>
          <p>High-level terms for buyer legal teams.</p>
        </div>
        <ul className="sf-legal-list">
          <li>
            Buyer may commercialize, white-label, or integrate SkillForge AI
            under any brand.
          </li>
          <li>
            Buyer may extend trades, AI models, workflows, and integrations
            without restriction.
          </li>
          <li>
            Original creator <strong>Maria Robles</strong> may remain credited
            as architect unless mutually waived in writing.
          </li>
          <li>
            All future operational, hosting, and compliance responsibilities
            pass to the buyer post-transfer.
          </li>
        </ul>
      </div>
    </section>
  </div>
);

/* ------------------------------------------------------------------
   ROOT APP
-------------------------------------------------------------------*/

const App = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");

  return (
    <div className="sf-shell">
      <TopBar />
      <div className="sf-main-layout">
        <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="sf-main-panel">
          {currentPage === "dashboard" && <DashboardPage />}
          {currentPage === "trades" && <TradesPage />}
          {currentPage === "students" && <StudentsPage />}
          {currentPage === "instructors" && <InstructorsPage />}
          {currentPage === "simulations" && <SimulationsPage />}
          {currentPage === "workflows" && <WorkflowsPage />}
          {currentPage === "curriculum" && <CurriculumPage />}
          {currentPage === "certifications" && <CertificationsPage />}
          {currentPage === "attendance" && <AttendancePage />}
          {currentPage === "leads" && <LeadsPage />}
          {currentPage === "integrations" && <IntegrationsPage />}
          {currentPage === "admin" && <AdminPage />}
          {currentPage === "legal" && <LegalPage />}
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default App;
