import React, { useState, useEffect, useMemo } from 'react';
import {
  ExternalLink,
  Github,
  Sparkles,
  CheckCircle2,
  X,
  Menu,
  Download,
  ArrowUpRight,
  Store,
  FlaskConical,
  Coffee,
  BarChart3,
  Briefcase,
  Users,
  MapPin,
  Car,
  ShieldCheck,
  Wifi,
  Layers,
} from 'lucide-react';

/**
 * ============================================================================
 * CENTRALIZED PROJECT DATA
 * ============================================================================
 * Mudah diperbarui:
 * - Isi `imageUrl` dengan path/URL screenshot asli (misal: '/images/umkm-pos.png')
 *   untuk mengganti pratinjau mini-UI bawaan secara otomatis.
 * - Sesuaikan `techStack`, `githubUrl`, dan `demoUrl` sesuai kebutuhan.
 */
const PROJECTS = [
  {
    id: 'umkm-pos',
    title: 'UMKM POS — Multi-Outlet Retail, Inventory & Payroll System',
    shortTitle: 'UMKM POS',
    category: 'Featured (Latest)',
    featured: true,
    badge: 'Latest Update',
    year: '2026',
    role: 'Full-Stack / Backend Engineer',
    imageUrl: '', // Opsional: isi dengan '/assets/umkm-pos.png' untuk memakai screenshot asli
    previewType: 'umkm-pos',
    summary:
      'End-to-end SME retail operations platform covering POS cashier & shift tracking, real-time sales summaries, multi-outlet inventory with approval-based stock opname, low-stock alerts, promotions, and employee payroll.',
    details:
      'Designed as a unified operational hub for multi-branch retail SMEs. The system centralizes cashier shifts, net revenue and estimated gross profit tracking, stock transfers, and payroll finalization under a strict multi-outlet role-based access control architecture.',
    highlights: [
      'Multi-Outlet Architecture supporting centralized branch management',
      'Granular RBAC with 15 module-level permissions (e.g., pos:checkout, inventory:approve-opname, payroll:finalize)',
      'Shift & Cash Drawer Management with live cashier status tracking',
      'Automated Low-Stock Alerts and approval-based stock opname workflows',
    ],
    techStack: ['Golang', 'Gin', 'PostgreSQL', 'Vue.js', 'Docker'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
  {
    id: 'kimifun',
    title: 'KimiFun — Virtual Chemistry Lab & Teaching Platform',
    shortTitle: 'KimiFun',
    category: 'Featured (Latest)',
    featured: true,
    badge: 'Latest Update',
    year: '2026',
    role: 'Full-Stack Software Engineer',
    imageUrl: '', // Opsional: isi dengan '/assets/kimifun.png' untuk memakai screenshot asli
    previewType: 'kimifun',
    summary:
      'Interactive virtual chemistry laboratory and LMS built for teachers and students. Includes a dedicated Teacher Space for managing active classes via unique enrollment codes, practicum modules, teaching journals, and student assessments.',
    details:
      'Built to make chemistry practicums accessible anywhere. Teachers can spin up active classes with unique enrollment codes, publish interactive lab modules, log teaching journals, and monitor incoming student quizzes in real time.',
    highlights: [
      'Unique Class Enrollment Codes (e.g., CHEM-5J7VLM) for frictionless student onboarding',
      'Virtual Chemistry Lab & Practicum Module management workspace',
      'Real-Time Connection Indicator and built-in classroom communication',
      'Integrated Quizzes, Assessments, and Teaching Journal tracking',
    ],
    techStack: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
  {
    id: 'pecandu-coffee',
    title: 'Pecandu Coffee',
    shortTitle: 'Pecandu Coffee',
    category: 'Backend & Web Apps',
    featured: false,
    year: 'Earlier',
    role: 'Backend & Full-Stack Developer',
    imageUrl: '',
    previewType: 'coffee',
    summary:
      'E-commerce platform for single-origin West Java coffee beans featuring asynchronous background task processing with Celery.',
    details:
      'An online storefront tailored for specialty Preanger coffee beans from West Java. Engineered with Django on the backend and Celery workers to handle asynchronous order notifications and background catalog workflows smoothly.',
    highlights: [
      'Product catalog & inventory listing for single-origin coffee beans',
      'Asynchronous task processing pipeline powered by Celery',
      'Responsive storefront layout built with Bootstrap',
    ],
    techStack: ['Python', 'Django', 'Celery', 'Bootstrap'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
  {
    id: 'socomm',
    title: 'Socomm',
    shortTitle: 'Socomm',
    category: 'Backend & Web Apps',
    featured: false,
    year: 'Earlier',
    role: 'Backend Developer',
    imageUrl: '',
    previewType: 'socomm',
    summary:
      'Client post-monitoring dashboard developed for a software agency to track content and campaign deliverables.',
    details:
      'Internal agency portal built with Flask and PostgreSQL to centralize client campaign progress, scheduled content deliverables, and announcement logs in one clean dashboard.',
    highlights: [
      'Modular client monitoring dashboard for agency operations',
      'Structured campaign and deliverable status tracking',
      'Lightweight Flask backend backed by PostgreSQL',
    ],
    techStack: ['Python', 'Flask', 'PostgreSQL', 'Bootstrap'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
  {
    id: 'job-staffing',
    title: 'Job Staffing',
    shortTitle: 'Job Staffing',
    category: 'Backend & Web Apps',
    featured: false,
    year: 'Earlier',
    role: 'Full-Stack Developer',
    imageUrl: '',
    previewType: 'staffing',
    summary:
      'HR web application for managing jobseeker pipelines, candidate tracking, and hiring workflows.',
    details:
      'A recruitment management platform helping HR teams organize applicant profiles, filter qualified candidates, and coordinate multi-stage hiring pipelines efficiently.',
    highlights: [
      'Centralized jobseeker database and candidate stage tracking',
      'Role-oriented manager portal for HR review workflows',
      'Relational data modeling with Django ORM and PostgreSQL',
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
  {
    id: 'volunteer-monitoring',
    title: 'Volunteer Monitoring',
    shortTitle: 'Volunteer Monitoring',
    category: 'Backend & Web Apps',
    featured: false,
    year: 'Earlier',
    role: 'Full-Stack Developer',
    imageUrl: '',
    previewType: 'volunteer',
    summary:
      "Web-based volunteer tracking and activity monitoring platform built for a senator's office.",
    details:
      'Operational tracking dashboard designed to coordinate regional volunteers, monitor field activities, and generate structured summary reports for campaign leadership.',
    highlights: [
      'Regional volunteer registry with searchable activity tables',
      'Structured field reporting and monitoring summaries',
      'Built with Django, PostgreSQL, and Bootstrap admin UI',
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
  {
    id: 'pesona-malahayu',
    title: 'Pesona Malahayu',
    shortTitle: 'Pesona Malahayu',
    category: 'Backend & Web Apps',
    featured: false,
    year: 'Earlier',
    role: 'Web Developer',
    imageUrl: '',
    previewType: 'tourism',
    summary:
      'Local tourism portal and blog promoting Waduk Malahayu destinations and community events.',
    details:
      'A regional tourism information portal and editorial blog showcasing attractions, local stories, and visitor guides around Waduk Malahayu.',
    highlights: [
      'Content-managed local tourism articles and event updates',
      'Destination showcase with gallery and visitor information',
      'Powered by Django, PostgreSQL, and Bootstrap',
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
  {
    id: 'toyota-sales-area',
    title: 'Toyota Sales Area',
    shortTitle: 'Toyota Sales Area',
    category: 'Backend & Web Apps',
    featured: false,
    year: 'Earlier',
    role: 'Web Developer',
    imageUrl: '',
    previewType: 'automotive',
    summary:
      'Automotive sales and promotional catalog web application for dealership marketing.',
    details:
      'A promotional web catalog enabling dealership sales representatives to highlight vehicle lineups, ongoing financing offers, and direct customer inquiries.',
    highlights: [
      'Vehicle model showcase with promotional pricing highlights',
      'Clean landing layout optimized for dealership lead generation',
      'Developed using Django, PostgreSQL, and Bootstrap',
    ],
    techStack: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    githubUrl: 'https://github.com/handole',
    demoUrl: '#',
  },
];

const FILTER_OPTIONS = ['All', 'Featured (Latest)', 'Backend & Web Apps'];

/**
 * Stylized Mini-UI Preview for UMKM POS
 * Replicates the clean dark-green sidebar retail dashboard & RBAC chips.
 */
function UmkmPosPreview() {
  return (
    <div className="w-full h-full bg-[#f4f5f2] flex text-[10px] select-none overflow-hidden font-sans">
      {/* Dark Forest Green Sidebar */}
      <div className="w-[30%] bg-white border-r border-stone-200 p-2.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-5 h-5 rounded bg-[#164e3f] text-white font-bold flex items-center justify-center text-[8px]">
              UP
            </span>
            <div className="leading-tight">
              <div className="font-bold text-stone-800 text-[9px]">UMKM POS</div>
              <div className="text-[7px] text-stone-400 truncate">Retail Store</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="bg-[#164e3f] text-white rounded px-2 py-1 font-medium text-[8px] truncate">
              Ringkasan Operasional
            </div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px] truncate">Kasir POS & Shift</div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px] truncate">Katalog Produk</div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px] truncate">Stok & Pembelian</div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px] truncate">Absensi & Penggajian</div>
          </div>
        </div>
        <div className="pt-2 border-t border-stone-100">
          <div className="text-[8px] font-semibold text-stone-700 truncate">Super Admin</div>
          <div className="text-[7px] text-stone-400">MAIN-01 • Utama</div>
        </div>
      </div>

      {/* Main Dashboard Area */}
      <div className="flex-1 p-3 flex flex-col gap-2 overflow-hidden">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold text-stone-800 text-[10px]">Ringkasan Operasional</div>
            <div className="text-[7px] text-stone-400">UMKM Retail Store (Default)</div>
          </div>
          <span className="bg-[#164e3f] text-white px-2 py-0.5 rounded text-[7px] font-medium">
            Live Sync
          </span>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-3 gap-1.5">
          <div className="bg-white border border-stone-200/80 rounded p-1.5">
            <div className="text-[7px] text-stone-400">Omzet Bersih</div>
            <div className="font-bold text-stone-800 text-[9px] mt-0.5">Rp 14.8M</div>
          </div>
          <div className="bg-white border border-stone-200/80 rounded p-1.5">
            <div className="text-[7px] text-stone-400">Laba Kotor</div>
            <div className="font-bold text-[#164e3f] text-[9px] mt-0.5">Rp 4.2M</div>
          </div>
          <div className="bg-white border border-stone-200/80 rounded p-1.5">
            <div className="text-[7px] text-stone-400">Status Shift Kasir</div>
            <div className="font-semibold text-emerald-700 text-[8px] mt-0.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
              Aktif
            </div>
          </div>
        </div>

        {/* RBAC Permissions Preview Card */}
        <div className="bg-white border border-stone-200/80 rounded p-2 flex-1 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold text-stone-700 text-[8px] flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#164e3f]" />
              Outlet & Hak Akses Akun (15)
            </span>
            <span className="text-[7px] text-stone-400">RBAC</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {[
              'pos:checkout',
              'pos:shift',
              'inventory:approve-opname',
              'payroll:finalize',
              'user:manage',
            ].map((perm) => (
              <span
                key={perm}
                className="bg-stone-100 border border-stone-200 text-stone-700 px-1.5 py-0.5 rounded text-[7px] font-mono"
              >
                {perm}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Stylized Mini-UI Preview for KimiFun
 * Replicates the light-toned EdTech Teacher Space dashboard.
 */
function KimiFunPreview() {
  return (
    <div className="w-full h-full bg-[#f7f7f4] flex text-[10px] select-none overflow-hidden font-sans">
      {/* Light Sidebar */}
      <div className="w-[28%] bg-white border-r border-stone-200 p-2.5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-3">
            <span className="w-5 h-5 rounded-md bg-[#11241e] text-emerald-300 flex items-center justify-center">
              <FlaskConical className="w-3 h-3" />
            </span>
            <div className="leading-tight">
              <div className="font-bold text-stone-800 text-[9px]">KimiFun</div>
              <div className="text-[7px] text-stone-400">Lab kimia virtual</div>
            </div>
          </div>
          <div className="space-y-1">
            <div className="bg-stone-100 text-stone-900 font-semibold rounded px-2 py-1 text-[8px]">
              Dashboard
            </div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px]">Kelas</div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px]">Modul belajar</div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px]">Lab virtual</div>
            <div className="text-stone-500 px-2 py-0.5 text-[8px]">Kuis & asesmen</div>
          </div>
        </div>
        <div className="text-[7px] text-stone-400 pt-2 border-t border-stone-100">
          denihandoko • Guru
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 p-3 flex flex-col gap-2 overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[7px] uppercase tracking-wider text-stone-400 font-semibold">
              Ruang Guru
            </div>
            <div className="font-bold text-stone-800 text-[10px]">denihandoko</div>
          </div>
          <span className="inline-flex items-center gap-1 bg-white border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full text-[7px] font-medium shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Terhubung
          </span>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-3 gap-1.5">
          <div className="bg-white border border-stone-200/80 rounded-md p-1.5">
            <div className="text-[6.5px] uppercase text-stone-400">Siswa</div>
            <div className="font-bold text-stone-800 text-[10px]">24</div>
          </div>
          <div className="bg-white border border-stone-200/80 rounded-md p-1.5">
            <div className="text-[6.5px] uppercase text-stone-400">Modul Lab</div>
            <div className="font-bold text-stone-800 text-[10px]">4</div>
          </div>
          <div className="bg-white border border-stone-200/80 rounded-md p-1.5">
            <div className="text-[6.5px] uppercase text-stone-400">Asesmen</div>
            <div className="font-bold text-stone-800 text-[10px]">12</div>
          </div>
        </div>

        {/* Active Chemistry Classes */}
        <div className="bg-white border border-stone-200/80 rounded-md p-2 flex-1 flex flex-col justify-center gap-1.5">
          <div className="text-[8px] font-semibold text-stone-700">Kelas kimia aktif</div>
          <div className="flex items-center justify-between bg-stone-50 border border-stone-200/70 rounded px-2 py-1">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-stone-800 text-[8.5px]">X-2</span>
              <span className="font-mono text-[7.5px] bg-stone-200/70 text-stone-700 px-1.5 py-0.5 rounded">
                CHEM-5J7VLM
              </span>
            </div>
            <span className="text-[7.5px] font-medium text-[#164e3f]">Buka →</span>
          </div>
          <div className="flex items-center justify-between bg-stone-50 border border-stone-200/70 rounded px-2 py-1">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-stone-800 text-[8.5px]">X-3</span>
              <span className="font-mono text-[7.5px] bg-stone-200/70 text-stone-700 px-1.5 py-0.5 rounded">
                CHEM-XTPN4Q
              </span>
            </div>
            <span className="text-[7.5px] font-medium text-[#164e3f]">Buka →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Uniform 16:9 Stylized Header Preview for Earlier Projects
 */
function EarlierProjectPreview({ type, title }) {
  const configs = {
    coffee: {
      icon: Coffee,
      bg: 'from-amber-950/90 via-stone-800 to-stone-900',
      accent: 'text-amber-300 bg-amber-400/15 border-amber-300/20',
      label: 'E-Commerce • Async Celery',
    },
    socomm: {
      icon: BarChart3,
      bg: 'from-slate-800 via-slate-800 to-indigo-950',
      accent: 'text-sky-300 bg-sky-400/15 border-sky-300/20',
      label: 'Agency Monitoring Portal',
    },
    staffing: {
      icon: Briefcase,
      bg: 'from-zinc-800 via-slate-800 to-slate-900',
      accent: 'text-emerald-300 bg-emerald-400/15 border-emerald-300/20',
      label: 'HR Recruitment System',
    },
    volunteer: {
      icon: Users,
      bg: 'from-slate-900 via-slate-800 to-teal-950',
      accent: 'text-teal-300 bg-teal-400/15 border-teal-300/20',
      label: 'Field Activity Tracking',
    },
    tourism: {
      icon: MapPin,
      bg: 'from-emerald-950 via-teal-900 to-slate-900',
      accent: 'text-emerald-200 bg-emerald-400/15 border-emerald-300/20',
      label: 'Regional Tourism Portal',
    },
    automotive: {
      icon: Car,
      bg: 'from-neutral-900 via-zinc-800 to-red-950/80',
      accent: 'text-rose-200 bg-rose-400/15 border-rose-300/20',
      label: 'Dealership Sales Catalog',
    },
  };

  const cfg = configs[type] || configs.socomm;
  const Icon = cfg.icon;

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${cfg.bg} p-5 flex flex-col justify-between relative overflow-hidden select-none`}
    >
      {/* Subtle Browser Window Dots */}
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
        </div>
        <span
          className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${cfg.accent}`}
        >
          {cfg.label}
        </span>
      </div>

      {/* Center Minimalist Brand Lockup */}
      <div className="flex items-center gap-3 z-10 mt-auto">
        <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white backdrop-blur-xs shrink-0">
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <div className="text-white font-semibold text-base tracking-tight truncate">
            {title}
          </div>
          <div className="text-white/60 text-xs">Web Application</div>
        </div>
      </div>

      {/* Decorative subtle grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '18px 18px',
        }}
      />
    </div>
  );
}

/**
 * Unified Project Visual Renderer
 * Renders real screenshot if `project.imageUrl` is provided, otherwise renders stylized mini-UI.
 */
function ProjectVisual({ project, heightClass = 'aspect-video' }) {
  if (project.imageUrl) {
    return (
      <div className={`w-full ${heightClass} bg-gray-100 overflow-hidden`}>
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className={`w-full ${heightClass} overflow-hidden border-b border-[#e5e7eb]`}>
      {project.previewType === 'umkm-pos' ? (
        <UmkmPosPreview />
      ) : project.previewType === 'kimifun' ? (
        <KimiFunPreview />
      ) : (
        <EarlierProjectPreview type={project.previewType} title={project.title} />
      )}
    </div>
  );
}

/**
 * Main Portfolio Application Component
 */
export default function App() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close modal with Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent background scrolling while modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => p.featured),
    []
  );

  const earlierProjects = useMemo(
    () => PROJECTS.filter((p) => !p.featured),
    []
  );

  const showFeaturedSection =
    activeFilter === 'All' || activeFilter === 'Featured (Latest)';
  const showEarlierSection =
    activeFilter === 'All' || activeFilter === 'Backend & Web Apps';

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#1f2937] flex flex-col font-sans antialiased">
      {/* =====================================================================
          TOP NAVIGATION BAR (Matches handole.github.io dark charcoal identity)
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#212529] text-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <span className="w-8 h-8 rounded-lg bg-[#2b3035] border border-white/15 flex items-center justify-center font-bold text-sm tracking-tight shadow-inner">
              <span className="text-white">d</span>
              <span className="text-sky-400">h</span>
            </span>
            <span className="font-bold text-lg tracking-tight text-white group-hover:text-gray-200 transition-colors">
              Handoko
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a
              href="https://handole.github.io/"
              className="text-gray-300 hover:text-white transition-colors"
            >
              About
            </a>
            <a
              href="https://handole.github.io/#experience"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Experience
            </a>
            <a
              href="#portfolio"
              aria-current="page"
              className="text-white font-semibold relative py-1 after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[#198754] after:rounded-full"
            >
              Portfolio
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/handole"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href="#download-cv"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#212529] transition-colors text-sm font-medium"
            >
              Download CV
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#212529] border-t border-white/10 px-4 pt-3 pb-4 space-y-2 text-sm">
            <a
              href="https://handole.github.io/"
              className="block py-2 text-gray-300 hover:text-white"
            >
              About
            </a>
            <a
              href="https://handole.github.io/#experience"
              className="block py-2 text-gray-300 hover:text-white"
            >
              Experience
            </a>
            <a
              href="#portfolio"
              className="block py-2 text-white font-semibold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Portfolio
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="block py-2 text-gray-300 hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/handole"
              target="_blank"
              rel="noreferrer"
              className="block py-2 text-gray-300 hover:text-white"
            >
              GitHub
            </a>
            <div className="pt-2">
              <a
                href="#download-cv"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 rounded-full border border-white/60 text-white hover:bg-white hover:text-[#212529] transition-colors font-medium"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </div>
        )}
      </header>

      {/* =====================================================================
          MAIN CONTENT
      ===================================================================== */}
      <main id="portfolio" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        {/* 1. Header & Filter Bar */}
        <section className="bg-white border border-[#e5e7eb] rounded-xl p-6 sm:p-8 shadow-xs mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1f2937]">
                Portfolio
              </h1>
              <p className="mt-2.5 text-base sm:text-lg text-gray-600 leading-relaxed">
                Selected production systems, full-stack web applications, and backend architectures.
              </p>
            </div>

            {/* Interactive Category Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#212529] text-white shadow-xs'
                        : 'bg-[#f8f9fa] text-gray-700 border border-[#e5e7eb] hover:bg-gray-100 hover:text-[#1f2937]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Featured & Latest Updates Section */}
        {showFeaturedSection && (
          <section className="mb-14" aria-labelledby="featured-heading">
            <div className="flex items-center justify-between gap-4 mb-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#164e3f]/10 text-[#164e3f]">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div>
                  <h2
                    id="featured-heading"
                    className="text-xl sm:text-2xl font-bold tracking-tight text-[#1f2937]"
                  >
                    Featured & Latest Updates
                  </h2>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#164e3f] bg-[#198754]/10 border border-[#198754]/20 px-3 py-1 rounded-full">
                2026 Highlights
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group bg-white border border-[#e5e7eb] rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-[#164e3f]/40 transition-all duration-200 flex flex-col cursor-pointer"
                >
                  {/* Visual Header with Floating Latest Update Badge */}
                  <div className="relative">
                    <ProjectVisual project={project} heightClass="aspect-[16/10]" />
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1.5 bg-[#164e3f] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                        {project.badge}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-lg sm:text-xl font-bold text-[#1f2937] group-hover:text-[#164e3f] transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </div>

                    <p className="mt-2.5 text-sm text-gray-600 leading-relaxed">
                      {project.summary}
                    </p>

                    {/* Key Technical Highlights */}
                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-gray-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#198754] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Pills */}
                    <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium bg-[#f8f9fa] text-gray-700 border border-[#e5e7eb] rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div
                      className="mt-5 flex flex-wrap items-center gap-2.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#164e3f] hover:bg-[#113d31] text-white text-sm font-medium transition-colors cursor-pointer"
                      >
                        View Details
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#e5e7eb] hover:bg-gray-50 text-gray-700 text-sm font-medium transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </a>
                      {project.demoUrl && project.demoUrl !== '#' && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#198754]/40 hover:bg-[#198754]/5 text-[#198754] text-sm font-medium transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 3. Selected Earlier Projects Section */}
        {showEarlierSection && (
          <section aria-labelledby="earlier-heading">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-200/80 text-gray-700">
                <Layers className="w-4 h-4" />
              </span>
              <div>
                <h2
                  id="earlier-heading"
                  className="text-xl sm:text-2xl font-bold tracking-tight text-[#1f2937]"
                >
                  Earlier Projects
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {earlierProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group bg-white border border-[#e5e7eb] rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-gray-300 transition-all duration-200 flex flex-col cursor-pointer"
                >
                  {/* Uniform 16:9 Preview Header */}
                  <ProjectVisual project={project} heightClass="aspect-video" />

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-[#1f2937] group-hover:text-[#164e3f] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">
                      {project.summary}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="mt-4 pt-3.5 border-t border-gray-100 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 text-xs font-medium bg-[#f8f9fa] text-gray-700 border border-[#e5e7eb] rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Footer Action */}
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <span className="font-medium text-[#164e3f] group-hover:underline inline-flex items-center gap-1">
                        View Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-gray-500 hover:text-[#1f2937] inline-flex items-center gap-1 text-xs font-medium"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* =====================================================================
          FOOTER (Matches handole.github.io footer)
      ===================================================================== */}
      <footer className="mt-14 border-t border-[#e5e7eb] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-sm text-gray-500">
          © 2026 Denih Handoko. Built with React.
        </div>
      </footer>

      {/* =====================================================================
          INTERACTIVE PROJECT DETAIL MODAL
      ===================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white border border-[#e5e7eb] rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Preview Header */}
            <div className="relative">
              <ProjectVisual project={selectedProject} heightClass="aspect-video" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-gray-800 shadow-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              {selectedProject.badge && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#164e3f] text-white text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  {selectedProject.badge}
                </span>
              )}
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-700 border border-gray-200">
                  {selectedProject.category}
                </span>
                <span>•</span>
                <span>{selectedProject.role}</span>
              </div>

              <h2
                id="modal-project-title"
                className="text-xl sm:text-2xl font-bold text-[#1f2937] leading-snug"
              >
                {selectedProject.title}
              </h2>

              <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed">
                {selectedProject.details || selectedProject.summary}
              </p>

              {/* Key Highlights */}
              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
                    Key Features & Architecture Highlights
                  </h3>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm text-gray-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#198754] shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-[#f8f9fa] text-gray-800 border border-[#e5e7eb] rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-7 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#212529] hover:bg-black text-white text-sm font-medium transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                  </a>
                  {selectedProject.demoUrl && selectedProject.demoUrl !== '#' ? (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#198754] hover:bg-[#157347] text-white text-sm font-medium transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Open Live Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gray-100 text-gray-500 text-xs font-medium">
                      Live Demo: Available upon request
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg border border-[#e5e7eb] text-gray-700 hover:bg-gray-50 text-sm font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}