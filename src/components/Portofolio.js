import React, { useState, useMemo } from 'react';
import { Row, Col, Card, CardBody, Button, Modal, ModalBody } from 'reactstrap';
import {
  ExternalLink,
  Github,
  Sparkles,
  CheckCircle2,
  X,
  ArrowUpRight,
  FlaskConical,
  Coffee,
  BarChart3,
  Briefcase,
  Users,
  MapPin,
  Car,
  ShieldCheck,
  Layers,
} from 'lucide-react';
import './Portofolio.css';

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
    imageUrl: '',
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
    githubUrl: 'https://github.com/handole/umkm_pos',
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
    imageUrl: '',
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
    techStack: ['Python', 'FastAPI', 'Vue.js', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/handole/chemistfun',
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

function UmkmPosPreview() {
  return (
    <div className="mini-ui">
      <div className="mini-ui-sidebar">
        <div>
          <div className="d-flex align-items-center mb-2" style={{ gap: '6px' }}>
            <span className="mini-ui-brand-icon">UP</span>
            <div style={{ lineHeight: 1.15 }}>
              <div className="font-weight-bold text-dark" style={{ fontSize: '9px' }}>
                UMKM POS
              </div>
              <div className="text-muted" style={{ fontSize: '7px' }}>
                Retail Store
              </div>
            </div>
          </div>
          <div>
            <div className="mini-ui-nav-active mb-1">Ringkasan Operasional</div>
            <div className="mini-ui-nav-item">Kasir POS &amp; Shift</div>
            <div className="mini-ui-nav-item">Katalog Produk</div>
            <div className="mini-ui-nav-item">Stok &amp; Pembelian</div>
            <div className="mini-ui-nav-item">Absensi &amp; Penggajian</div>
          </div>
        </div>
        <div className="pt-2 border-top">
          <div className="font-weight-bold text-dark" style={{ fontSize: '8px' }}>
            Super Admin
          </div>
          <div className="text-muted" style={{ fontSize: '7px' }}>
            MAIN-01 • Utama
          </div>
        </div>
      </div>

      <div className="mini-ui-main">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <div className="font-weight-bold text-dark" style={{ fontSize: '10px' }}>
              Ringkasan Operasional
            </div>
            <div className="text-muted" style={{ fontSize: '7px' }}>
              UMKM Retail Store (Default)
            </div>
          </div>
          <span
            className="text-white px-2 py-1 rounded"
            style={{ backgroundColor: '#164e3f', fontSize: '7px', fontWeight: 600 }}
          >
            Live Sync
          </span>
        </div>

        <div className="mini-ui-kpi-grid">
          <div className="mini-ui-card">
            <div className="text-muted" style={{ fontSize: '7px' }}>
              Omzet Bersih
            </div>
            <div className="font-weight-bold text-dark" style={{ fontSize: '9px' }}>
              Rp 14.8M
            </div>
          </div>
          <div className="mini-ui-card">
            <div className="text-muted" style={{ fontSize: '7px' }}>
              Laba Kotor
            </div>
            <div className="font-weight-bold" style={{ fontSize: '9px', color: '#164e3f' }}>
              Rp 4.2M
            </div>
          </div>
          <div className="mini-ui-card">
            <div className="text-muted" style={{ fontSize: '7px' }}>
              Status Shift Kasir
            </div>
            <div className="font-weight-bold text-success" style={{ fontSize: '8px' }}>
              ● Aktif
            </div>
          </div>
        </div>

        <div className="mini-ui-card flex-fill d-flex flex-column justify-content-between">
          <div className="d-flex align-items-center justify-content-between mb-1">
            <span className="font-weight-bold text-dark d-flex align-items-center" style={{ fontSize: '8px', gap: '4px' }}>
              <ShieldCheck size={11} color="#164e3f" />
              Outlet &amp; Hak Akses Akun (15)
            </span>
            <span className="text-muted" style={{ fontSize: '7px' }}>
              RBAC
            </span>
          </div>
          <div className="d-flex flex-wrap" style={{ gap: '4px' }}>
            {[
              'pos:checkout',
              'pos:shift',
              'inventory:approve-opname',
              'payroll:finalize',
              'user:manage',
            ].map((perm) => (
              <span key={perm} className="mini-ui-perm-chip">
                {perm}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KimiFunPreview() {
  return (
    <div className="mini-ui kimifun">
      <div className="mini-ui-sidebar">
        <div>
          <div className="d-flex align-items-center mb-2" style={{ gap: '6px' }}>
            <span className="mini-ui-brand-icon kimifun-icon">
              <FlaskConical size={11} />
            </span>
            <div style={{ lineHeight: 1.15 }}>
              <div className="font-weight-bold text-dark" style={{ fontSize: '9px' }}>
                KimiFun
              </div>
              <div className="text-muted" style={{ fontSize: '7px' }}>
                Lab kimia virtual
              </div>
            </div>
          </div>
          <div>
            <div className="mini-ui-nav-active kimifun-active mb-1">Dashboard</div>
            <div className="mini-ui-nav-item">Kelas</div>
            <div className="mini-ui-nav-item">Modul belajar</div>
            <div className="mini-ui-nav-item">Lab virtual</div>
            <div className="mini-ui-nav-item">Kuis &amp; asesmen</div>
          </div>
        </div>
        <div className="text-muted pt-2 border-top" style={{ fontSize: '7px' }}>
          denihandoko • Guru
        </div>
      </div>

      <div className="mini-ui-main">
        <div className="d-flex align-items-center justify-content-between">
          <div>
            <div className="text-muted text-uppercase font-weight-bold" style={{ fontSize: '7px' }}>
              Ruang Guru
            </div>
            <div className="font-weight-bold text-dark" style={{ fontSize: '10px' }}>
              denihandoko
            </div>
          </div>
          <span
            className="bg-white border border-success text-success px-2 py-1 rounded-pill"
            style={{ fontSize: '7px', fontWeight: 600 }}
          >
            ● Terhubung
          </span>
        </div>

        <div className="mini-ui-kpi-grid">
          <div className="mini-ui-card">
            <div className="text-muted text-uppercase" style={{ fontSize: '6.5px' }}>
              Siswa
            </div>
            <div className="font-weight-bold text-dark" style={{ fontSize: '10px' }}>
              24
            </div>
          </div>
          <div className="mini-ui-card">
            <div className="text-muted text-uppercase" style={{ fontSize: '6.5px' }}>
              Modul Lab
            </div>
            <div className="font-weight-bold text-dark" style={{ fontSize: '10px' }}>
              4
            </div>
          </div>
          <div className="mini-ui-card">
            <div className="text-muted text-uppercase" style={{ fontSize: '6.5px' }}>
              Asesmen
            </div>
            <div className="font-weight-bold text-dark" style={{ fontSize: '10px' }}>
              12
            </div>
          </div>
        </div>

        <div className="mini-ui-card flex-fill d-flex flex-column justify-content-center" style={{ gap: '6px' }}>
          <div className="font-weight-bold text-dark" style={{ fontSize: '8px' }}>
            Kelas kimia aktif
          </div>
          <div className="mini-ui-class-row">
            <div className="d-flex align-items-center" style={{ gap: '6px' }}>
              <span className="font-weight-bold text-dark" style={{ fontSize: '8.5px' }}>
                X-2
              </span>
              <span className="mini-ui-perm-chip">CHEM-5J7VLM</span>
            </div>
            <span style={{ fontSize: '7.5px', fontWeight: 600, color: '#164e3f' }}>Buka →</span>
          </div>
          <div className="mini-ui-class-row">
            <div className="d-flex align-items-center" style={{ gap: '6px' }}>
              <span className="font-weight-bold text-dark" style={{ fontSize: '8.5px' }}>
                X-3
              </span>
              <span className="mini-ui-perm-chip">CHEM-XTPN4Q</span>
            </div>
            <span style={{ fontSize: '7.5px', fontWeight: 600, color: '#164e3f' }}>Buka →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EarlierProjectPreview({ type, title }) {
  const configs = {
    coffee: { icon: Coffee, bgClass: 'earlier-bg-coffee', label: 'E-Commerce • Async Celery' },
    socomm: { icon: BarChart3, bgClass: 'earlier-bg-socomm', label: 'Agency Monitoring Portal' },
    staffing: { icon: Briefcase, bgClass: 'earlier-bg-staffing', label: 'HR Recruitment System' },
    volunteer: { icon: Users, bgClass: 'earlier-bg-volunteer', label: 'Field Activity Tracking' },
    tourism: { icon: MapPin, bgClass: 'earlier-bg-tourism', label: 'Regional Tourism Portal' },
    automotive: { icon: Car, bgClass: 'earlier-bg-automotive', label: 'Dealership Sales Catalog' },
  };

  const cfg = configs[type] || configs.socomm;
  const Icon = cfg.icon;

  return (
    <div className={`earlier-preview ${cfg.bgClass}`}>
      <div className="d-flex align-items-center justify-content-between">
        <div className="earlier-preview-dots">
          <span className="earlier-preview-dot" />
          <span className="earlier-preview-dot" />
          <span className="earlier-preview-dot" />
        </div>
        <span className="earlier-preview-badge">{cfg.label}</span>
      </div>

      <div className="d-flex align-items-center mt-auto" style={{ gap: '12px' }}>
        <div className="earlier-preview-icon">
          <Icon size={20} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div className="font-weight-bold text-truncate" style={{ fontSize: '15px' }}>
            {title}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.65)' }}>Web Application</div>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ project, featured = false }) {
  return (
    <div className={`portfolio-visual-wrap ${featured ? 'featured-ratio' : ''}`}>
      <div className="portfolio-visual-inner">
        {project.imageUrl ? (
          <img src={project.imageUrl} alt={project.title} loading="lazy" />
        ) : project.previewType === 'umkm-pos' ? (
          <UmkmPosPreview />
        ) : project.previewType === 'kimifun' ? (
          <KimiFunPreview />
        ) : (
          <EarlierProjectPreview type={project.previewType} title={project.title} />
        )}
      </div>
    </div>
  );
}

const Portofolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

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
    <div className="py-3">
      {/* Header & Filter Bar */}
      <section className="portfolio-header-card mb-4">
        <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end" style={{ gap: '1rem' }}>
          <div>
            <h2 className="font-weight-bold text-dark mb-2">Portfolio</h2>
            <p className="text-secondary mb-0" style={{ fontSize: '15.5px' }}>
              Selected production systems, full-stack web applications, and backend architectures.
            </p>
          </div>

          <div
            className="d-flex flex-wrap align-items-center"
            style={{ gap: '8px' }}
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
                  className={`portfolio-filter-btn ${isActive ? 'active' : ''}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured & Latest Updates Section */}
      {showFeaturedSection && (
        <section className="mb-5" aria-labelledby="featured-heading">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div className="d-flex align-items-center" style={{ gap: '10px' }}>
              <span className="portfolio-section-icon featured">
                <Sparkles size={16} />
              </span>
              <h4 id="featured-heading" className="font-weight-bold text-dark mb-0">
                Featured &amp; Latest Updates
              </h4>
            </div>
            <span className="d-none d-sm-inline-block portfolio-highlight-pill">
              2026 Highlights
            </span>
          </div>

          <Row>
            {featuredProjects.map((project) => (
              <Col lg="6" key={project.id} className="mb-4">
                <Card
                  className="h-100 portfolio-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="position-relative">
                    <ProjectVisual project={project} featured />
                    {project.badge && (
                      <span className="portfolio-latest-badge">
                        <span className="portfolio-badge-dot" />
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <CardBody className="d-flex flex-column p-4">
                    <h5 className="font-weight-bold text-dark mb-2">{project.title}</h5>
                    <p className="text-secondary mb-3" style={{ fontSize: '14px', lineHeight: 1.6 }}>
                      {project.summary}
                    </p>

                    <ul className="list-unstyled mb-3">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="d-flex align-items-start mb-1 text-dark"
                          style={{ fontSize: '13px', gap: '8px' }}
                        >
                          <CheckCircle2 size={15} color="#198754" className="flex-shrink-0 mt-1" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="d-flex flex-wrap pt-3 mt-auto border-top mb-3" style={{ gap: '6px' }}>
                      {project.techStack.map((tech) => (
                        <span key={tech} className="portfolio-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div
                      className="d-flex flex-wrap align-items-center"
                      style={{ gap: '8px' }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Button
                        size="sm"
                        className="portfolio-btn-primary d-inline-flex align-items-center"
                        style={{ gap: '6px' }}
                        onClick={() => setSelectedProject(project)}
                      >
                        View Details
                        <ArrowUpRight size={15} />
                      </Button>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center"
                        style={{ gap: '6px' }}
                      >
                        <Github size={15} />
                        GitHub
                      </a>
                      {project.demoUrl && project.demoUrl !== '#' && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-outline-success btn-sm d-inline-flex align-items-center"
                          style={{ gap: '6px' }}
                        >
                          <ExternalLink size={15} />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      )}

      {/* Earlier Projects Section */}
      {showEarlierSection && (
        <section aria-labelledby="earlier-heading">
          <div className="d-flex align-items-center mb-3" style={{ gap: '10px' }}>
            <span className="portfolio-section-icon earlier">
              <Layers size={16} />
            </span>
            <h4 id="earlier-heading" className="font-weight-bold text-dark mb-0">
              Earlier Projects
            </h4>
          </div>

          <Row>
            {earlierProjects.map((project) => (
              <Col md="6" lg="4" key={project.id} className="mb-4">
                <Card
                  className="h-100 portfolio-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <ProjectVisual project={project} />

                  <CardBody className="d-flex flex-column">
                    <h5 className="font-weight-bold text-dark mb-2" style={{ fontSize: '17px' }}>
                      {project.title}
                    </h5>
                    <p
                      className="text-secondary flex-fill mb-3"
                      style={{ fontSize: '13.5px', lineHeight: 1.55 }}
                    >
                      {project.summary}
                    </p>

                    <div className="d-flex flex-wrap pt-2 border-top mb-3" style={{ gap: '6px' }}>
                      {project.techStack.map((tech) => (
                        <span key={tech} className="portfolio-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="d-flex align-items-center justify-content-between">
                      <span
                        className="font-weight-bold d-inline-flex align-items-center"
                        style={{ fontSize: '13px', color: '#164e3f', gap: '4px' }}
                      >
                        View Details
                        <ArrowUpRight size={14} />
                      </span>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="text-muted d-inline-flex align-items-center"
                        style={{ fontSize: '12.5px', gap: '4px' }}
                      >
                        <Github size={14} />
                        Code
                      </a>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
        </section>
      )}

      {/* Interactive Project Detail Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        toggle={() => setSelectedProject(null)}
        size="lg"
        centered
      >
        {selectedProject && (
          <>
            <div className="position-relative">
              <ProjectVisual project={selectedProject} />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="portfolio-modal-close"
              >
                <X size={18} />
              </button>
              {selectedProject.badge && (
                <span
                  className="portfolio-latest-badge"
                  style={{ right: 'auto', left: '12px' }}
                >
                  <Sparkles size={13} color="#6ee7b7" />
                  {selectedProject.badge}
                </span>
              )}
            </div>

            <ModalBody className="p-4">
              <div className="d-flex flex-wrap align-items-center text-muted mb-2" style={{ fontSize: '12.5px', gap: '8px' }}>
                <span className="portfolio-tech-pill">{selectedProject.category}</span>
                <span>•</span>
                <span>{selectedProject.role}</span>
              </div>

              <h4 className="font-weight-bold text-dark mb-3">{selectedProject.title}</h4>
              <p className="text-secondary mb-4" style={{ fontSize: '14.5px', lineHeight: 1.65 }}>
                {selectedProject.details || selectedProject.summary}
              </p>

              {selectedProject.highlights && selectedProject.highlights.length > 0 && (
                <div className="mb-4">
                  <h6 className="text-uppercase text-muted font-weight-bold mb-2" style={{ fontSize: '11.5px', letterSpacing: '0.05em' }}>
                    Key Features &amp; Architecture Highlights
                  </h6>
                  <ul className="list-unstyled mb-0">
                    {selectedProject.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="d-flex align-items-start mb-2 text-dark"
                        style={{ fontSize: '13.5px', gap: '8px' }}
                      >
                        <CheckCircle2 size={16} color="#198754" className="flex-shrink-0 mt-1" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mb-4">
                <h6 className="text-uppercase text-muted font-weight-bold mb-2" style={{ fontSize: '11.5px', letterSpacing: '0.05em' }}>
                  Tech Stack
                </h6>
                <div className="d-flex flex-wrap" style={{ gap: '6px' }}>
                  {selectedProject.techStack.map((tech) => (
                    <span key={tech} className="portfolio-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-top d-flex flex-wrap align-items-center justify-content-between" style={{ gap: '10px' }}>
                <div className="d-flex flex-wrap align-items-center" style={{ gap: '8px' }}>
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm d-inline-flex align-items-center"
                    style={{ gap: '6px' }}
                  >
                    <Github size={15} />
                    View on GitHub
                  </a>
                  {selectedProject.demoUrl && selectedProject.demoUrl !== '#' ? (
                    <a
                      href={selectedProject.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-success btn-sm d-inline-flex align-items-center"
                      style={{ gap: '6px' }}
                    >
                      <ExternalLink size={15} />
                      Open Live Demo
                    </a>
                  ) : (
                    <span className="portfolio-tech-pill text-muted">
                      Live Demo: Available upon request
                    </span>
                  )}
                </div>

                <Button
                  outline
                  color="secondary"
                  size="sm"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </Button>
              </div>
            </ModalBody>
          </>
        )}
      </Modal>
    </div>
  );
};

export default Portofolio;
