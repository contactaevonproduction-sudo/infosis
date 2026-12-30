export const PORTRAITS = {
  main: '/assets/aistudio/file_00000000fee09208b28b271d70cba58f_2a08c866.png',
  profile: '/assets/aistudio/file_000000004f949211981dd3896780c9e3_7253faf8.png',
  laptopSide: '/assets/aistudio/file_0000000014989208a2bea9598b67e255_71585ede.png',
  laptopCenter: '/assets/aistudio/file_00000000243c9208a06d20df678f9d3d_84bd56dc.png',
  contact: '/assets/aistudio/file_000000004f949211981dd3896780c9e3_7253faf8.png',
} as const;

export interface HeroBeat {
  id: string;
  kicker: string;
  line1: string;
  line2Prefix: string;
  scriptWord: string;
  description: string;
  image: string;
  imageClass: string;
  ctaLabel?: string;
  bloomPosition: string;
  textAlign: 'left' | 'right';
}

export const HERO_BEATS: HeroBeat[] = [
  {
    id: 'beat-1',
    kicker: 'INFOSIS · SOFTWARE, WEB, APP & SAAS AGENCY',
    line1: "We don't just write code.",
    line2Prefix: 'We build',
    scriptWord: 'products',
    description:
      'Custom business websites, e-commerce platforms, Android & iOS mobile apps, POS software, and SaaS built by Infosis for Assam & India.',
    image: PORTRAITS.main,
    imageClass: 'object-cover object-[center_18%]',
    ctaLabel: 'Start Your Project',
    bloomPosition: 'left-[58%] top-[34%]',
    textAlign: 'left',
  },
  {
    id: 'beat-2',
    kicker: 'THE ARCHITECTURE',
    line1: 'Turn business ideas',
    line2Prefix: 'into real',
    scriptWord: 'software.',
    description:
      'A static template only fills a screen. Engineering thoughtful workflows, clean APIs, and responsive UI turns ideas into products people rely on daily.',
    image: PORTRAITS.profile,
    imageClass: 'object-cover object-[center_18%]',
    bloomPosition: 'left-[72%] top-[32%]',
    textAlign: 'right',
  },
  {
    id: 'beat-3',
    kicker: 'THE PLATFORMS',
    line1: 'From web apps to',
    line2Prefix: '',
    scriptWord: 'mobile & SaaS.',
    description:
      'Build fast websites, launch Android and iOS applications, or deploy cloud SaaS dashboards and admin panels from one dedicated engineering partner.',
    image: PORTRAITS.laptopSide,
    imageClass: 'object-cover object-[center_18%]',
    bloomPosition: 'left-[48%] top-[30%]',
    textAlign: 'left',
  },
  {
    id: 'beat-4',
    kicker: 'THE DELIVERY',
    line1: 'Where every build',
    line2Prefix: '',
    scriptWord: 'ships.',
    description:
      'Structured sprints from discovery and UI/UX design through development, testing, deployment, and long-term maintenance.',
    image: PORTRAITS.laptopCenter,
    imageClass: 'object-cover object-[center_18%]',
    bloomPosition: 'left-[50%] top-[32%]',
    textAlign: 'right',
  },
];

export interface MetricItem {
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
  description: string;
}

// Honest capability-scope figures (no fabricated client counts or revenue claims)
export const METRICS: MetricItem[] = [
  {
    value: 12,
    suffix: '+',
    label: 'Software & IT capabilities',
    description:
      'Website development, Android & iOS apps, e-commerce, SaaS products, POS billing, food delivery apps, BMS, UI/UX, AI apps, and admin panels.',
  },
  {
    value: 3,
    suffix: ' Tracks',
    label: 'Dedicated build packages',
    description:
      'Clear, modular tiers across Website Development, App Development, and SaaS Development with editable pricing and defined deliverables.',
  },
  {
    value: 7,
    suffix: ' Steps',
    label: 'Structured development lifecycle',
    description:
      'Discovery, Planning, UI/UX Design, Development, Testing, Deployment, and Maintenance designed for predictable software releases.',
  },
];

