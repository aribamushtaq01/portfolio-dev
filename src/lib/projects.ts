export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

/** Public folder paths under `Projects/Zain Projects` (spaces URL-encoded). */
function zainScreenshot(file: string): string {
  return encodeURI(`/Projects/Zain Projects/${file}`);
}

const projects: Project[] = [
  {
    id: 1,
    slug: 'go-connectivo',
    title: 'Go Connectivo',
    type: 'VoIP & Business Communications',
    role: 'Full Stack Developer',
    tech: ['Next.js', 'React', 'Node.js', 'TypeScript', 'Tailwind CSS'],
    description:
      'Marketing and sales site for enterprise VoIP, contact centers, and SIP trunking — FCC-compliant positioning with a conversion-focused hero and service tags.',
    overview:
      'Go Connectivo is a telecommunications brand site built to explain business voice, dialers, and termination services to call centers and growing teams. The homepage leads with compliance credibility (FCC, RMD) and routes visitors toward sales conversations.',
    architecture:
      'Server-rendered marketing pages with a dark, glassmorphism UI over a city/network visual. Navigation groups services and legal compliance; primary CTAs drive contact and sales flows.',
    implementation:
      'Implemented responsive layout, dropdown navigation, theme toggle, and highlight badges for service lines (Business VoIP, Contact Center, SIP Trunking, VoIP Termination). Content blocks emphasize trust and regulatory compliance alongside product breadth.',
    stats: [
      { value: 'VoIP', label: 'Core product focus' },
      { value: 'FCC', label: 'Compliance messaging' },
      { value: 'Multi', label: 'Service line tags' },
    ],
    myRole: [
      'Built the public marketing site end to end — layout, components, and responsive behavior.',
      'Structured service and compliance navigation for VoIP, contact center, and legal sections.',
      'Designed hero and CTA patterns aimed at lead generation and sales handoff.',
    ],
    images: [zainScreenshot('Screenshot 2026-11-02 210845.png')],
    hoverImage: zainScreenshot('Screenshot 2026-11-02 210845.png'),
    github: '',
    liveUrl: '',
  },
  {
    id: 2,
    slug: 'stride-ecommerce',
    title: 'STRIDE',
    type: 'E-Commerce Storefront',
    role: 'Full Stack Developer',
    tech: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    description:
      'Premium footwear storefront with editorial typography, product hero visuals, and a shopping bag flow built for a lifestyle brand.',
    overview:
      'STRIDE is a direct-to-consumer shoe brand experience: announcement bar, catalog navigation, and a bold hero pairing product photography with brand copy. Built as part of Balitech client delivery — one of several live commerce platforms shipped in production.',
    architecture:
      'Component-driven storefront with shared header (search, wishlist, bag), category links, and a landing hero that scales type and imagery across breakpoints.',
    implementation:
      'Product presentation, cart entry points, and promotional messaging (shipping thresholds, explorer positioning). Visual system uses serif/sans pairing, accent color, and geometric background motifs behind the hero product.',
    stats: [
      { value: 'D2C', label: 'Brand storefront' },
      { value: 'Cart', label: 'Bag & discovery UI' },
      { value: 'Live', label: 'Production deploy' },
    ],
    myRole: [
      'Implemented storefront pages and navigation for catalog, arrivals, and story.',
      'Built responsive hero and product showcase sections with brand typography.',
      'Integrated checkout-ready commerce patterns on the full stack.',
    ],
    images: [zainScreenshot('Screenshot 2026-11-02 205921.png')],
    hoverImage: zainScreenshot('Screenshot 2026-11-02 205921.png'),
    github: '',
    liveUrl: '',
  },
  {
    id: 3,
    slug: 'builder-bricks',
    title: 'Builder Bricks',
    type: 'Real Estate & Architecture',
    role: 'Full Stack Developer',
    tech: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    description:
      'Real-estate and architecture firm site with full-bleed project photography, services positioning, and contact-focused navigation.',
    overview:
      'Builder Bricks presents development, architecture, and real estate under one brand. The hero uses architectural photography and large display type to communicate “build + shape” positioning for high-end residential work.',
    architecture:
      'Marketing site with HOME, PROJECTS, SERVICES, ABOUT, and CONTACT US. Logo grid and transparent nav over imagery; CTA leads to inquiry.',
    implementation:
      'Responsive hero overlay, typography hierarchy for taglines, and section routing for portfolio and services. Deployed on Balitech infrastructure with the same production VM workflow used across client sites.',
    stats: [
      { value: '3-in-1', label: 'RE · Architecture · Dev' },
      { value: 'Portfolio', label: 'Project-led UX' },
      { value: 'Live', label: 'Client production' },
    ],
    myRole: [
      'Delivered the marketing site from layout through deployment.',
      'Built navigation and hero patterns for architecture-led real estate brands.',
      'Connected content structure for projects, services, and contact conversion.',
    ],
    images: [zainScreenshot('Screenshot 2026-11-02 210128.png')],
    hoverImage: zainScreenshot('Screenshot 2026-11-02 210128.png'),
    github: '',
    liveUrl: '',
  },
  {
    id: 4,
    slug: 'balitech-quiz',
    title: 'Balitech Quiz Platform',
    type: 'Real-Time Assessment Admin',
    role: 'Full Stack Developer',
    tech: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Express'],
    description:
      'Admin command center for live quizzes — lobby control, session metrics, participant state, and start/end flows in real time.',
    overview:
      'Internal quiz tooling for Balitech agents: admins create quizzes, open lobbies, run live sessions, and monitor joined, online, waiting, and completed counts from one dashboard.',
    architecture:
      'Dark admin shell with sidebar (dashboard, create/manage quizzes, live control, participants, results). Real-time stats cards feed a command center and active-session panel with end-quiz actions.',
    implementation:
      'Live session orchestration with refresh, create-quiz entry points, and per-quiz completion progress. Metrics cover drafts, lobbies, live runs, averages, and disconnects — built for operators running training and certification flows.',
    stats: [
      { value: 'Live', label: 'Session control' },
      { value: 'Real-time', label: 'Lobby & presence' },
      { value: 'Admin', label: 'Operator dashboard' },
    ],
    myRole: [
      'Built the admin dashboard and quiz lifecycle UI for internal agent use.',
      'Implemented real-time lobby and live-session monitoring with actionable controls.',
      'Wired backend APIs and persistence for quizzes, participants, and results.',
    ],
    images: [zainScreenshot('Screenshot 2026-11-02 210612.png')],
    hoverImage: zainScreenshot('Screenshot 2026-11-02 210612.png'),
    github: '',
    liveUrl: '',
  },
  {
    id: 5,
    slug: 'clientdesk',
    title: 'Clientdesk',
    type: 'Client Workspace SaaS',
    role: 'Full Stack Developer',
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    description:
      'Freelancer workspace combining projects, client feedback, and invoices — calm dashboard for active work and approvals.',
    overview:
      'Clientdesk targets independents who need one place for pipeline, delivery, and billing. Marketing pages explain the product; the app preview shows workspace stats, projects in motion, and attention queues.',
    architecture:
      'Split between landing (positioning + signup) and app chrome: sidebar workspaces, overview metrics, project cards with progress, and right-rail notifications.',
    implementation:
      'Onboarding CTAs, auth entry points, and dashboard widgets for active projects, awaiting approval, unpaid invoices, and recorded payments. Project rows link into detail views with percentage completion.',
    stats: [
      { value: 'CRM', label: 'Clients & pipeline' },
      { value: 'Billing', label: 'Invoices & payments' },
      { value: 'Unified', label: 'Projects + feedback' },
    ],
    myRole: [
      'Developed marketing and product UI for the client workspace experience.',
      'Built dashboard summaries and project-in-motion components.',
      'Implemented workspace navigation and core account flows on the full stack.',
    ],
    images: [zainScreenshot('Screenshot 2026-11-02 210735.png')],
    hoverImage: zainScreenshot('Screenshot 2026-11-02 210735.png'),
    github: '',
    liveUrl: '',
  },
  {
    id: 6,
    slug: 'balitech-hrms',
    title: 'Balitech Enterprise Suite',
    type: 'Company-Wide HRMS',
    role: 'Full Stack Developer',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Socket.io'],
    description:
      'Enterprise HRMS with eight operational portals — attendance, finance, recruitment, HR, management, reception, QA, and security — from one super-admin command center.',
    overview:
      'Balitech Enterprise Suite is the internal system Zain ships and operates at Balitech: user growth charts, department distribution, portal health, and quick access to attendance (live), finance, salary broadcast, recruitment, and surveillance tooling.',
    architecture:
      'Role-based portal mesh behind a super-admin dashboard. Sidebar groups main navigation and operations; portal grid launches each department surface with consistent dark/orange design language.',
    implementation:
      'Dashboard KPIs (users, active portals, attendance, system health), Chart.js-style analytics, recent activity feed, and portal shortcuts. Built to support multiple admin panels and live attendance as described in production work at Balitech.',
    stats: [
      { value: '8+', label: 'Active portals' },
      { value: 'HRMS', label: 'Company-wide scope' },
      { value: '99.9%', label: 'Health monitoring' },
    ],
    myRole: [
      'Owned full-stack features across HRMS portals and the central admin dashboard.',
      'Implemented portal access grid, analytics, and operational modules (attendance, finance, HR).',
      'Deployed and maintained the suite on production VMs alongside other Balitech systems.',
    ],
    images: [zainScreenshot('Screenshot 2026-11-02 211137.png')],
    hoverImage: zainScreenshot('Screenshot 2026-11-02 211137.png'),
    github: '',
    liveUrl: '',
  },
  {
    id: 7,
    slug: 'schedio',
    title: 'Schedio',
    type: 'Scheduling & Calendar Platform',
    role: 'Full Stack Developer',
    tech: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS'],
    description:
      'Executive calendar workspace with public booking links, slot selection, BD pipeline, and meeting suites for platform developers.',
    overview:
      'Schedio is a scheduling product with a live booking URL, day-level slot picker, and overview hub for meetings, clients, reminders, and events. Built for teams that sell and deliver time-based services.',
    architecture:
      'App shell with calendar hub, meetings, CRM pipeline, booking page, reminders, and admin approvals. Today’s overview combines welcome state, shareable booking link, and morning/afternoon availability grids.',
    implementation:
      'Public booking link copy/view actions, date strip navigation, selectable time slots, and quick paths to BD pipeline and full calendar. Includes AI copilot entry and role-aware navigation for platform developers.',
    stats: [
      { value: 'Live', label: 'Public booking link' },
      { value: 'Slots', label: 'Day-based scheduling' },
      { value: 'CRM', label: 'Clients & pipeline' },
    ],
    myRole: [
      'Built scheduling UI including overview, slot picker, and booking link flows.',
      'Implemented sidebar navigation across meetings, pipeline, and admin approvals.',
      'Delivered full-stack booking and calendar features for production use.',
    ],
    images: [zainScreenshot('Screenshot 2026-11-02 211801.png')],
    hoverImage: zainScreenshot('Screenshot 2026-11-02 211801.png'),
    github: '',
    liveUrl: '',
  },
];

export function getAllProjects(): Project[] {
  return projects;
}
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
export function getAdjacentProjects(slug: string): { prev?: Project; next?: Project } {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return {};
  return {
    prev: projects[(idx - 1 + projects.length) % projects.length],
    next: projects[(idx + 1) % projects.length],
  };
}