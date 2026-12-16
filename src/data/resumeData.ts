export type ProjectCategory = 'all' | 'ai-systems' | 'analytics' | 'robotics';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  stack: string[];
  year: string;
  summary: string;
  impactPoints: string[];
  visualType:
    | 'slicktrace'
    | 'vector'
    | 'copsight'
    | 'superstore'
    | 'blinkit'
    | 'ecommerce'
    | 'braking-hardware'
    | 'sih-webapp';
  featuredSpan?: boolean;
  repoUrl?: string;
  metrics: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  location: string;
  kind: 'Internship' | 'Workshop';
  highlight: string;
  details: string[];
  certificateUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  proficiency: number;
  items: string[];
  focus: string;
}

export interface ArsenalTool {
  id: string;
  name: string;
  code: string;
  role: string;
}

export type CertificationCategory =
  | 'all'
  | 'hackathons'
  | 'analytics'
  | 'engineering';

export type CertificateFileType = 'pdf' | 'image';

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  category: Exclude<CertificationCategory, 'all'>;
  certificateUrl?: string;
  certificateType?: CertificateFileType;
}

export const PROFILE = {
  fullName: 'Yadhusurya R',
  displayFirst: 'YADHUSURYA',
  displayLast: 'R',
  title: 'Computer Science Engineer',
  introHeadline: 'THE DATA ANALYST & SYSTEMS ENGINEER YOU NEED',
  subtitle: 'Data Analytics · Power BI · ROS Robotics · UI/UX Design',
  summary:
    'Computer Science Engineering student with hands-on skills in Data Analysis, UI/UX Design, and ROS backed by a strong programming foundation in C, C++, and Python. Experienced in delivering Power BI dashboards and data analytics solutions through two industry internships, and skilled at coordinating teams to take technical projects from concept to delivery.',
  phone: '+91 93639-17417',
  phoneHref: 'tel:+919363917417',
  email: 'yadhuofficial03@gmail.com',
  emailHref: 'mailto:yadhuofficial03@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/yadhusurya-r',
  linkedinLabel: 'linkedin.com/in/yadhusurya-r',
  githubUrl: 'https://github.com/Yadhusurya',
  githubLabel: 'github.com/Yadhusurya',
  location: 'Coimbatore, Tamil Nadu, India',
  spokenLanguages: ['Tamil', 'English'],
};