export interface CampaignSlide {
  id: string;
  platform: 'meta' | 'google';
  eyebrow: string;
  metric: string;
  metricLabel: string;
  summary: string;
  caption: string;
  tableTitle: string;
  period: string;
  chartLabel: string;
  highlights: { label: string; value: string; delta: string }[];
  rows: {
    name: string;
    spend: string;
    purchases: string;
    value: string;
    roas: string;
    cpa: string;
  }[];
  sparkline: number[];
}

// Software development project showcase keeping the exact interactive card & chart structure
export const CAMPAIGN_SLIDES: CampaignSlide[] = [
  {
    id: 'web-1',
    platform: 'meta',
    eyebrow: 'E-COMMERCE APPLICATIONS',
    metric: '4',
    metricLabel: 'integrated storefront modules',
    summary:
      'Full-stack e-commerce website and mobile storefront architecture with catalog management, checkout, order tracking, and admin dashboard.',
    caption: 'E-commerce Website & Application Blueprint',
    tableTitle: 'INFOSIS · E-commerce Storefront & Admin Suite',
    period: 'Typical Build · 4–6 Weeks',
    chartLabel: 'Sprint Completion Progress (%)',
    highlights: [
      { label: 'Frontend', value: 'Web + App', delta: 'Responsive' },
      { label: 'Checkout', value: 'Payment Ready', delta: 'UPI & Cards' },
      { label: 'Inventory', value: 'Live Sync', delta: 'Multi-SKU' },
      { label: 'Admin', value: 'Role-Based', delta: 'Full Panel' },
    ],
    rows: [
      { name: 'Storefront & Product Catalog', spend: 'Week 1–2', purchases: 'UI/UX', value: 'Responsive', roas: 'Web / App', cpa: 'Done' },
      { name: 'Cart, Coupons & Checkout Flow', spend: 'Week 3', purchases: 'API', value: 'Encrypted', roas: 'Gateway', cpa: 'Done' },
      { name: 'Order & Inventory Sync Engine', spend: 'Week 4', purchases: 'Backend', value: 'Real-Time', roas: 'Cloud DB', cpa: 'Done' },
      { name: 'Merchant Admin & Reports Panel', spend: 'Week 5–6', purchases: 'Dashboard', value: 'Role-Based', roas: 'Analytics', cpa: 'Done' },
    ],
    sparkline: [14, 28, 46, 62, 78, 91, 100],
  },
  {
    id: 'web-2',
    platform: 'meta',
    eyebrow: 'POS SYSTEMS & BUSINESS WEBSITES',
    metric: '5',
    metricLabel: 'core retail billing modules',
    summary:
      'Fast desktop and web POS & billing software tailored for retail stores and restaurants with GST invoicing, stock control, and daily reports.',
    caption: 'POS & Billing Software Architecture',
    tableTitle: 'INFOSIS · POS & Business Management System',
    period: 'Typical Build · 5–8 Weeks',
    chartLabel: 'Module Readiness Timeline (%)',
    highlights: [
      { label: 'Billing', value: 'GST Ready', delta: 'Fast Print' },
      { label: 'Inventory', value: 'Auto Deduct', delta: 'Low Alerts' },
      { label: 'Access', value: 'Multi-User', delta: 'Staff Roles' },
      { label: 'Exports', value: 'PDF / CSV', delta: 'Daily Close' },
    ],
    rows: [
      { name: 'Quick Billing & Barcode Scan', spend: 'Week 1–2', purchases: 'POS UI', value: 'Offline Ready', roas: 'Desktop/Web', cpa: 'Core' },
      { name: 'GST Invoice & Thermal Print', spend: 'Week 3', purchases: 'PDF', value: 'Custom Logo', roas: 'Tax Rules', cpa: 'Core' },
      { name: 'Supplier & Stock Management', spend: 'Week 4–5', purchases: 'ERP', value: 'Auto Alerts', roas: 'Warehouse', cpa: 'Core' },
      { name: 'Day-End Ledger & Sales Panel', spend: 'Week 6–8', purchases: 'Admin', value: 'CSV Export', roas: 'Management', cpa: 'Core' },
    ],
    sparkline: [12, 26, 44, 60, 75, 88, 100],
  },
  {
    id: 'app-1',
    platform: 'google',
    eyebrow: 'FOOD DELIVERY & MOBILE APPS',
    metric: '3',
    metricLabel: 'connected native applications',
    summary:
      'End-to-end Android and iOS food delivery ecosystem linking customer ordering, vendor kitchen management, and live delivery partner dispatch.',
    caption: 'Food Delivery Application Suite',
    tableTitle: 'INFOSIS · Customer, Vendor & Rider App Ecosystem',
    period: 'Typical Build · 8–12 Weeks',
    chartLabel: 'Ecosystem Delivery Phases (%)',
    highlights: [
      { label: 'Customer App', value: 'Android/iOS', delta: 'Live Menu' },
      { label: 'Rider App', value: 'GPS Ready', delta: 'Route Status' },
      { label: 'Vendor App', value: 'KOT Panel', delta: 'Order Alerts' },
      { label: 'Admin HQ', value: 'Web Console', delta: 'Zones & Fees' },
    ],
    rows: [
      { name: 'Customer Ordering App', spend: 'Week 1–4', purchases: 'Mobile', value: 'Android/iOS', roas: 'Live Track', cpa: 'Suite' },
      { name: 'Restaurant / Vendor Console', spend: 'Week 5–7', purchases: 'Tablet/Web', value: 'Menu Control', roas: 'Instant Alert', cpa: 'Suite' },
      { name: 'Delivery Partner App', spend: 'Week 8–10', purchases: 'Mobile', value: 'Status Sync', roas: 'Maps Ready', cpa: 'Suite' },
      { name: 'Super Admin Dispatch Panel', spend: 'Week 11–12', purchases: 'Dashboard', value: 'Payout Logs', roas: 'Zone Mgmt', cpa: 'Suite' },
    ],
    sparkline: [10, 22, 38, 54, 70, 86, 100],
  },
  {
    id: 'app-2',
    platform: 'google',
    eyebrow: 'SAAS PLATFORMS & CUSTOM SOFTWARE',
    metric: 'API',
    metricLabel: 'cloud-native SaaS foundation',
    summary:
      'Multi-tenant SaaS product development and AI-powered business software engineered with authentication, billing hooks, and custom dashboards.',
    caption: 'SaaS Product & Admin Panel Architecture',
    tableTitle: 'INFOSIS · Multi-Tenant SaaS & AI Workflow Platform',
    period: 'Typical Build · 8–14 Weeks',
    chartLabel: 'Architecture Rollout Progress (%)',
    highlights: [
      { label: 'Auth', value: 'RBAC / SSO', delta: 'Secure Roles' },
      { label: 'Workspaces', value: 'Multi-Tenant', delta: 'Team Ready' },
      { label: 'AI Layer', value: 'Assistants', delta: 'Automation' },
      { label: 'Hosting', value: 'Cloud CI/CD', delta: 'Scalable' },
    ],
    rows: [
      { name: 'Auth, Teams & Permissions', spend: 'Week 1–3', purchases: 'Security', value: 'Role Scoped', roas: 'Multi-Tenant', cpa: 'SaaS' },
      { name: 'Core Product Workflows & APIs', spend: 'Week 4–7', purchases: 'Backend', value: 'REST / Cloud', roas: 'Modular', cpa: 'SaaS' },
      { name: 'AI Automation & Smart Actions', spend: 'Week 8–10', purchases: 'AI Layer', value: 'Custom Logic', roas: 'API Driven', cpa: 'SaaS' },
      { name: 'Subscription & Admin Dashboard', spend: 'Week 11–14', purchases: 'Billing', value: 'Usage Logs', roas: 'Super Admin', cpa: 'SaaS' },
    ],
    sparkline: [8, 20, 35, 52, 68, 84, 100],
  },
];

