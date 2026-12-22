export type PitchMode = 'recruiter' | 'engineering' | 'deepdive';

export type DomainId =
  | 'all'
  | 'fullstack'
  | 'backend'
  | 'mobile'
  | 'aiml'
  | 'research';

export interface DomainInfo {
  id: Exclude<DomainId, 'all'>;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  accentHex: string;
  accentBg: string;
  accentText: string;
  nodePos: { x: number; y: number }; // percentage 0..100 for interactive spatial explorer
  skills: string[];
}

export interface ProjectArchNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'api' | 'service' | 'data';
}

export interface ProjectTradeOff {
  component: string;
  chosen: string;
  alternative: string;
  why: string;
}

export interface ProjectQA {
  question: string;
  answer: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  year: string;
  type: string;
  badge: string;
  domains: Exclude<DomainId, 'all'>[];
  primaryDomain: Exclude<DomainId, 'all'>;
  featured: boolean;
  metrics: { label: string; value: string }[];
  techStack: string[];
  links: {
    github?: string;
    githubLabel?: string;
    live?: string;
    liveLabel?: string;
    paperNote?: string;
  };
  pitch: Record<PitchMode, {
    summary: string;
    bullets: string[];
  }>;
  architecture?: {
    caption: string;
    layers: { title: string; items: string[] }[];
    flowNote: string;
  };
  highlights?: { title: string; detail: string }[];
  tradeOffs?: ProjectTradeOff[];
  apiEndpoints?: { method: string; path: string; note: string }[];
  interviewQA?: ProjectQA[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  kind: 'Startup' | 'Internship';
  highlightBadge: string;
  tech: string[];
  bullets: string[];
  relatedProjectId?: string;
}

export interface AchievementItem {
  id: string;
  category: 'Competition' | 'Publication' | 'Leadership';
  title: string;
  org: string;
  period: string;
  detail: string;
  stamp: string;
}

export const PROFILE = {
  name: 'Nomula Srivar Reddy',
  firstName: 'Srivar',
  lastName: 'Reddy',
  monogram: 'NSR',
  title: 'Software Engineer & AI/ML Builder',
  location: 'Bengaluru, Karnataka, India',
  availability: 'Open to Software Engineering, Full-Stack & AI/ML Roles (2026 Grad)',
  email: 'nomulasrivar@gmail.com',
  phone: '+91-7013221344',
  github: 'https://github.com/nomulasrivar-dot',
  linkedin: 'https://linkedin.com/in/srivar-reddy-nomula',
  education: [
    {
      school: 'Amrita Vishwa Vidyapeetham, Bengaluru',
      degree: 'B.Tech in Computer Science and Engineering',
      period: 'Aug 2022 – May 2026',
      score: 'CGPA: 7.1 / 10',
    },
    {
      school: 'Valley Oak Junior College, Hyderabad',
      degree: 'Telangana State Board Intermediate (MPC)',
      period: '2020 – 2022',
      score: '96.7%',
    },
  ],
  heroPitch: {
    recruiter:
      'Computer Science graduate (May 2026) who ships end-to-end production software — co-founded a 10-minute food delivery startup live on Play Store & App Store, interned at Infosys InStep & Sourcesys, and published deep learning research at ICTCon 2025.',
    engineering:
      'Full-stack, mobile, and ML systems engineer focused on measurable performance: PostgreSQL & MongoDB query indexing, 4-tier RBAC APIs, offline-first Kotlin MVVM apps, Django REST + Razorpay webhook pipelines, and hybrid RAG search with Qdrant + Cross-Encoder reranking.',
    deepdive:
      'I build from data model to deployed interface: compound B-Tree indexes cutting collection scans from ~350ms to ~2ms, SQLAlchemy eager-loading removing N+1 queries (620ms → 94ms), hardware TYPE_STEP_COUNTER batching (~80% lower battery draw), and multi-backbone DenseUNet segmentation benchmarks.',
  } as Record<PitchMode, string>,
  quickStats: [
    { value: '5', label: 'Engineering Domains', sub: 'Full-Stack · Backend · Mobile · AI/ML · Research' },
    { value: '2', label: 'Live App Stores', sub: 'Google Play & App Store (Tenlly)' },
    { value: '2', label: 'Tech Internships', sub: 'Infosys InStep · Sourcesys' },
    { value: '1', label: 'Peer-Reviewed Paper', sub: 'ICTCon 2025 Publication' },
  ],
};

export const DOMAINS: DomainInfo[] = [
  {
    id: 'backend',
    label: 'Backend & Startup Systems',
    shortLabel: 'Backend',
    tagline: 'APIs, Concurrency, Payments & Enterprise Security',
    description:
      'Production Spring Boot, Django REST & Flask backends engineered with MySQL/PostgreSQL, pessimistic row locking, JWT/RBAC security, Razorpay webhooks, and audit trails.',
    accentHex: '#0F1115',
    accentBg: '#E6F4B8',
    accentText: '#2A3600',
    nodePos: { x: 24, y: 30 },
    skills: ['Java 21 / Spring Boot', 'Django REST Framework', 'Python / Flask', 'PostgreSQL & MySQL', 'Pessimistic Locking', 'JWT & RBAC', 'Redis'],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & Web Engineering',
    shortLabel: 'Full-Stack',
    tagline: 'MERN, React SPAs, Analytics & Cloud Deployment',
    description:
      'End-to-end web platforms combining responsive React 18 interfaces, RESTful Node/Express & Flask APIs, indexed databases, OAuth 2.0, and interactive Chart.js dashboards.',
    accentHex: '#1D4ED8',
    accentBg: '#DBEAFE',
    accentText: '#1E3A8A',
    nodePos: { x: 50, y: 20 },
    skills: ['React.js 18', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Chart.js', 'Google OAuth 2.0', 'Vercel & Render'],
  },
  {
    id: 'mobile',
    label: 'Mobile & Native Android',
    shortLabel: 'Mobile',
    tagline: 'Kotlin MVVM, Offline-First Sync & Flutter Apps',
    description:
      'Native Android health telemetry built on Room DB + Coroutines + SensorManager, plus cross-platform Flutter customer and driver apps shipped to both app stores.',
    accentHex: '#047857',
    accentBg: '#D1FAE5',
    accentText: '#064E3B',
    nodePos: { x: 78, y: 34 },
    skills: ['Kotlin', 'Android SDK (API 34)', 'MVVM & LiveData', 'Room DB (SQLite)', 'Coroutines & WorkManager', 'Flutter', 'Firebase Firestore'],
  },
  {
    id: 'aiml',
    label: 'AI / ML, NLP & Data Science',
    shortLabel: 'AI / ML',
    tagline: 'Hybrid RAG, Deep Learning, NLP & Classification',
    description:
      'Applied machine learning pipelines spanning Qdrant vector search with Cross-Encoder reranking, PyTorch medical segmentation, social-media NLP, and SVM modeling.',
    accentHex: '#B91C1C',
    accentBg: '#FEE2E2',
    accentText: '#7F1D1D',
    nodePos: { x: 34, y: 74 },
    skills: ['PyTorch', 'TensorFlow', 'LangChain', 'Hugging Face', 'Qdrant Vector DB', 'Scikit-learn', 'NLP / TF-IDF'],
  },
  {
    id: 'research',
    label: 'Research, Algorithms & Leadership',
    shortLabel: 'Research & DSA',
    tagline: 'ICTCon 2025, Competitive Coding & Mentorship',
    description:
      'Published conference research in medical image segmentation, top-3% inter-campus algorithmic programming performance, and active mentorship in CodeChef & Narthana clubs.',
    accentHex: '#6D28D9',
    accentBg: '#EDE9FE',
    accentText: '#4C1D95',
    nodePos: { x: 69, y: 72 },
    skills: ['C++ / Java / Python', 'Data Structures & Algorithms', 'OOP / DBMS / OS / CN', 'Academic Research', 'Technical Mentorship'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tenlly',
    title: 'Tenlly — 10-Minute Food Delivery Platform',
    subtitle: 'Co-Founder & Software Engineer · Bootstrapped Food-Tech Startup',
    role: 'Co-Founder & Full-Stack / Mobile / Backend Engineer',
    period: 'Nov 2025 – Dec 2026',
    year: '2025–26',
    type: 'Startup Product',
    badge: 'LIVE ON PLAY STORE & APP STORE',
    domains: ['backend', 'mobile', 'fullstack'],
    primaryDomain: 'backend',
    featured: true,
    metrics: [
      { label: 'Target Delivery', value: '10 min' },
      { label: 'Platforms Shipped', value: 'iOS + Android + Web' },
      { label: 'Payments', value: 'Razorpay Webhooks' },
    ],
    techStack: [
      'Flutter',
      'React.js',
      'Django REST Framework',
      'PostgreSQL',
      'Razorpay',
      'Firebase',
      'MSG91',
      'Google Maps API',
      'Railway',
      'Vercel',
    ],
    links: {
      github: 'https://github.com/nomulasrivar-dot',
      githubLabel: 'GitHub Profile',
      paperNote: 'Production startup codebase (private repo)',
    },
    pitch: {
      recruiter: {
        summary:
          'Co-founded and built a 10-minute food delivery startup end-to-end — customer app, driver app, operations admin portal, and payment-verified backend shipped to Google Play and App Store.',
        bullets: [
          'Published cross-platform Flutter customer and driver apps on both Google Play and App Store.',
          'Built Django REST + PostgreSQL APIs handling OTP login, menu catalog, live orders, and wallet.',
          'Integrated Razorpay with automated webhook verification and nearest-driver dispatch logic.',
        ],
      },
      engineering: {
        summary:
          'Multi-surface distributed ordering architecture connecting mobile clients, a React.js ops portal, third-party payment/SMS/mapping providers, and a relational PostgreSQL core.',
        bullets: [
          'Engineered OTP authentication with JWT issuance via MSG91, plus Firebase push notifications for order state transitions.',
          'Implemented automated Razorpay webhook signature verification to confirm payments idempotently before kitchen/driver dispatch.',
          'Built nearest-driver dispatch algorithm leveraging Google Maps APIs for live proximity routing and ETA tracking.',
        ],
      },
      deepdive: {
        summary:
          'Full product ownership across database integrity, real-time order lifecycle orchestration, webhook security, and multi-app release deployment on Railway & Vercel.',
        bullets: [
          'Decoupled client surfaces (Customer Flutter, Driver Flutter, Admin React.js) against a unified Django REST API contract backed by PostgreSQL.',
          'Separated order payment authorization from fulfillment dispatch via server-verified webhooks to eliminate client spoofing.',
          'Managed transactional wallet accounting, menu catalog state, and mobile deployment pipelines for both Android and iOS stores.',
        ],
      },
    },
    architecture: {
      caption: 'Multi-client food-tech platform connecting customers, delivery riders, and operations teams',
      layers: [
        { title: 'Client Surfaces', items: ['Customer App (Flutter · Play/App Store)', 'Driver App (Flutter · Live Routing)', 'Admin Portal (React.js · Vercel)'] },
        { title: 'API & Dispatch Core', items: ['Django REST Framework (Railway)', 'OTP Auth + JWT Service', 'Nearest-Driver Dispatch Engine'] },
        { title: 'Integrations', items: ['Razorpay Webhook Verifier', 'Google Maps Distance & Routes', 'MSG91 SMS · Firebase Push'] },
        { title: 'Data Store', items: ['PostgreSQL (Orders, Catalog, Wallets, Users)'] },
      ],
      flowNote: 'All order transitions trigger server-side validation, webhook confirmation, and push dispatch.',
    },
    highlights: [
      { title: '0 → 1 App Store Launch', detail: 'Shipped both customer-facing and rider-facing Flutter apps to Google Play and Apple App Store.' },
      { title: 'Reliable Payment Verification', detail: 'Automated Razorpay webhook verification prevents inconsistent order states on dropped mobile networks.' },
      { title: 'Geo-Dispatch Logic', detail: 'Nearest-driver dispatch integrates Google Maps APIs to minimize pickup-to-door time for 10-minute delivery SLAs.' },
    ],
  },
  {
    id: 'event-ticket-booking',
    title: 'Event Ticket Booking System',
    subtitle: 'Concurrency-Safe Backend REST API · Java 21, Spring Boot & MySQL',
    role: 'Backend Engineer (Individual Project)',
    period: '2026',
    year: '2026',
    type: 'Backend API System',
    badge: 'ZERO DOUBLE-BOOKING · SPRING BOOT',
    domains: ['backend'],
    primaryDomain: 'backend',
    featured: true,
    metrics: [
      { label: '10-Thread Test', value: '1 Win / 9× 409' },
      { label: 'REST Endpoints', value: '9 APIs' },
      { label: 'MySQL Schema', value: '4 Linked Tables' },
    ],
    techStack: [
      'Java 21',
      'Spring Boot 3.4',
      'Spring Security 6',
      'Spring Data JPA',
      'MySQL 8',
      'JWT (jjwt 0.12)',
      'BCrypt',
      'Jakarta Validation',
      'JUnit 5',
      'MockMvc',
      'H2',
      'Maven',
    ],
    links: {
      github: 'https://github.com/nomulasrivar-dot/Event_Ticket_Booking_System',
      githubLabel: 'View Repository',
    },
    pitch: {
      recruiter: {
        summary:
          'Complete Java 21 & Spring Boot backend REST API for event management and seat booking — engineered to prevent double bookings under heavy parallel traffic with MySQL row locking and JWT security.',
        bullets: [
          'Built 9 RESTful APIs across 4 linked MySQL tables (`users`, `events`, `seats`, `bookings`) with foreign keys & indexes.',
          'Prevented race conditions via `@Transactional` + `PESSIMISTIC_WRITE` (`SELECT ... FOR UPDATE`), verified by a 10-thread test.',
          'Enforced stateless JWT auth, BCrypt hashing, server-side `USER`/`ADMIN` RBAC, and centralized JSON error handling.',
        ],
      },
      engineering: {
        summary:
          'Clean layered backend (`controller` → `service` → `repository` → `database`) using Spring Boot 3.4, Spring Security 6, MySQL 8, and JUnit 5 concurrency/security integration tests.',
        bullets: [
          'Serialized simultaneous booking & cancellation requests on the same seat row using `findForUpdate()` (`LockModeType.PESSIMISTIC_WRITE`).',
          'Hardened RBAC with `SecurityConfig` + server-assigned `USER` role on registration so clients cannot self-escalate to `ADMIN`.',
          'Verified with `BookingConcurrencyTest` (10 parallel threads → 1 confirmed booking, 9 `SeatAlreadyBookedException` / HTTP 409).',
        ],
      },
      deepdive: {
        summary:
          'Eliminates check-then-act race conditions on both booking and cancellation paths using exclusive InnoDB row locks inside single ACID transactions.',
        bullets: [
          'Acquires `SELECT ... FOR UPDATE` on `seats` inside `@Transactional`; waiting threads observe `SeatStatus.BOOKED` immediately post-commit.',
          'Applies the exact same seat row lock on `DELETE /api/bookings/{id}` so releasing a seat cannot race with an incoming booking.',
          'Eagerly loads lazy event associations inside the transaction boundary and uses `idx_bookings_user_id` & `(seat_id, status)` indexes.',
        ],
      },
    },
    architecture: {
      caption: 'Layered Spring Boot 3.4 backend serializing concurrent seat mutations with InnoDB row locks',
      layers: [
        { title: 'REST Controllers (9 Endpoints)', items: ['AuthController (Register / Login)', 'EventController (Events / Seats)', 'BookingController (Book / Me / Cancel)'] },
        { title: 'Security & Validation', items: ['Spring Security 6 Filter Chain', 'JwtAuthenticationFilter (jjwt)', 'Jakarta Validation · GlobalExceptionHandler'] },
        { title: 'Transactional Service Layer', items: ['AuthService (BCrypt · USER default)', 'EventService (ADMIN catalog)', 'BookingService (@Transactional + lock)'] },
        { title: 'Persistence (MySQL 8 / H2 Tests)', items: ['SeatRepository (PESSIMISTIC_WRITE)', '4 Tables + Unique & FK Constraints', 'Composite Indexes'] },
      ],
      flowNote: 'Both booking and cancellation acquire `SELECT ... FOR UPDATE` on the seat row inside `@Transactional` to guarantee zero double bookings.',
    },
    highlights: [
      { title: '10-Thread Concurrency Proof', detail: '`BookingConcurrencyTest` launches 10 threads via `CountDownLatch` onto the same `VIP-1` seat and asserts exactly 1 `CONFIRMED` booking and 9 `SeatAlreadyBookedException` failures.' },
      { title: 'Anti-Escalation RBAC', detail: 'Registration ignores any client-supplied `role` field and assigns `USER` server-side; `SecurityAccessTest` verifies `USER` receives `403` on admin endpoints.' },
      { title: 'Clean Error Contracts', detail: 'Centralized `@RestControllerAdvice` (`GlobalExceptionHandler`) maps domain exceptions (`409`, `403`, `404`, validation errors) to consistent JSON responses.' },
    ],
    tradeOffs: [
      {
        component: 'Concurrency Control',
        chosen: 'PESSIMISTIC_WRITE',
        alternative: 'No Lock / Optimistic Lock',
        why: 'Acquires `SELECT ... FOR UPDATE` on the contested seat row so losing threads fail predictably with `409 Conflict` instead of double-booking or forcing retry storms on hot seats.',
      },
      {
        component: 'Backend Stack',
        chosen: 'Java 21 + Spring Boot 3.4',
        alternative: 'Node / Express',
        why: 'Strong compile-time typing, mature Spring Security 6 filter chains, declarative `@Transactional` boundaries, and first-class JPA lock annotations.',
      },
      {
        component: 'Test Database',
        chosen: 'H2 (MySQL Mode)',
        alternative: 'External MySQL Only',
        why: 'Keeps `mvn test` fast, isolated, and reproducible in CI while honoring MySQL compatibility syntax and locking semantics.',
      },
    ],
    apiEndpoints: [
      { method: 'POST', path: '/api/auth/register', note: 'Public · BCrypt hash · always assigns USER role' },
      { method: 'POST', path: '/api/auth/login', note: 'Public · returns signed Bearer JWT' },
      { method: 'GET', path: '/api/events', note: 'Public · upcoming events ordered by date' },
      { method: 'GET', path: '/api/events/{id}/seats', note: 'Public · seats & AVAILABLE/BOOKED status' },
      { method: 'POST', path: '/api/events', note: 'ADMIN · create new event' },
      { method: 'POST', path: '/api/events/{id}/seats', note: 'ADMIN · add seats (unique event+seat_number)' },
      { method: 'POST', path: '/api/bookings', note: 'Auth · row-locked atomic seat booking (409 on race)' },
      { method: 'GET', path: '/api/bookings/me', note: 'Auth · caller booking history with details' },
      { method: 'DELETE', path: '/api/bookings/{id}', note: 'Owner · locked cancel & release back to AVAILABLE' },
    ],
    interviewQA: [
      {
        question: 'How does the system prevent double booking when 10 users click the same seat simultaneously?',
        answer:
          '`BookingService.book()` runs inside `@Transactional` and fetches the seat via `seatRepository.findForUpdate(seatId)` annotated with `@Lock(LockModeType.PESSIMISTIC_WRITE)`. MySQL issues `SELECT ... FOR UPDATE`, blocking the other 9 transactions until the first commits `SeatStatus.BOOKED`; waiting callers then read `BOOKED` and receive `409 Conflict` (`SeatAlreadyBookedException`).',
      },
      {
        question: 'Why does cancellation also acquire the seat row lock?',
        answer:
          'Locking the same `seats` row inside `cancel()` ensures releasing a seat from `BOOKED` to `AVAILABLE` cannot interleave with a concurrent booking attempt, keeping booking status and seat status strictly consistent.',
      },
      {
        question: 'How do you stop a user from registering themselves as ADMIN?',
        answer:
          '`AuthService` always assigns `Role.USER` server-side regardless of any `role` property in the JSON payload. `SecurityAccessTest` explicitly tests that self-registration ignores client-supplied `role: "ADMIN"` and returns `403` on admin routes.',
      },
    ],
  },
  {
    id: 'upskill-vision',
    title: 'UpSkill Vision — Enterprise L&D Platform',
    subtitle: 'Infosys InStep Internship · Full-Stack & RBAC System',
    role: 'Software Engineering Intern',
    period: 'Dec 2024 – Feb 2025',
    year: '2025',
    type: 'Internship Project',
    badge: '620ms → 94ms API LATENCY',
    domains: ['fullstack', 'backend'],
    primaryDomain: 'fullstack',
    featured: true,
    metrics: [
      { label: 'API Latency Cut', value: '620ms → 94ms' },
      { label: 'JS Bundle Size', value: '1.4MB → 410KB' },
      { label: 'RBAC Access Tiers', value: '4 Roles' },
    ],
    techStack: ['React.js 18', 'Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'JWT', 'RBAC', 'Chart.js'],
    links: {
      github: 'https://github.com/nomulasrivar-dot/UpSkill-Vision',
      githubLabel: 'View Repository',
    },
    pitch: {
      recruiter: {
        summary:
          'Built during my Infosys InStep internship: an enterprise Learning & Development platform enabling course tracking, quizzes, role-based permissions, and manager analytics dashboards.',
        bullets: [
          'Designed 4-tier RBAC separating HR Admin, Instructor, Manager, and Participant workflows.',
          'Built an immutable audit trail logging every administrative course and role modification.',
          'Cut initial bundle size from 1.4MB to 410KB and reduced API latency from 620ms to 94ms.',
        ],
      },
      engineering: {
        summary:
          'Modular React 18 SPA backed by Flask WSGI REST APIs and SQLAlchemy/PostgreSQL, architected around 7 core modules from enrollment tracking to team skill heatmaps.',
        bullets: [
          'Enforced authorization via custom Flask `@token_required` and `@role_required` decorators mirrored by React Router protected routes.',
          'Implemented route-level lazy loading (`React.lazy` + `Suspense`) and memoized Chart.js views to improve First Contentful Paint by ~38%.',
          'Eliminated SQLAlchemy N+1 query patterns with `joinedload` and composite `(user_id, course_id)` indexing.',
        ],
      },
      deepdive: {
        summary:
          'Enterprise-grade transactional correctness: atomic audit diffs inside the same DB transaction, sequential module locking, and idempotent quiz scoring.',
        bullets: [
          'Audit logs serialize `old_state` vs `new_state` JSON diffs inside the same `db.session` transaction so zero un-audited mutations occur.',
          'Quiz submissions guard against duplicate writes via client lock + `with_for_update()` checks, with `sessionStorage` answer recovery.',
          'Course schedule engine auto-computes `projected_end_date` from `start_date + duration_weeks` and updates completion status atomically at 100%.',
        ],
      },
    },
    architecture: {
      caption: '7-module enterprise LMS with 4-tier RBAC and immutable audit partitioning',
      layers: [
        { title: 'Role Workspaces (React 18)', items: ['HR Admin Suite', 'Instructor Course Studio', 'Manager Team Heatmaps', 'Participant Player'] },
        { title: 'Security & Routing', items: ['Protected Routes (React Router v6)', 'Axios JWT Interceptor', 'Flask @role_required Decorators'] },
        { title: 'Backend Services (Flask)', items: ['Course & Schedule Engine', 'Progress & Quiz Scoring', 'Immutable Audit Logger'] },
        { title: 'Relational Persistence', items: ['PostgreSQL via SQLAlchemy ORM', 'Joinedload Queries', 'Append-Only Audit Log Table'] },
      ],
      flowNote: 'All mutations serialize JSON state diffs inside the same SQL transaction as the data change.',
    },
    tradeOffs: [
      {
        component: 'Backend Framework',
        chosen: 'Flask (Python)',
        alternative: 'Django',
        why: 'Lightweight WSGI footprint gave direct control over custom RBAC decorators and SQLAlchemy session lifecycles without monolithic unused middleware.',
      },
      {
        component: 'Database',
        chosen: 'PostgreSQL',
        alternative: 'MongoDB',
        why: 'Strict relational integrity across courses → modules → quizzes → enrollments and manager hierarchies required foreign keys, JOINs, and ACID guarantees.',
      },
      {
        component: 'State Management',
        chosen: 'Context API + useReducer',
        alternative: 'Redux Toolkit',
        why: 'Centralized auth claims, role helpers, and notifications with zero external boilerplate and smaller JS bundle.',
      },
    ],
    apiEndpoints: [
      { method: 'POST', path: '/api/auth/login', note: 'Issues stateless JWT with user_id, role & exp' },
      { method: 'GET', path: '/api/courses?filter=enrolled', note: 'Catalog with computed enrollment badges' },
      { method: 'POST', path: '/api/courses', note: 'HR_ADMIN / INSTRUCTOR create + projected_end_date' },
      { method: 'PUT', path: '/api/courses/:id', note: 'Updates course + writes atomic AuditLog JSON diff' },
      { method: 'POST', path: '/api/quizzes/:id/submit', note: 'Scores assessment (>=70% pass) with row lock' },
      { method: 'GET', path: '/api/manager/team-progress', note: 'Aggregated KPIs & at-risk learner detection' },
    ],
    interviewQA: [
      {
        question: 'How did you enforce RBAC in both backend and frontend?',
        answer:
          'Custom `@token_required` and `@role_required` Flask decorators validate JWT signatures, attach `g.current_user`, and abort with HTTP 403 when unauthorized. On React, `<ProtectedRoute>` mirrors those role checks for clean UX.',
      },
      {
        question: 'How did you cut page load times and drop API latency from 620ms to 94ms?',
        answer:
          'Split heavy admin/manager bundles via `React.lazy()` (1.4MB → 410KB, ~38% faster FCP), memoized Chart.js views with `useMemo`/`React.memo`, and replaced N+1 SQLAlchemy loops with `joinedload` and composite indexing.',
      },
    ],
  },
  {
    id: 'expense-tracking',
    title: 'Financial Expense Tracking & Analytics',
    subtitle: 'Full-Stack Lead (Group Project) · MERN Platform',
    role: 'Full-Stack Lead & Backend Architect',
    period: 'Mar 2026 – May 2026',
    year: '2026',
    type: 'Group Project',
    badge: '350ms → 2ms INDEXED QUERIES',
    domains: ['fullstack', 'backend'],
    primaryDomain: 'fullstack',
    featured: true,
    metrics: [
      { label: 'Query Speedup', value: '350ms → 2ms' },
      { label: 'Auth Security', value: 'JWT + OAuth 2.0' },
      { label: 'Chart Payload', value: '~200B Aggregated' },
    ],
    techStack: ['React.js 18', 'Vite', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Mongoose', 'JWT', 'Google OAuth 2.0', 'Chart.js', 'Render'],
    links: {
      github: 'https://github.com/nomulasrivar-dot/Financial-Expense-Tracking',
      githubLabel: 'View Repository',
    },
    pitch: {
      recruiter: {
        summary:
          'Full-stack personal finance web app deployed on Render with MongoDB Atlas. Supports income/expense logging, Google Sign-In, budget alerts, and interactive spending analytics.',
        bullets: [
          'Architected REST APIs, Mongoose schemas, aggregation dashboards, and Render deployment.',
          'Implemented hybrid authentication combining email/password JWT with Google OAuth 2.0.',
          'Optimized database queries using compound indexes to maintain instant analytics even at scale.',
        ],
      },
      engineering: {
        summary:
          'Event-driven MERN architecture that pushes financial aggregations directly into MongoDB Atlas pipelines so the React client renders 60 FPS Canvas charts from tiny payloads.',
        bullets: [
          'Added compound B-Tree index `{ user: 1, date: -1 }`, turning full COLLSCANs (~350ms at 100k docs) into O(log N) IXSCANs (~2ms).',
          'Built `$match → $group → $sort → $project` pipelines returning pre-aggregated category and 12-month cash-flow series.',
          'Hardened APIs with `express-mongo-sanitize`, `helmet`, `express-rate-limit` (10 req / 15m), and 12-round `bcryptjs` hashing.',
        ],
      },
      deepdive: {
        summary:
          'Defense-in-depth Node/Express API + OpenID Connect token verification with MongoDB document atomicity and memoized React 18 concurrent filtering.',
        bullets: [
          'Google ID tokens are cryptographically verified server-side via `google-auth-library` (`verifyIdToken`) before minting a 7-day app JWT.',
          'Single-document write atomicity handles expense ingestion cleanly while polymorphic subdocuments accommodate varied receipt metadata.',
          'Chart.js renders on HTML5 `<canvas>` wrapped in `React.memo`, preventing DOM bloat and unnecessary re-renders during table filtering.',
        ],
      },
    },
    architecture: {
      caption: 'Server-side MongoDB aggregation pipeline feeding hardware-accelerated Chart.js views',
      layers: [
        { title: 'React 18 SPA (Vite)', items: ['Auth & Google OAuth Callback', 'Paginated Transaction Manager', 'Chart.js Doughnut & Trend Canvas'] },
        { title: 'Express Security Layer', items: ['Helmet + Strict CORS', 'Rate Limiter & NoSQL Sanitizer', 'JWT + OAuth Verify Middleware'] },
        { title: 'API Controllers', items: ['Transaction CRUD & Validator', 'Analytics Aggregation Engine', 'Budget Variance Checker'] },
        { title: 'MongoDB Atlas', items: ['Users Collection', 'Transactions ({user:1, date:-1})', 'Budgets Collection'] },
      ],
      flowNote: 'Pre-aggregated JSON (~200 bytes) replaces transferring thousands of raw documents to the browser.',
    },
    tradeOffs: [
      {
        component: 'Database',
        chosen: 'MongoDB (Mongoose)',
        alternative: 'PostgreSQL',
        why: 'Polymorphic expense metadata (receipts, tags, vendor details) and native JSON `$group` aggregation pipelines avoided sparse relational columns and multi-join overhead.',
      },
      {
        component: 'Visualization',
        chosen: 'Chart.js (Canvas)',
        alternative: 'D3.js (SVG)',
        why: 'HTML5 Canvas rendering keeps memory flat and animations at 60 FPS without hundreds of heavy SVG DOM nodes.',
      },
      {
        component: 'Authentication',
        chosen: 'JWT + Google OAuth 2.0',
        alternative: 'Server Sessions',
        why: 'Stateless Bearer tokens enable frictionless decoupled API calls with one-click OpenID Connect onboarding.',
      },
    ],
    apiEndpoints: [
      { method: 'POST', path: '/api/auth/register', note: 'Email/password registration (bcryptjs 12 rounds)' },
      { method: 'POST', path: '/api/auth/google', note: 'Verifies Google idToken → issues 7-day JWT' },
      { method: 'GET', path: '/api/transactions', note: 'Paginated & filtered timeline using compound index' },
      { method: 'GET', path: '/api/analytics/category', note: 'MongoDB aggregation breakdown by category' },
      { method: 'GET', path: '/api/analytics/monthly', note: '12-month income vs expense cash-flow trend' },
      { method: 'GET', path: '/api/budgets/status', note: 'Threshold monitoring & variance alerts' },
    ],
    interviewQA: [
      {
        question: 'Why did compound indexing matter here?',
        answer:
          '99% of reads are scoped to a user sorted newest-first. `{ user: 1, date: -1 }` satisfies both predicate and sort order via B-Tree IXSCAN (~2ms vs ~350ms COLLSCAN at 100k records).',
      },
      {
        question: 'How do you defend against NoSQL injection and brute force?',
        answer:
          '`express-mongo-sanitize` strips `$` and `.` keys, Mongoose enforces strict schema types, `express-rate-limit` caps login at 10 tries/15 min, and `helmet` sets hardened headers.',
      },
    ],
  },
  {
    id: 'fittrack',
    title: 'FitTrack — Native Android Health Monitor',
    subtitle: 'Individual Project · Offline-First Kotlin MVVM',
    role: 'Mobile Engineer (Individual Project)',
    period: 'May 2025 – Aug 2025',
    year: '2025',
    type: 'Native Android App',
    badge: '~80% LOWER SENSOR BATTERY',
    domains: ['mobile'],
    primaryDomain: 'mobile',
    featured: true,
    metrics: [
      { label: 'Battery Savings', value: '~80% lower' },
      { label: 'Architecture', value: 'Offline-First MVVM' },
      { label: 'Sync Engine', value: 'WorkManager + Firestore' },
    ],
    techStack: ['Kotlin', 'Android SDK (API 34)', 'MVVM', 'Room DB', 'LiveData', 'Coroutines', 'Retrofit2', 'WorkManager', 'Firebase Firestore', 'MPAndroidChart'],
    links: {
      github: 'https://github.com/nomulasrivar-dot/FitTrack',
      githubLabel: 'View Repository',
    },
    pitch: {
      recruiter: {
        summary:
          'Offline-first native Android fitness app built in Kotlin. Tracks real-time steps, calories, and activity trends via hardware sensors with seamless cloud backup to Firebase.',
        bullets: [
          'Follows Google’s official Modern Android Development (MVVM) architecture with Room DB.',
          'Continues tracking accurately with zero internet and auto-syncs when reconnected.',
          'Visualizes daily and weekly health telemetry using smooth MPAndroidChart graphs.',
        ],
      },
      engineering: {
        summary:
          'Hardware-integrated Android application using `TYPE_STEP_COUNTER` batching, Room DB as the Single Source of Truth (SSOT), Coroutines (`Dispatchers.IO`), and Retrofit2 + Firestore sync.',
        bullets: [
          'Replaced `TYPE_STEP_DETECTOR` with hardware hub `TYPE_STEP_COUNTER` delta math (`current - baseline`), reducing CPU wakeups by ~80%.',
          'Decoupled UI via `ViewModel` + lifecycle-aware `LiveData`, eliminating memory leaks across screen rotations.',
          'Implemented network-constrained `WorkManager` workers to batch-sync `isSynced = 0` Room entities using Last-Write-Wins timestamps.',
        ],
      },
      deepdive: {
        summary:
          'Built for Android Doze resilience and compile-time safety — Foreground Services for active workouts, `maxReportLatencyUs` sensor batching, and coroutine structured concurrency.',
        bullets: [
          'Room DAOs expose compile-time verified SQL returning reactive `LiveData<List<DailyMetricEntity>>` streams.',
          'Active workout sessions promote tracking to a Foreground Service so the OS Low-Memory Killer never drops telemetry.',
          'Retrofit2 + OkHttp interceptors inject JWT headers cleanly on REST endpoints alongside Firestore cloud backups.',
        ],
      },
    },
    architecture: {
      caption: 'Offline-first MVVM architecture with Room DB acting as Single Source of Truth',
      layers: [
        { title: 'View Layer (XML / ViewBinding)', items: ['MainActivity & DashboardFragment', 'MPAndroidChart Weekly Splines'] },
        { title: 'ViewModel Layer', items: ['FitnessViewModel (Survives Rotation)', 'Lifecycle-Aware LiveData Streams'] },
        { title: 'Repository (SSOT)', items: ['FitnessRepository (Dispatchers.IO)', 'Last-Write-Wins Conflict Resolver'] },
        { title: 'Local & Cloud Sources', items: ['Room DB (SQLite) + SensorManager', 'WorkManager + Retrofit2 + Firestore'] },
      ],
      flowNote: 'All writes persist locally first with `isSynced = false`, syncing automatically once connectivity returns.',
    },
    tradeOffs: [
      {
        component: 'Hardware Sensor',
        chosen: 'TYPE_STEP_COUNTER',
        alternative: 'TYPE_STEP_DETECTOR',
        why: 'Batches steps inside the low-power sensor hub DSP instead of waking the main CPU per step (~80% lower battery drain).',
      },
      {
        component: 'Local Storage',
        chosen: 'Room Database',
        alternative: 'SharedPreferences / Raw SQL',
        why: 'Provides compile-time SQL verification, structured entity mapping, and reactive LiveData streams off the main thread.',
      },
      {
        component: 'Concurrency',
        chosen: 'Kotlin Coroutines',
        alternative: 'RxJava / AsyncTask',
        why: 'Lightweight structured concurrency tied to `viewModelScope`, auto-cancelling background jobs when cleared.',
      },
    ],
    interviewQA: [
      {
        question: 'How do you keep Android Doze mode from killing step tracking?',
        answer:
          'Three layers: sensor hub batching (`maxReportLatencyUs`), promoting active workout sessions to a Foreground Service with a persistent notification, and scheduling cloud sync via constrained `WorkManager`.',
      },
      {
        question: 'Why LiveData with Room instead of manual callbacks?',
        answer:
          'LiveData is lifecycle-aware and only updates active UI observers (`STARTED`/`RESUMED`), integrating natively with Room DAOs to prevent memory leaks and stale views.',
      },
    ],
  },
  {
    id: 'semantic-search',
    title: 'Semantic Search & Hybrid RAG Engine',
    subtitle: 'Sourcesys Data Science Internship · Production Retrieval Pipeline',
    role: 'Data Science Intern',
    period: 'Apr 2026 – Jun 2026',
    year: '2026',
    type: 'Internship Project',
    badge: 'HYBRID RAG + RERANKING',
    domains: ['aiml', 'fullstack'],
    primaryDomain: 'aiml',
    featured: true,
    metrics: [
      { label: 'Vector DB', value: 'Qdrant' },
      { label: 'Reranker', value: 'Cross-Encoder' },
      { label: 'Caching Layer', value: 'Redis' },
    ],
    techStack: ['Python', 'Hugging Face', 'LangChain', 'Qdrant', 'Cross-Encoder', 'Redis', 'React.js'],
    links: {
      github: 'https://github.com/nomulasrivar-dot',
      githubLabel: 'GitHub Profile',
      paperNote: 'Built during Sourcesys Internship, Bengaluru',
    },
    pitch: {
      recruiter: {
        summary:
          'Built a production-style semantic search application during my Sourcesys Data Science Internship that retrieves contextually accurate answers from large unstructured document collections.',
        bullets: [
          'Combined Hugging Face embeddings, LangChain orchestration, and Qdrant vector database.',
          'Added Cross-Encoder reranking and Redis caching to improve relevance while lowering query latency.',
          'Built an interactive React.js search interface integrated end-to-end with the retrieval pipeline.',
        ],
      },
      engineering: {
        summary:
          'Two-stage hybrid retrieval architecture: fast dense vector candidate fetch from Qdrant followed by high-precision Cross-Encoder reranking and Redis cache lookup.',
        bullets: [
          'Embedded large unstructured corpora using Hugging Face transformer models indexed inside Qdrant.',
          'Layered Redis caching in front of repeated semantic queries to reduce average response latency.',
          'Connected the backend pipeline to a responsive React.js interface for real-time context-aware search.',
        ],
      },
      deepdive: {
        summary:
          'Balances bi-encoder recall speed against cross-encoder pairwise scoring accuracy, avoiding heavy inference cost on hot queries via Redis.',
        bullets: [
          'Bi-encoder embeddings scale sub-linearly in Qdrant for initial candidate retrieval.',
          'Cross-Encoder scores `(query, chunk)` pairs jointly for sharper top-K semantic ranking.',
          'Production-ready React.js UI surfaces ranked passages cleanly with low perceived latency.',
        ],
      },
    },
    architecture: {
      caption: 'Two-stage hybrid retrieval pipeline with caching and interactive search UI',
      layers: [
        { title: 'Frontend Client', items: ['React.js Interactive Search UI'] },
        { title: 'Orchestration & Cache', items: ['LangChain Pipeline', 'Redis Query Cache'] },
        { title: 'Retrieval & Ranking', items: ['Hugging Face Embeddings', 'Qdrant Vector DB', 'Cross-Encoder Reranker'] },
      ],
      flowNote: 'Cache hits return immediately; misses retrieve candidates from Qdrant and rerank before caching.',
    },
  },
  {
    id: 'resdenseatt-unet',
    title: 'ResDenseAtt-UNet for Dental Segmentation',
    subtitle: 'Peer-Reviewed Research · Accepted at ICTCon 2025',
    role: 'Co-Author & Deep Learning Researcher',
    period: '2025',
    year: '2025',
    type: 'Published Research',
    badge: 'PUBLISHED · ICTCON 2025',
    domains: ['aiml', 'research'],
    primaryDomain: 'aiml',
    featured: true,
    metrics: [
      { label: 'Venue', value: 'ICTCon 2025' },
      { label: 'Backbones Tested', value: '3 CNN Families' },
      { label: 'Framework', value: 'PyTorch' },
    ],
    techStack: ['PyTorch', 'Deep Learning', 'DenseUNet', 'Attention Gates', 'EfficientNet-B0', 'EfficientNetV2-B0', 'MobileNetV2'],
    links: {
      github: 'https://github.com/nomulasrivar-dot',
      githubLabel: 'GitHub Profile',
      paperNote: 'Accepted & Published at ICTCon Conference 2025',
    },
    pitch: {
      recruiter: {
        summary:
          'Co-authored and published a peer-reviewed deep learning paper at ICTCon 2025 introducing an attention-enhanced DenseUNet architecture for accurate dental X-ray segmentation.',
        bullets: [
          'Designed ResDenseAtt-UNet combining residual, dense, and attention mechanisms for medical imaging.',
          'Benchmarked EfficientNet-B0, EfficientNetV2-B0, and MobileNetV2 backbones systematically.',
          'Published at ICTCon 2025 conference proceedings.',
        ],
      },
      engineering: {
        summary:
          'Medical image segmentation model built in PyTorch with custom preprocessing, augmentation pipelines, and multi-backbone ablation comparisons.',
        bullets: [
          'Combined dense feature reuse with residual skip paths and attention gates to focus on fine dental boundary regions.',
          'Standardized training/evaluation pipelines across EfficientNet-B0, EfficientNetV2-B0, and MobileNetV2.',
          'Engineered custom preprocessing and augmentation routines to strengthen generalization on noisy radiographs.',
        ],
      },
      deepdive: {
        summary:
          'Addresses class boundary ambiguity and low contrast in dental X-rays by pairing multi-scale dense connections with attention-weighted skip gating.',
        bullets: [
          'Evaluated trade-offs between lightweight inference (MobileNetV2) and higher-capacity feature extractors (EfficientNetV2-B0).',
          'Mitigated overfitting across finite medical imaging datasets through targeted radiographic augmentations.',
        ],
      },
    },
  },
  {
    id: 'paris-olympics-nlp',
    title: 'Sentiment Analysis — Paris 2024 Olympics',
    subtitle: 'NLP & Text Mining on Large-Scale Social Media Reactions',
    role: 'Data Science & NLP Developer',
    period: '2025',
    year: '2025',
    type: 'AI / NLP Project',
    badge: 'NLP & TEXT MINING',
    domains: ['aiml'],
    primaryDomain: 'aiml',
    featured: false,
    metrics: [
      { label: 'Classes', value: 'Pos / Neu / Neg' },
      { label: 'Techniques', value: 'NER + Clustering' },
      { label: 'Stack', value: 'Python NLP' },
    ],
    techStack: ['Python', 'NLP', 'Bag-of-Words', 'N-grams', 'Named Entity Recognition', 'Clustering', 'Matplotlib / Seaborn'],
    links: {
      github: 'https://github.com/nomulasrivar-dot',
      githubLabel: 'GitHub Profile',
    },
    pitch: {
      recruiter: {
        summary:
          'Analyzed large-scale social media reactions to the Paris 2024 Olympics, classifying comments into positive, neutral, and negative sentiment and surfacing trending public opinion clusters.',
        bullets: [
          'Built end-to-end sentiment classification across positive, neutral, and negative classes.',
          'Used NER, N-grams, and clustering to uncover athletes, events, and themes driving conversation.',
        ],
      },
      engineering: {
        summary:
          'Exploratory text mining pipeline combining Bag-of-Words, N-gram phrase extraction, Named Entity Recognition, and unsupervised clustering.',
        bullets: [
          'Cleaned noisy social media text and extracted entity/topic signals with NER and N-gram analysis.',
          'Visualized sentiment distribution shifts and topic clusters across large comment volumes.',
        ],
      },
      deepdive: {
        summary:
          'Multi-method NLP workflow correlating lexical features (BoW / N-grams) with entity extraction and clustering to separate event-level sentiment spikes from baseline chatter.',
        bullets: [
          'Supports drill-down from aggregate polarity down to named entities and topic clusters.',
        ],
      },
    },
  },
  {
    id: 'spoken-confidence-ml',
    title: 'Assessing Confidence for Spoken Answers (ML)',
    subtitle: 'Classical ML Benchmark · 91% Accuracy with SVM + TF-IDF',
    role: 'Machine Learning Engineer',
    period: '2024',
    year: '2024',
    type: 'ML Project',
    badge: '91% ACCURACY (SVM)',
    domains: ['aiml', 'research'],
    primaryDomain: 'aiml',
    featured: false,
    metrics: [
      { label: 'Best Accuracy', value: '91%' },
      { label: 'Winning Model', value: 'SVM + TF-IDF' },
      { label: 'Models Benchmarked', value: '4 Classifiers' },
    ],
    techStack: ['Python', 'Scikit-learn', 'TF-IDF', 'SVM', 'Random Forest', 'XGBoost', 'AdaBoost', 'Pandas'],
    links: {
      github: 'https://github.com/nomulasrivar-dot',
      githubLabel: 'GitHub Profile',
    },
    pitch: {
      recruiter: {
        summary:
          'Built a machine learning classifier to detect speaker confidence directly from transcribed answers, benchmarking four models and achieving 91% accuracy with SVM.',
        bullets: [
          'Benchmarked SVM, Random Forest, XGBoost, and AdaBoost on TF-IDF text representations.',
          'Achieved 91% classification accuracy with the tuned SVM model.',
        ],
      },
      engineering: {
        summary:
          'End-to-end Scikit-learn experimentation pipeline comparing linear margin classifiers against tree-based ensembles on sparse high-dimensional TF-IDF matrices.',
        bullets: [
          'Built reproducible feature extraction and cross-model evaluation benchmarks.',
          'Demonstrated SVM’s margin strength over ensemble trees on sparse text vectors.',
        ],
      },
      deepdive: {
        summary:
          'Systematic comparison showing why linear/kernel margin methods outperform axis-aligned tree splits on high-dimensional, sparse TF-IDF linguistic cues.',
        bullets: [
          'Evaluated across SVM, Random Forest, XGBoost, and AdaBoost with consistent feature splits.',
        ],
      },
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'sourcesys',
    company: 'Sourcesys',
    role: 'Data Science Intern',
    period: 'Apr 2026 – Jun 2026',
    location: 'Bengaluru, India',
    kind: 'Internship',
    highlightBadge: 'HYBRID RAG · VECTOR SEARCH',
    tech: ['Hugging Face', 'LangChain', 'Qdrant', 'Cross-Encoder', 'Redis', 'React.js'],
    bullets: [
      'Developed a semantic search engine using Hugging Face embeddings, LangChain, and Qdrant vector database for context-aware retrieval across large unstructured datasets.',
      'Implemented a hybrid retrieval pipeline with Cross-Encoder reranking and Redis caching, improving search relevance and reducing average query latency.',
      'Built an interactive React.js interface integrated with the end-to-end scalable semantic search pipeline.',
    ],
    relatedProjectId: 'semantic-search',
  },
  {
    id: 'tenlly-exp',
    company: 'Tenlly',
    role: 'Co-Founder & Software Engineer',
    period: 'Nov 2025 – Dec 2026',
    location: 'Bengaluru, India',
    kind: 'Startup',
    highlightBadge: 'PLAY STORE & APP STORE',
    tech: ['Flutter', 'React.js', 'Django REST', 'PostgreSQL', 'Razorpay', 'Google Maps', 'Firebase', 'MSG91', 'Railway', 'Vercel'],
    bullets: [
      'Co-founded and engineered a 10-minute food delivery platform, publishing customer and driver apps on Google Play and App Store.',
      'Built Django REST APIs with PostgreSQL for OTP auth (JWT), menu catalog, real-time orders, and wallet.',
      'Integrated Razorpay payment gateway with automated webhook verification and implemented nearest-driver dispatch algorithm.',
      'Built cross-platform Flutter apps and React.js admin portal integrated with Firebase, MSG91, and Google Maps APIs.',
    ],
    relatedProjectId: 'tenlly',
  },
  {
    id: 'infosys',
    company: 'Infosys InStep',
    role: 'Software Engineering Intern',
    period: 'Dec 2024 – Feb 2025',
    location: 'Bengaluru, India',
    kind: 'Internship',
    highlightBadge: 'ENTERPRISE RBAC · 4-TIER',
    tech: ['React.js', 'Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'RESTful APIs', 'RBAC'],
    bullets: [
      'Built UpSkill Vision, a full-stack L&D platform enabling continuous learning, quizzes, and live course tracking.',
      'Designed and implemented a 4-tier RBAC system (HR Admin, Instructor, Manager, Participant) with secure RESTful APIs and audit trails.',
      'Optimized responsive UI state management and SQL queries — cutting bundle size (1.4MB → 410KB) and API latency (620ms → 94ms).',
    ],
    relatedProjectId: 'upskill-vision',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ictcon',
    category: 'Publication',
    title: 'ResDenseAtt-UNet: An Attention-Enhanced DenseUNet Model for Dental Segmentation',
    org: 'ICTCon Conference',
    period: '2025',
    detail: 'Peer-reviewed research paper accepted and published, benchmarking CNN backbones for medical dental X-ray segmentation.',
    stamp: 'PUBLISHED',
  },
  {
    id: 'codechef-dastaan',
    category: 'Competition',
    title: '2nd Place — Algorithmic Coding Challenge',
    org: 'CodeChef Club · Dastaan, Amrita Vishwa Vidyapeetham',
    period: '2024',
    detail: 'Secured runner-up finish in competitive algorithmic problem solving.',
    stamp: 'RANK #2',
  },
  {
    id: 'intercampus',
    category: 'Competition',
    title: 'Top 3% — Inter-Campus Coding Championship',
    org: 'CodeChef Club (All Amrita Campuses)',
    period: '2024',
    detail: 'Placed in the top 3 percent across all Amrita university campuses.',
    stamp: 'TOP 3%',
  },
  {
    id: 'codechef-lead',
    category: 'Leadership',
    title: 'Senior Executive & Executive — CodeChef Club',
    org: 'Amrita Vishwa Vidyapeetham',
    period: '2023 – 2025',
    detail: 'Mentored 30+ junior students in Data Structures, Algorithms, competitive programming, and AI/ML projects.',
    stamp: '30+ MENTORED',
  },
  {
    id: 'narthana',
    category: 'Leadership',
    title: 'Senior Executive — Narthana Club',
    org: 'Amrita Vishwa Vidyapeetham',
    period: '2023 – 2024',
    detail: 'Organized cultural competitions & workshops, coordinating 15+ member teams for events with 200+ attendees.',
    stamp: '200+ ATTENDEES',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Languages',
    items: ['C++', 'Java', 'Python', 'JavaScript', 'SQL', 'Kotlin'],
  },
  {
    title: 'Frontend & Mobile',
    items: ['React.js 18', 'Vite', 'Flutter', 'Android SDK', 'MVVM / LiveData', 'HTML / CSS', 'Chart.js'],
  },
  {
    title: 'Backend & APIs',
    items: ['Java 21', 'Spring Boot 3.4', 'Spring Security 6', 'Spring Data JPA', 'Node.js', 'Express.js', 'Django REST', 'Flask', 'RESTful APIs', 'JWT & OAuth 2.0', 'RBAC', 'Razorpay Webhooks'],
  },
  {
    title: 'Databases & Cloud',
    items: ['PostgreSQL', 'MongoDB Atlas', 'MySQL', 'Redis', 'Room (SQLite)', 'Firebase', 'Qdrant Vector DB', 'Railway', 'Vercel', 'Render'],
  },
  {
    title: 'AI / ML & Data Science',
    items: ['PyTorch', 'TensorFlow', 'LangChain', 'Hugging Face', 'Cross-Encoder Reranking', 'Scikit-learn', 'NLP / TF-IDF', 'Pandas / NumPy'],
  },
  {
    title: 'CS Fundamentals & Tools',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'JUnit 5 & MockMvc', 'Maven', 'Git & GitHub', 'VS Code', 'Jupyter'],
  },
];