export const HERO_STATS = [
  {
    id: 'cgpa',
    value: '8.5',
    suffix: '/10',
    label: 'B.E. CSE Academic CGPA',
    context: 'Sri Ramakrishna Institute of Technology',
  },
  {
    id: 'projects',
    value: '08',
    suffix: '+',
    label: 'AI, BI & Robotics Systems Built',
    context: 'Digital Twins · Agentic AI · Power BI · ROS',
  },
  {
    id: 'certs',
    value: '37',
    suffix: '+',
    label: 'Certifications & Hackathons',
    context: 'Cisco · Oracle · Microsoft · IIT Bombay · NIT Trichy · Infosys',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'slicktrace-2',
    title: 'SLICKTRACE 2.0 — Forensic Maritime Digital Twin',
    shortTitle: 'SLICKTRACE 2.0',
    category: 'ai-systems',
    categoryLabel: 'Forensic Digital Twin',
    stack: [
      'Digital Twin',
      'Monte Carlo Simulation',
      'AIS/SAR Telemetry',
      'SHA-256',
    ],
    year: 'SIH 2026',
    summary:
      'Built a court-admissible maritime digital twin using Monte Carlo oil dispersion modeling and SHA-256 Merkle chain-of-custody envelopes for oil spill attribution.',
    impactPoints: [
      'Simulated probabilistic hydrocarbon drift trajectories via Monte Carlo oil dispersion modeling fused with live AIS/SAR maritime telemetry.',
      'Sealed evidentiary telemetry and simulation outputs inside tamper-evident SHA-256 Merkle chain-of-custody envelopes for court-admissible spill attribution.',
      'Unified satellite radar slick footprints with vessel track forensics to pinpoint high-probability source vessels.',
    ],
    visualType: 'slicktrace',
    repoUrl: 'https://github.com/vishnu7443/traceeX',
    metrics: [
      { label: 'Simulation', value: 'Monte Carlo' },
      { label: 'Telemetry', value: 'AIS / SAR' },
      { label: 'Integrity', value: 'SHA-256 Merkle' },
    ],
  },
  {
    id: 'vector-assurance',
    title: 'Vector — AI Decision Intelligence & Assurance Platform',
    shortTitle: 'Vector AI Assurance',
    category: 'ai-systems',
    categoryLabel: 'AI Decision Assurance',
    stack: [
      'FastAPI',
      'React.js',
      'Kubernetes',
      'Prometheus',
      'Scikit-learn',
      'PostgreSQL',
    ],
    year: 'NITT Hackathon 2026',
    summary:
      'Engineered a decision assurance layer that validates autonomous cloud actions via risk scoring, policy checks, and digital twin simulation before production execution.',
    impactPoints: [
      'Built a pre-execution assurance pipeline in FastAPI and Scikit-learn that evaluates autonomous Kubernetes actions with ML risk scoring and policy guardrails.',
      'Integrated Prometheus observability metrics and a digital twin sandbox to dry-run and verify cloud remediation actions prior to production rollout.',
      'Persisted decision lineage, simulation outcomes, and operator approvals in PostgreSQL with a React.js governance console.',
    ],
    visualType: 'vector',
    repoUrl: 'https://github.com/vishnu7443/vector_enhance',
    metrics: [
      { label: 'Guardrails', value: 'Risk & Policy' },
      { label: 'Orchestration', value: 'Kubernetes' },
      { label: 'Verification', value: 'Digital Twin' },
    ],
  },
  {
    id: 'ksp-copsight',
    title: 'KSP-CopSight — Agentic AI Police Operations Manager',
    shortTitle: 'KSP-CopSight',
    category: 'ai-systems',
    categoryLabel: 'Agentic AI & GIS',
    stack: [
      'FastAPI',
      'Multi-Agent AI',
      'React + TypeScript',
      'Leaflet GIS',
      'Docker',
    ],
    year: 'Datathon 2026',
    summary:
      'Developed a multi-agent police operations platform featuring natural-language spatial FIR querying, automated FIR summarization, and RBAC-protected audit logs.',
    impactPoints: [
      'Orchestrated specialized multi-agent AI workflows on FastAPI for natural-language spatial FIR querying and instant automated FIR summarization.',
      'Visualized live crime clusters, jurisdiction boundaries, and geo-filtered incident records on an interactive React + TypeScript Leaflet GIS map.',
      'Containerized the platform with Docker and enforced role-based access control (RBAC) with immutable audit logs for operational accountability.',
    ],
    visualType: 'copsight',
    repoUrl: 'https://github.com/vishnu7443/copSight',
    metrics: [
      { label: 'Intelligence', value: 'Multi-Agent AI' },
      { label: 'Spatial Engine', value: 'Leaflet GIS' },
      { label: 'Governance', value: 'RBAC & Audit' },
    ],
  },
  {
    id: 'global-superstore',
    title: 'Global Superstore Sales & Profit Performance Dashboard',
    shortTitle: 'Global Superstore BI',
    category: 'analytics',
    categoryLabel: 'Power BI Analytics',
    stack: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
    year: '2011–2014 Dataset',
    summary:
      'Interactive Power BI executive dashboard analyzing global retail operations across multi-year sales, profit growth, and customer segments.',
    impactPoints: [
      'Visualized 4-year retail trajectories (2011–2014) across global regions, product hierarchies, and profit margins.',
      'Built dynamic DAX KPIs for YoY growth, segment profitability, and discount sensitivity.',
      'Enabled interactive drill-through filtering for executive decision support across Consumer, Corporate, and Home Office tiers.',
    ],
    visualType: 'superstore',
    repoUrl: 'https://github.com/Yadhusurya/Global-Superstore-Dashboard_Power-BI',
    metrics: [
      { label: 'Time Horizon', value: '4 Years' },
      { label: 'Segments', value: '3 Core Tiers' },
      { label: 'Platform', value: 'Power BI' },
    ],
  },
  {
    id: 'blinkit-grocery',
    title: 'Blinkit Grocery Analytics & Sales Performance Dashboard',
    shortTitle: 'Blinkit Grocery Analytics',
    category: 'analytics',
    categoryLabel: 'Quick-Commerce BI',
    stack: ['Power BI', 'KPI Design', 'ETL', 'SQL'],
    year: 'Quick Commerce',
    summary:
      'Interactive Power BI analytics suite dissecting quick-commerce sales velocity, customer ratings, and inventory distribution across outlet tiers.',
    impactPoints: [
      'Analyzed outlet performance across Tier 1, Tier 2, and Tier 3 retail geographies and store footprints.',
      'Mapped product category mix, fat-content SKU breakdowns, and customer satisfaction ratings.',
      'Structured clean Power Query transformations for fast slice-and-dice inventory diagnostics.',
    ],
    visualType: 'blinkit',
    metrics: [
      { label: 'Location Scope', value: '3 Outlet Tiers' },
      { label: 'Focus', value: 'Sales & Ratings' },
      { label: 'Platform', value: 'Power BI' },
    ],
  },
  {
    id: 'ecommerce-executive',
    title: 'E-Commerce Executive Performance Analysis Dashboard',
    shortTitle: 'E-Commerce Executive BI',
    category: 'analytics',
    categoryLabel: 'Multi-Page Executive BI',
    stack: ['Power BI', 'DAX', 'Data Analysis', 'Excel'],
    year: 'Marketplace Analytics',
    summary:
      'Multi-page Power BI executive dashboard uncovering marketplace sales trends, delivery SLA performance, customer satisfaction, and payment behavior.',
    impactPoints: [
      'Architected multi-page executive views linking order fulfillment lead times with review scores.',
      'Tracked seller performance benchmarks, regional demand hotspots, and payment method shares.',
      'Synthesized operational bottlenecks into clear executive visual narratives.',
    ],
    visualType: 'ecommerce',
    repoUrl: 'https://github.com/Yadhusurya/E-commerce-Analysis_Hackathon_Report',
    metrics: [
      { label: 'Architecture', value: 'Multi-Page' },
      { label: 'Dimensions', value: 'Sellers & Geo' },
      { label: 'Focus', value: 'Delivery & CSAT' },
    ],
  },
  {
    id: 'autonomous-braking',
    title: 'Autonomous Braking System',
    shortTitle: 'Autonomous Braking Hardware',
    category: 'robotics',
    categoryLabel: 'Robotics & Embedded',
    stack: ['Arduino Mega', 'ROS', 'ESP32-CAM', 'Radar / IR Sensors'],
    year: 'Embedded Robotics',
    summary:
      'Arduino Mega-based advanced braking architecture combining radar, IR sensors, ROS messaging, and ESP32-CAM vision for real-time obstacle detection.',
    impactPoints: [
      'Fused short-range IR and radar proximity readings on Arduino Mega for rapid collision-threshold evaluation.',
      'Integrated ESP32-CAM visual telemetry and ROS communication nodes for real-time obstacle monitoring.',
      'Engineered automated braking actuation logic designed to minimize reaction latency.',
    ],
    visualType: 'braking-hardware',
    featuredSpan: true,
    metrics: [
      { label: 'Controller', value: 'Arduino Mega' },
      { label: 'Sensors', value: 'Radar + IR + Cam' },
      { label: 'Middleware', value: 'ROS' },
    ],
  },
  {
    id: 'sih-braking-webapp',
    title: 'Smart India Hackathon (SIH) — Autonomous Braking System Web App',
    shortTitle: 'SIH Autonomous Braking UI/UX',
    category: 'robotics',
    categoryLabel: 'UI/UX & IoT Systems',
    stack: ['UI/UX Design', 'IoT Telemetry', 'Embedded Systems', 'Prototyping'],
    year: 'Smart India Hackathon',
    summary:
      'End-to-end intuitive UI/UX interface designed for a Smart India Hackathon embedded IoT vehicle braking system, elevating usability and live safety clarity.',
    impactPoints: [
      'Crafted a high-contrast operator interface translating raw embedded sensor telemetry into immediate safety cues.',
      'Coordinated design-to-engineering handoff across hardware, IoT, and web interface workflows.',
      'Prioritized low-cognitive-load alert hierarchy and responsive control readability for real-time operation.',
    ],
    visualType: 'sih-webapp',
    featuredSpan: true,
    metrics: [
      { label: 'Event', value: 'SIH National' },
      { label: 'Role', value: 'End-to-End UI/UX' },
      { label: 'Domain', value: 'IoT & Safety' },
    ],
  },
];