export interface BrandPartner {
  id: string;
  name: string;
  sub: string;
  style: 'serif' | 'mono' | 'crest' | 'bold' | 'editorial';
  row: number;
}

// Software solution categories displayed in the exact orbital drift showcase
export const BRAND_PARTNERS: BrandPartner[] = [
  { id: 'web-dev', name: 'Web Dev', sub: 'WEBSITES', style: 'serif', row: 0 },
  { id: 'android', name: 'Android', sub: 'MOBILE APPS', style: 'bold', row: 0 },
  { id: 'ios', name: 'iOS', sub: 'NATIVE APPS', style: 'crest', row: 0 },
  { id: 'ecommerce', name: 'E-Commerce', sub: 'WEB & APPS', style: 'editorial', row: 1 },
  { id: 'saas', name: 'SaaS', sub: 'CLOUD PRODUCTS', style: 'bold', row: 1 },
  { id: 'custom', name: 'CUSTOM', sub: 'SOFTWARE', style: 'mono', row: 1 },
  { id: 'pos', name: 'pos suite', sub: 'BILLING', style: 'editorial', row: 2 },
  { id: 'food', name: 'DELIVERY', sub: 'FOOD APPS', style: 'crest', row: 2 },
  { id: 'bms', name: 'Management', sub: 'BMS SYSTEMS', style: 'serif', row: 2 },
  { id: 'uiux', name: 'UI/UX', sub: 'DESIGN SYSTEMS', style: 'crest', row: 3 },
  { id: 'ai-apps', name: 'AI APPS', sub: 'ADMIN & DASHBOARDS', style: 'mono', row: 3 },
];