export const EDUCATION = [
  {
    id: 'srit',
    institution: 'Sri Ramakrishna Institute of Technology',
    degree: 'Bachelor of Engineering in Computer Science Engineering',
    score: 'CGPA: 8.5 / 10.0',
    details: 'Coimbatore · Core focus in Data Analysis, Data Structures, Robotics (ROS), and UI/UX Design.',
  },
  {
    id: 'star-matric',
    institution: 'Star Matric Hr. Sec. School, Karur',
    degree: 'Higher Secondary Certification',
    score: 'HSC II: 87.6%',
    details: 'SSLC (2021–22): 83.2% · HSC I (2022–23): 81.3% · HSC II (2023–24): 87.6%',
  },
];

export const EXPERIENCE_AND_WORKSHOPS: ExperienceItem[] = [
  {
    id: 'technocovai',
    index: '01',
    role: 'Data Analytics Intern',
    organization: 'TechnoCovai Software Pvt. Ltd.',
    location: 'Coimbatore, Tamil Nadu',
    kind: 'Internship',
    highlight: 'Power BI operational analytics & executive stakeholder dashboards',
    details: [
      'Completed an intensive Data Analytics internship focused on data extraction, processing, and interpreting operational datasets in Power BI to drive business insights.',
      'Built data visualizations and interactive dashboards that identified key performance trends and market metrics for stakeholders.',
    ],
  },
  {
    id: 'placemantra',
    index: '02',
    role: 'Data Analytics Intern',
    organization: 'Placemantra',
    location: 'Remote',
    kind: 'Internship',
    highlight: 'Industrial data projects & commendation letter for performance',
    details: [
      'Demonstrated strong analytical and problem-solving skills across industrial data projects during the internship.',
      'Delivered quality work with sincere effort and commendable performance, earning a positive recommendation.',
    ],
    certificateUrl:
      '/assets/aistudio/INTERNSHIP_CERTIFICATE__Yadhusurya_R_4a1abd45.pdf',
  },
  {
    id: 'workshop-powerbi',
    index: '03',
    role: 'Power BI & Business Intelligence Workshop',
    organization: 'DV Analytics',
    location: 'Hands-On Workshop',
    kind: 'Workshop',
    highlight: 'Power Query ETL, DAX functions & real-time KPI design',
    details: [
      'Hands-on intensive session on Power Query ETL pipelines, custom DAX functions, and KPI dashboard architecture.',
      'Built skills in developing optimized, real-time business dashboards across Power BI Desktop and Power BI Service.',
    ],
    certificateUrl: '/assets/aistudio/DA_webinar_8d1f2c46.pdf',
  },
  {
    id: 'workshop-ros',
    index: '04',
    role: 'ROS 2 Robotics & Automation Workshop',
    organization: 'KKR Karthikesh Robotics',
    location: 'Hands-On Workshop · SRIT',
    kind: 'Workshop',
    highlight: '3-day hands-on ROS 2 robotics & automation applications',
    details: [
      'Gained practical hands-on experience in Robot Operating System 2 (ROS 2) architectures, sensor integration, and real-time automation workflows.',
    ],
    certificateUrl: '/assets/aistudio/KKR_robotics_workshop_83d4e77f.pdf',
  },
  {
    id: 'workshop-genai',
    index: '05',
    role: 'Learn and Practice Generative AI Tools',
    organization: 'SRIT · Blessed IT Solution & CSI',
    location: '12-Hour Workshop',
    kind: 'Workshop',
    highlight: 'AI-driven content creation & workflow automation',
    details: [
      'Completed a 12-hour hands-on workshop on Generative AI tools for content creation and productivity automation in association with Blessed IT Solution and CSI.',
    ],
    certificateUrl: '/assets/aistudio/generative_Ai_tools_workshop_9344cf1b.pdf',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    proficiency: 92,
    items: ['C', 'C++', 'Python'],
    focus: 'Algorithmic foundations, scripting & systems problem solving',
  },
  {
    id: 'data-bi',
    title: 'Data & Business Intelligence',
    proficiency: 95,
    items: ['Power BI', 'Microsoft Excel', 'SQL'],
    focus: 'Power Query ETL, DAX modeling & executive KPI dashboards',
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    proficiency: 88,
    items: ['Data Analysis', 'Data Structures', 'Graph Theory'],
    focus: 'Structured dataset diagnostics & algorithmic reasoning',
  },
  {
    id: 'robotics',
    title: 'Robotics & Embedded Systems',
    proficiency: 86,
    items: ['ROS', 'Arduino Mega', 'ESP32-CAM', 'Radar / IR'],
    focus: 'Sensor fusion, obstacle detection & real-time actuation',
  },
  {
    id: 'design-coord',
    title: 'UI/UX Design & Coordination',
    proficiency: 90,
    items: ['UI/UX Design', 'Team Coordination', 'Prototyping'],
    focus: 'Concept-to-delivery team leadership & intuitive IoT interfaces',
  },
  {
    id: 'spoken',
    title: 'Spoken Languages',
    proficiency: 96,
    items: ['Tamil', 'English'],
    focus: 'Multilingual technical presentation & cross-team communication',
  },
];

export const ARSENAL_TOOLS: ArsenalTool[] = [
  { id: 'powerbi', name: 'Power BI', code: 'BI', role: 'Executive Dashboards' },
  { id: 'python', name: 'Python', code: 'Py', role: 'Data & Automation' },
  { id: 'cpp', name: 'C / C++', code: 'C++', role: 'Core & Embedded' },
  { id: 'sql', name: 'SQL', code: 'SQL', role: 'Relational Queries' },
  { id: 'excel', name: 'Excel', code: 'XL', role: 'Analytics & Modeling' },
  { id: 'arduino', name: 'Arduino', code: 'ARD', role: 'Microcontrollers' },
  { id: 'uiux', name: 'UI / UX', code: 'UX', role: 'Interface Systems' },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'karnataka-police-datathon',
    title: 'Karnataka State Police Datathon 2026 Participation',
    issuer: 'Karnataka State Police (Government of Karnataka) · Hack2skill',
    year: '2026',
    category: 'hackathons',
    certificateUrl:
      '/assets/aistudio/Karnataka_State_Police_Datathon_895dc2e1.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'nit-trichy-hackathon',
    title: '36-Hour National Level Hackathon Participation',
    issuer: 'TATA Centre for AI & ML, NIT Tiruchirappalli (TCS Foundation)',
    year: '2026',
    category: 'hackathons',
    certificateUrl: '/assets/aistudio/NITT_hackathon_f9725b96.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'biothon',
    title: 'BIOTHON 2026 National Level Bio-Hackathon',
    issuer: 'Marwadi University & GSBTM (Gujarat)',
    year: '2026',
    category: 'hackathons',
    certificateUrl: '/assets/aistudio/Biothon__Gujarat__2abcad32.jpg',
    certificateType: 'image',
  },
  {
    id: 'da-hack',
    title: 'Data Analytics Hackathon 2026 Participation',
    issuer: 'Gradient Learnings',
    year: '2026',
    category: 'hackathons',
    certificateUrl:
      '/assets/aistudio/Data-Analytics-Hackathon-GRD-2026-CKRGVYMS_f205d55c.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'ai-defense',
    title: 'AI Defense Lab 2026 Hackathon Participation',
    issuer: 'Seattle Data, AI & Security Community',
    year: '2026',
    category: 'hackathons',
    certificateUrl: '/assets/aistudio/Settle_hackathon_2152fe61.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'hacknite',
    title: 'Hacknite 2026: Code Royale Participation',
    issuer: "Masters' Union & MLH (Haryana)",
    year: '2026',
    category: 'hackathons',
    certificateUrl: '/assets/aistudio/Hacknite_hackathon__Haryana__5b71e7a2.png',
    certificateType: 'image',
  },
  {
    id: 'data-forge',
    title: 'DataForge 2026 Hackathon Participation',
    issuer: 'Kharagpur Data Analytics Group (KDAG), IIT Kharagpur',
    year: '2026',
    category: 'hackathons',
    certificateUrl: '/assets/aistudio/DataForge_Certificate_d7a45e5e.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'smart-motion-hackathon',
    title: 'Smart Motion Hackathon 2.0 Participation',
    issuer: 'Chennai Institute of Technology (CIT) & Unstop',
    year: '2026',
    category: 'hackathons',
    certificateUrl: '/assets/aistudio/Smart_Motion_Hackathon_0cee4a42.jpg',
    certificateType: 'image',
  },
  {
    id: 'adobe-hack',
    title: 'Adobe University Hackathon 2026 Participation',
    issuer: 'Adobe & Unstop',
    year: '2026',
    category: 'hackathons',
    certificateUrl: '/assets/aistudio/Adobe_hackathon_b472b6a7.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'ms-fabric',
    title: 'Manage a Microsoft Fabric Environment',
    issuer: 'Microsoft Learn',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/Microsoft_fabric_c5961ebe.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'ms-pbi-prep',
    title: 'Prepare Data for Analysis with Power BI',
    issuer: 'Microsoft Learn',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/Power_BI_data_preparation_471becc8.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'guvi-ds',
    title: 'Data Science & Analytics Certification',
    issuer: 'GUVI HCL',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/Data_science_and_Analysis_0d34c60e.png',
    certificateType: 'image',
  },
  {
    id: 'infosys-pbi',
    title: 'Projects on Power BI Certification',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/Projects_on_Power_BI_f1f32fbc.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'simplilearn-pbi',
    title: 'Power BI for Beginners Certification',
    issuer: 'Simplilearn SkillUP (Powered by Microsoft)',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/Powe_BI_beginner_cd0cce25.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'placemantra-cert',
    title: 'Data Analytics Internship Certificate',
    issuer: 'Placemantra (MSME / AICTE)',
    year: '2025',
    category: 'analytics',
    certificateUrl:
      '/assets/aistudio/INTERNSHIP_CERTIFICATE__Yadhusurya_R_4a1abd45.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'dv-analytics-workshop',
    title: 'Power BI & Business Intelligence Workshop',
    issuer: 'DV Analytics',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/DA_webinar_8d1f2c46.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'brand-monk',
    title: 'Data Analytics Webinar Certification',
    issuer: 'Brand Monk Academy & NSDC',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/DA_webinar__1__ed0c44ae.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'matlab-stats',
    title: 'Statistics Onramp Certification',
    issuer: 'MathWorks Training Services (MATLAB)',
    year: '2025',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/matlab_statistics_onramp__6863629e.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'matlab-curve',
    title: 'Curve Fitting Onramp Certification',
    issuer: 'MathWorks Training Services (MATLAB)',
    year: '2026',
    category: 'analytics',
    certificateUrl: '/assets/aistudio/matlab_curve_02389147.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'cisco-packet-tracer',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy · Sri Ramakrishna Institute of Technology',
    year: '2026',
    category: 'engineering',
    certificateUrl:
      '/assets/aistudio/YADHUSURYA_R-2403713810421178_CISCO__1__2cfe5dbf.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'oracle-java',
    title: 'Java Certified Foundations Associate',
    issuer: 'Oracle University',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/Java_foundation_oracle_ec087cd8.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'srit-genai-workshop',
    title: 'Learn and Practice Generative AI Tools (12 Hours)',
    issuer: 'SRIT · Blessed IT Solution & CSI',
    year: '2025',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/generative_Ai_tools_workshop_9344cf1b.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'kkr-ros2-workshop',
    title: '3-Day Hands-on ROS 2 Robotics Workshop',
    issuer: 'Karthikesh Robotics (KKR) · SRIT',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/KKR_robotics_workshop_83d4e77f.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'infosys-ai',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/Ai_infosys_016ba291.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things (Elite)',
    issuer: 'NPTEL, IIT Kharagpur',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/NPTEL_java_foundation_e0a4d29c.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'nptel-entrepreneurship',
    title: 'Foundations of Entrepreneurship (Elite)',
    issuer: 'NPTEL, IIT Bombay',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/Foundation_of_Entrepreneurship_f5a45245.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'iitb-python',
    title: 'Python 3.4.3 Training Certification',
    issuer: 'Spoken Tutorial, IIT Bombay',
    year: '2025',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/Python_programming_09cecec7.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'iitb-c',
    title: 'C Programming Training Certification',
    issuer: 'Spoken Tutorial, IIT Bombay',
    year: '2025',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/C_programming_a42c0967.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'iitb-cpp',
    title: 'C++ Programming Training Certification',
    issuer: 'Spoken Tutorial, IIT Bombay',
    year: '2025',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/CPP_programming_b35f3dc6.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'alibaba-cloud',
    title: 'Apsara Clouder: Cloud Computing (DMS)',
    issuer: 'Alibaba Cloud Academy',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/Alibaba_cloud_yadhu_ded4740d.jpg',
    certificateType: 'image',
  },
  {
    id: 'algouniv-graph',
    title: 'Graph Theory Programming Camp',
    issuer: 'AlgoUniversity',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/AlgoUniversity_d93686ee.png',
    certificateType: 'image',
  },
  {
    id: 'infosys-java-methods',
    title: 'Java Certified Foundations Associate: Java Methods',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/yadhu_java_foundation__3__82f274bc.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'infosys-intro-java',
    title: 'Introduction to Java',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/yadhu_java_basics__2__dad86e8e.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'infosys-java-strings',
    title: 'Java Certified Foundations Associate: Java Strings',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/Java_Strings__2__d737b2c6.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'infosys-intro-python',
    title: 'Introduction to Python',
    issuer: 'Infosys Springboard',
    year: '2026',
    category: 'engineering',
    certificateUrl:
      '/assets/aistudio/9852f204-db9a-4852-80a6-2118540de02a_90a87e01.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'matlab-opt',
    title: 'Optimization Onramp Certification',
    issuer: 'MathWorks Training Services (MATLAB)',
    year: '2026',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/matlab_optimization_ef9aae5c.pdf',
    certificateType: 'pdf',
  },
  {
    id: 'matlab-onramp',
    title: 'MATLAB Onramp Certification',
    issuer: 'MathWorks Training Services (MATLAB)',
    year: '2024',
    category: 'engineering',
    certificateUrl: '/assets/aistudio/Matlab_onramp_112a359c.pdf',
    certificateType: 'pdf',
  },
];

export const ACHIEVEMENTS: string[] = [
  'Completed two Data Analytics internships (Placemantra, TechnoCovai Software) delivering Power BI-driven business insights.',
  'Developed an interactive Global Superstore Sales & Profit Performance Dashboard using Power BI to visualize retail trends and customer segments.',
  'Designed end-to-end UI/UX for a Smart India Hackathon (SIH) embedded systems and IoT project.',
  'Completed 37+ technical certifications, hands-on workshops, and national/global hackathons across programming, networking, analytics, cloud, and AI.',
];