export interface AccordionItem {
  num: string;
  title: string;
  lead?: string;
  body: string;
}

export const EXPERTISE_ITEMS: AccordionItem[] = [
  {
    num: '01',
    title: 'Web, E-commerce & UI/UX Design',
    lead: 'How do we make every screen effortless?',
    body: 'We craft fast custom business website development, e-commerce website development, UI/UX design systems, and admin dashboards built for businesses in Guwahati, Assam, and across India.',
  },
  {
    num: '02',
    title: 'Mobile Apps, Food Delivery & POS',
    lead: 'Android, iOS, or full ecosystem?',
    body: 'As an Android app development company serving Assam and India, we build Android & iOS mobile apps, food delivery suites, and offline-ready POS & billing software engineered for everyday speed.',
  },
  {
    num: '03',
    title: 'SaaS, Custom Software & AI Apps',
    lead: 'Built to evolve beyond launch day?',
    body: 'We deliver SaaS Product Development, Custom Software Development, Business Management Systems, and AI-Powered Applications on clean cloud-ready architecture you can expand with confidence.',
  },
];

export interface PricingTier {
  name: string;
  price: string;
  timeline: string;
  features: string[];
  deliverables: string;
}

export interface PricingTrack {
  period: string;
  org: string;
  role: string;
  description: string;
  tiers: PricingTier[];
}

// Editable software development pricing packages displayed inside Section 05's exact timeline layout
export const EXPERIENCE_ITEMS: PricingTrack[] = [
  {
    period: 'TRACK 01 · WEBSITE DEVELOPMENT',
    org: 'Websites & E-commerce',
    role: 'Editable pricing · Scoped to features & page count',
    description:
      'Responsive, fast-loading websites and online stores designed for clear navigation, modern UI/UX, and smooth backend control.',
    tiers: [
      {
        name: 'Starter Website',
        price: 'From ₹12,000',
        timeline: '1–2 weeks',
        features: [
          'Single-page or up to 4 sections',
          'Mobile-responsive UI/UX layout',
          'WhatsApp & contact form redirect',
          'Basic speed & SEO structure',
        ],
        deliverables: 'Live deployed responsive website + source handover',
      },
      {
        name: 'Business Website',
        price: 'From ₹25,000',
        timeline: '2–3 weeks',
        features: [
          'Multi-page custom corporate site',
          'Interactive animations & CMS setup',
          'Inquiry & quote capture flows',
          'Domain, SSL & hosting setup',
        ],
        deliverables: 'Custom website + admin editing access + launch QA',
      },
      {
        name: 'Premium Website',
        price: 'From ₹45,000',
        timeline: '3–5 weeks',
        features: [
          'Bespoke design system & motion',
          'Interactive dashboards or portals',
          'Third-party API integrations',
          'Performance & accessibility audit',
        ],
        deliverables: 'Custom-coded frontend/backend + documentation',
      },
      {
        name: 'E-commerce Website',
        price: 'From ₹55,000',
        timeline: '4–6 weeks',
        features: [
          'Product catalog, variants & cart',
          'Payment gateway & order emails',
          'Inventory, coupons & shipping flow',
          'Admin panel for orders & stock',
        ],
        deliverables: 'Complete online store + merchant dashboard',
      },
    ],
  },
  {
    period: 'TRACK 02 · APP DEVELOPMENT',
    org: 'Android & iOS Applications',
    role: 'Editable pricing · Scoped to user roles & modules',
    description:
      'Mobile applications built for smooth everyday performance, push notifications, clean navigation, and scalable cloud backends.',
    tiers: [
      {
        name: 'Basic Application',
        price: 'From ₹45,000',
        timeline: '4–6 weeks',
        features: [
          'Android or iOS core MVP app',
          'Authentication & user profiles',
          'Clean mobile UI/UX screens',
          'Backend API & database setup',
        ],
        deliverables: 'Installable build + backend + store prep',
      },
      {
        name: 'Business Application',
        price: 'From ₹85,000',
        timeline: '6–10 weeks',
        features: [
          'Android & iOS cross-platform app',
          'Payments, notifications & search',
          'Web admin panel for management',
          'Role-based access & reporting',
        ],
        deliverables: 'Dual-platform apps + web admin console',
      },
      {
        name: 'Advanced Application',
        price: 'Custom Quote',
        timeline: '10–14 weeks',
        features: [
          'Food delivery / multi-app suite',
          'Live GPS tracking & dispatch',
          'POS, ERP or AI integrations',
          'Cloud scaling & QA automation',
        ],
        deliverables: 'Customer, partner & admin apps + CI/CD setup',
      },
    ],
  },
  {
    period: 'TRACK 03 · SAAS DEVELOPMENT',
    org: 'SaaS & Custom Business Software',
    role: 'Editable pricing · Scoped to architecture & integrations',
    description:
      'Subscription-ready SaaS platforms, POS & billing software, business management systems, and AI-powered cloud applications.',
    tiers: [
      {
        name: 'SaaS Starter',
        price: 'From ₹90,000',
        timeline: '6–8 weeks',
        features: [
          'MVP web app & user onboarding',
          'Auth, workspaces & basic roles',
          'Core CRUD workflows & dashboard',
          'Cloud deployment & backups',
        ],
        deliverables: 'Production SaaS MVP + clean codebase',
      },
      {
        name: 'SaaS Professional',
        price: 'From ₹1,65,000',
        timeline: '8–12 weeks',
        features: [
          'Multi-tenant architecture',
          'Subscription billing & plans',
          'Admin analytics & audit logs',
          'Custom API & webhook layer',
        ],
        deliverables: 'Full SaaS platform + super admin console',
      },
      {
        name: 'SaaS Enterprise',
        price: 'Custom Quote',
        timeline: '12+ weeks',
        features: [
          'Custom AI-powered workflows',
          'POS / ERP & enterprise SSO',
          'Dedicated security & load QA',
          'Ongoing SLA & maintenance plan',
        ],
        deliverables: 'Enterprise cloud build + ongoing support',
      },
    ],
  },
];

export interface ToolkitNode {
  id: 'meta' | 'google' | 'creative' | 'reporting';
  label: string;
  position: string;
  description: string;
  detail: string;
}

export const TOOLKIT_NODES: ToolkitNode[] = [
  {
    id: 'meta',
    label: 'Web & SaaS',
    position: 'left-0 top-0',
    description: 'Modern websites, e-commerce stores, and multi-tenant SaaS products engineered for speed.',
    detail: 'React, Next.js, TypeScript, Node.js, PostgreSQL, REST & GraphQL APIs, and admin dashboards.',
  },
  {
    id: 'google',
    label: 'Mobile Apps',
    position: 'right-0 top-0',
    description: 'Native-feel Android and iOS applications including food delivery and on-demand suites.',
    detail: 'React Native, Flutter, native integrations, push notifications, GPS tracking, and store deployment.',
  },
  {
    id: 'creative',
    label: 'UI/UX Design',
    position: 'left-0 bottom-0',
    description: 'Clean interfaces, interactive prototypes, and scalable design systems before a line of code ships.',
    detail: 'Information architecture, wireframes, responsive layouts, component libraries, and usability checks.',
  },
  {
    id: 'reporting',
    label: 'AI & Systems',
    position: 'right-0 bottom-0',
    description: 'POS & billing software, business management systems, and AI-powered automation workflows.',
    detail: 'Custom ERPs, GST invoicing, LLM-powered tools, automated reporting panels, and cloud CI/CD.',
  },
];

export const TOOLKIT_ACCORDION: AccordionItem[] = [
  {
    num: '01',
    title: 'Web, E-commerce & UI/UX',
    body: 'Website Development, E-commerce Website & Applications, responsive UI/UX Design, and Admin Panel & Dashboard Development.',
  },
  {
    num: '02',
    title: 'Mobile Apps, POS & Delivery',
    body: 'Android App Development, iOS App Development, Food Delivery Applications, and POS & Billing Software with real-time syncing.',
  },
  {
    num: '03',
    title: 'SaaS, Custom Software & AI',
    body: 'SaaS Product Development, Custom Software Development, Business Management Systems, and AI-Powered Applications built for growth.',
  },
];

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

// Exact 7-stage software development process requested
export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discovery',
    description: 'Understand your business model, users, features, and project goals.',
  },
  {
    num: '02',
    title: 'Planning',
    description: 'Define the technical stack, architecture, modules, milestones, and timeline.',
  },
  {
    num: '03',
    title: 'UI/UX Design',
    description: 'Create wireframes, responsive screens, design systems, and clickable flows.',
  },
  {
    num: '04',
    title: 'Development',
    description: 'Build clean frontend interfaces, backend APIs, databases, and mobile apps.',
  },
  {
    num: '05',
    title: 'Testing',
    description: 'Verify functionality, responsiveness, security basics, and performance.',
  },
  {
    num: '06',
    title: 'Deployment',
    description: 'Launch cleanly to cloud servers, custom domains, Google Play, and App Store.',
  },
  {
    num: '07',
    title: 'Maintenance',
    description: 'Provide ongoing updates, monitoring, backups, and new feature iterations.',
  },
];

export interface CertificationItem {
  id: string;
  issuer: 'Google' | 'Meta';
  partner: string;
  title: string;
  recipient: string;
  issuedDate: string;
  credentialId: string;
  verifyCode: string;
  signatory: string;
  signatoryRole: string;
  accent: string;
  ribbonColor: string;
  signaturePath: string;
}

export const CONTACT_INFO = {
  phoneDisplay: '+91 8812975239',
  phoneTel: 'tel:+918812975239',
  whatsappNumber: '918812975239',
  whatsappDefaultUrl:
    'https://wa.me/918812975239?text=Hi%20Biraj%2C%20I%20visited%20INFOSIS%20and%20would%20like%20to%20discuss%20a%20software%2C%20website%2C%20app%2C%20or%20SaaS%20project.',
  email: 'helloinfosiss@gmail.com',
  instagramHandle: 'infosis.dev',
  instagramUrl: 'https://www.instagram.com/infosis.dev/',
} as const;

export const PROJECT_TYPES = [
  'Website Development',
  'App Development',
  'SaaS Development',
  'E-commerce',
  'POS Software',
  'Custom Software',
] as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-1',
    issuer: 'Meta',
    partner: 'Coursera',
    title: 'Front-End & Full-Stack Web Development',
    recipient: 'Biraj Das',
    issuedDate: 'Mar 14, 2025',
    credentialId: 'MFD-2025-4810',
    verifyCode: 'coursera.org/verify/8K4M2X9PQ7LR',
    signatory: 'Meta Staff Engineering',
    signatoryRole: 'Meta Professional Certificates · Software Engineering',
    accent: '#0668E1',
    ribbonColor: '#D3DFEE',
    signaturePath:
      'M4 24 C10 10, 14 10, 13 22 C13 25, 18 16, 22 18 C25 19, 25 24, 30 20 C35 16, 40 14, 44 21 C47 25, 53 16, 59 17 C65 18, 69 24, 78 19 C85 15, 92 14, 102 20',
  },
  {
    id: 'cert-2',
    issuer: 'Meta',
    partner: 'Coursera',
    title: 'Android & iOS Mobile App Development (React Native)',
    recipient: 'Biraj Das',
    issuedDate: 'Nov 08, 2025',
    credentialId: 'MRN-2025-9042',
    verifyCode: 'coursera.org/verify/5R9T7N2W4VZC',
    signatory: 'Meta Staff Engineering',
    signatoryRole: 'Meta Professional Certificates · Mobile Development',
    accent: '#0668E1',
    ribbonColor: '#D3DFEE',
    signaturePath:
      'M4 22 C12 8, 17 12, 16 23 C18 19, 24 14, 28 21 C32 27, 36 11, 41 19 C45 25, 52 15, 60 18 C67 21, 76 14, 88 19 C96 22, 102 18, 108 16',
  },
  {
    id: 'cert-3',
    issuer: 'Google',
    partner: 'Coursera',
    title: 'UX Design, SaaS Systems & Google AI Essentials',
    recipient: 'Biraj Das',
    issuedDate: 'Feb 22, 2026',
    credentialId: 'GAI-2026-7731',
    verifyCode: 'coursera.org/verify/3H6J9D5L8BQM',
    signatory: 'Amanda Brophy',
    signatoryRole: 'Global Director of Google Career Certificates',
    accent: '#4285F4',
    ribbonColor: '#D5D8DC',
    signaturePath:
      'M3 24 C8 12, 15 11, 17 22 C20 15, 25 14, 27 21 C31 24, 37 13, 44 16 C49 18, 50 24, 57 19 C64 14, 71 14, 78 21 C84 25, 92 17, 106 18',
  },
];

export const FAQ_ITEMS: AccordionItem[] = [
  {
    num: '01',
    title: 'What kind of software does INFOSIS build?',
    body: 'Infosis builds custom business websites, e-commerce website development, Android & iOS mobile apps, food delivery apps, POS & billing software, SaaS products, AI-powered apps, business management systems, and admin panels.',
  },
  {
    num: '02',
    title: 'How do pricing and timelines work?',
    body: 'Every package shown above is a starting estimate. Final pricing and delivery timelines depend on your feature list, integrations, design complexity, and target platforms.',
  },
  {
    num: '03',
    title: 'Do you build both Android and iOS apps?',
    body: 'Yes. As a mobile app development agency serving Umrangso, Guwahati, Assam, and nationwide businesses across India, we build Android, iOS, and cross-platform apps paired with scalable cloud APIs and web admin dashboards.',
  },
  {
    num: '04',
    title: 'Can you build a custom SaaS MVP from scratch?',
    body: 'Yes. Our SaaS Development track covers UI/UX design, authentication, multi-tenant architecture, subscription readiness, testing, deployment, and post-launch maintenance.',
  },
  {
    num: '05',
    title: 'Do you provide maintenance after deployment?',
    body: 'Yes. Maintenance is the final stage of our process—covering updates, bug fixes, monitoring, backups, and new feature releases as your product grows.',
  },
  {
    num: '06',
    title: 'How can I start my project or request a quote?',
    body: 'Message Biraj Das directly on WhatsApp at +91 8812975239, call the same number, email helloinfosiss@gmail.com, or DM @infosis.dev on Instagram. We work with businesses in Umrangso, Guwahati, Assam, and across India.',
  },
];
