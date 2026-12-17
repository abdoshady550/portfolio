import type {
  ExperienceItem,
  NavLinkItem,
  ProcessItem,
  ProjectItem,
  SkillGroupItem,
} from '../types/portfolio';

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'Architecture', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const portfolio = {
  personal: {
    name: 'Abdelrahman Shady',
    fullName: 'Abdelrahman Mahmoud Shady',
    role: 'Software Engineer | .NET Backend & Flutter Developer',
    shortRole: '.NET Backend & Systems Engineer',
    location: 'Cairo, Egypt',
    availability: 'Open to Backend (.NET) & Full-Stack Opportunities',
    photo: 'images/abdelrahman_profile.jpg',
  },
  social: {
    github: 'https://github.com/abdoshady550',
    linkedin: 'https://www.linkedin.com/in/abdoshady',
    email: 'abdoshady550@gmail.com',
    phone: '+201068318382',
  },
  hero: {
    eyebrow: '.NET 10 MICROSERVICES  ·  DISTRIBUTED SYSTEMS  ·  FLUTTER',
    headlineLine1: 'Engineering resilient',
    headlineItalic: '.NET backends',
    headlineLine2: '& mobile platforms.',
    intro:
      'Software Engineer & .NET Backend Developer architecting multi-tenant ASP.NET Core microservices, transactional outbox pipelines, zero-allocation OpenTelemetry observability, and Clean Architecture Flutter apps.',
    cvUrl: 'Abdelrahman_Shady_Resume.pdf',
    cvDocxUrl: 'Abdelrahman_Shady_Resume.docx',
    metrics: [
      { value: '6+', label: 'Production & Enterprise Systems' },
      { value: '7+', label: 'Enterprise Healthcare Microservices' },
      { value: '200+', label: 'Automated Unit & Integration Tests' },
    ],
  },
  about: {
    lead: "I'm Abdelrahman Mahmoud Shady, a Computer Science graduate (Menoufia University) focused on building production-grade distributed .NET systems and end-to-end mobile platforms.",
    body: 'At Meccano, I engineered core microservices for the YuMed healthcare SaaS platform—spanning Booking, Patient Access, Mobile Integration Gateways, Transactional Outbox event pipelines, and zero-allocation OpenTelemetry metrics—and led the .NET 10 Mobile Backend and Flutter v2.0 Patient App from architecture to release.',
    pillars: [
      {
        title: 'Distributed .NET Architecture',
        text: 'Clean & Hexagonal Architecture, CQRS with Wolverine/MediatR, YARP Gateways, RabbitMQ, Transactional Outbox, and PostgreSQL/SQL Server.',
      },
      {
        title: 'Observability & Reliability',
        text: 'Zero-allocation OpenTelemetry metrics, Prometheus/Grafana/Loki/Tempo stacks, idempotency filters, rate limiting, and Testcontainers.',
      },
      {
        title: 'End-to-End Mobile Delivery',
        text: 'Cross-platform Flutter v2.0 apps with BLoC/Cubit, GoRouter, fpdart, biometric vault security, FCM push, and EN/AR localization.',
      },
    ],
  },
  skillGroups: [
    {
      id: 'backend',
      index: '01',
      title: 'Backend & Distributed (.NET)',
      subtitle: 'Microservices, CQRS, gateways & messaging',
      items: [
        'C# / .NET 9 & .NET 10',
        'ASP.NET Core Web API',
        'Wolverine (CQRS & AOT)',
        'MediatR & FluentValidation',
        'YARP API Gateway',
        'OpenIddict (OAuth2 / OIDC)',
        'SignalR & gRPC',
        'GraphQL (HotChocolate) & OData',
        'RabbitMQ & Transactional Outbox',
        'Rate Limiting & Idempotency',
        'Mapster & QuestPDF',
      ],
    },
    {
      id: 'data-ops',
      index: '02',
      title: 'Data, Observability & Testing',
      subtitle: 'Persistence, zero-alloc telemetry & automated QA',
      items: [
        'PostgreSQL & SQL Server',
        'EF Core 10 & Temporal Tables',
        'Redis & HybridCache',
        'MongoDB Read Snapshots',
        'OpenTelemetry & Serilog',
        'Prometheus · Grafana · Loki · Tempo',
        '.NET Aspire & Docker Compose',
        'Testcontainers (Postgres / RabbitMQ)',
        'xUnit · NUnit · NSubstitute · Moq',
        'NBomber Load Testing',
        'Azure DevOps & GitHub Actions',
      ],
    },
    {
      id: 'mobile-arch',
      index: '03',
      title: 'Flutter Mobile & Architecture',
      subtitle: 'Cross-platform apps & engineering standards',
      items: [
        'Flutter & Dart 3',
        'BLoC / Cubit & Equatable',
        'Clean & Hexagonal Architecture',
        'GoRouter & GetIt / Injectable',
        'Dio · Freezed · fpdart',
        'Firebase Admin & FCM Push',
        'Biometric Vault & Secure Storage',
        'Localization (EN / AR)',
        'SOLID · DDD · Result Pattern',
        'StyleCop & SonarAnalyzer',
        'Blazor WASM · JS · HTML/CSS',
      ],
    },
  ] as readonly SkillGroupItem[],
  experience: [
    {
      title: 'Back-End Software Engineer (.NET & Mobile Systems)',
      company: 'Meccano',
      dates: 'Feb 2026 — Present',
      location: 'Cairo, Egypt',
      description:
        'Core backend engineer on the YuMed multi-tenant healthcare SaaS platform and lead engineer for the YuMed Patient Mobile Backend (.NET 10) and Flutter v2.0 mobile platform.',
      highlights: [
        'Engineered core services across YuMed Enterprise microservices (Booking, Patient, Catalog, Identity, EMR, Notification, Common), shipping the full /integration/v1 mobile gateway with tenant resolution, idempotency, rate limiting, and EN/AR RFC-7807 error contracts.',
        'Engineered a Transactional Outbox pipeline for appointment lifecycle events with kill-switch gating, fail-closed mobile clinic checks, capped exponential back-off, and parked-row recovery.',
        'Unified zero-allocation OpenTelemetry IServiceMetrics across all services (eliminating hot-path heap array and closure allocations) and hardened Kubernetes-safe EF Core migration CLI jobs.',
        'Architected and delivered YuMed Mobile Backend (.NET 10, EF Core 10, PostgreSQL, Wolverine AOT, RabbitMQ, .NET Aspire, FCM, Testcontainers) and shipped v2.0 of the Flutter patient app (13 feature modules, BLoC, biometric vault).',
      ],
    },
    {
      title: 'Full-Stack Developer Intern',
      company: 'National Data Management',
      dates: 'Nov 2025 — Jan 2026',
      location: 'Cairo, Egypt',
      description:
        'Contributed to full-stack web features and RESTful ASP.NET Core backend services in an agile enterprise engineering environment.',
      highlights: [
        'Built and integrated ASP.NET Core APIs with SQL Server and Entity Framework Core following Clean Architecture and Repository/Unit of Work patterns.',
        'Collaborated on frontend integration, debugging, code reviews, and unit/integration testing.',
      ],
    },
    {
      title: 'Technical Support Specialist',
      company: 'Telecom Egypt (WE)',
      dates: 'Jan 2024 — Jul 2025',
      location: 'Cairo, Egypt',
      description:
        'Diagnosed complex network and service incidents under high-volume SLAs while sharpening structured root-cause analysis and stakeholder communication.',
      highlights: [
        'Resolved escalated technical incidents systematically using structured troubleshooting and clear cross-team documentation.',
        'Transitioned into full-time software engineering by completing intensive ASP.NET Core architecture diplomas and shipping production APIs.',
      ],
    },
  ] as readonly ExperienceItem[],
  projects: [
    {
      id: 'yumed-platform',
      name: 'YuMed Enterprise Healthcare Platform',
      type: 'Flagship · Multi-Tenant Microservices (.NET)',
      category: 'backend',
      year: '2026',
      featured: true,
      description:
        'Enterprise multi-tenant healthcare SaaS backend powering clinics across Booking, Patient, EMR, Catalog, Identity, Notification, Media, and OCR microservices with YARP Gateway and full OpenTelemetry observability.',
      story:
        'Engineered the entire Mobile Integration Platform (INT-01 to INT-09), transactional appointment event outbox, zero-allocation telemetry metrics, and Booking/EMR service boundary migrations.',
      role: 'Core Backend Engineer (.NET)',
      metrics: [
        { value: 'Multi-Tenant', label: 'Healthcare SaaS' },
        { value: '7+ APIs', label: 'Microservices' },
        { value: '0-Alloc', label: 'OTel Metrics Hot Path' },
      ],
      challenges: [
        {
          challenge:
            'Hot-path metric recordings allocated params arrays and closure delegates on every multi-tag call (login, booking, SMS) and multi-module hosts overwrote ServiceMetricsOptions.',
          solution:
            'Engineered zero-allocation struct-based 1-tag & 2-tag IServiceMetrics overloads using static state-tuple lambdas and added DI registration guards to preserve primary host meter options.',
        },
        {
          challenge:
            'Clinic appointment state transitions (check-in, cancel, revert, dismiss) needed guaranteed async delivery to the mobile platform without leaking ineligible clinic data.',
          solution:
            'Built a Transactional Outbox pipeline with atomic emission, fail-closed mobile-clinic eligibility checks at dispatch time, kill-switch gating, capped exponential back-off, and parked-row handling.',
        },
        {
          challenge:
            'Exposing multi-tenant clinic APIs safely to external mobile backends required strict isolation, brute-force protection, and bilingual error contracts.',
          solution:
            'Implemented YARP /integration/v1 routing, a mobile-enabled tenant directory & resolver, per-IP fixed-window rate limits (600/300/30 RPM), idempotency filters, atomic OTP attempt counters, and EN/AR RFC-7807 errors.',
        },
      ],
      tech: [
        'ASP.NET Core',
        'PostgreSQL & EF Core',
        'YARP Gateway',
        'OpenIddict',
        'RabbitMQ',
        'Transactional Outbox',
        'OpenTelemetry',
        'Prometheus & Grafana',
        'NBomber',
        'Docker & K8s Jobs',
      ],
      features: [
        'Full /integration/v1 gateway with tenant resolver, idempotency filter, kill switches, and localized EN/AR RFC-7807 errors',
        'Transactional Outbox for appointment lifecycle events with fail-closed mobile eligibility checks and capped exponential back-off',
        'Unified zero-allocation IServiceMetrics across Booking, Identity, Patient, Catalog, Notification, and Media',
        'Patient-visible clinical results endpoints and atomic OTP-verified patient access & registration workflows',
        'Kubernetes-safe standalone EF Core migrate CLI jobs and DataProtection-encrypted secret configuration',
      ],
      accentColor: '#38BDF8',
      iconBg: '#0E1525',
      iconText: 'YM',
      banner: 'images/projects/yumed-platform.svg',
    },
    {
      id: 'yumed-mobile-be',
      name: 'YuMed Mobile Backend (.NET 10)',
      type: 'Backend · Hexagonal API & Worker',
      category: 'backend',
      year: '2026',
      featured: true,
      description:
        'Dedicated patient-facing .NET 10 backend (API + Worker hosts) managing phone + OTP accounts, multi-device security, clinic discovery, slot holds, cross-clinic appointments, Health Profile, and FCM push notifications.',
      story:
        'Architected from scratch as an independent monorepo service using Ports & Adapters (Hexagonal Architecture), Wolverine CQRS with build-time AOT codegen, .NET Aspire orchestration, and Testcontainers.',
      role: 'Lead Backend Engineer (.NET 10)',
      metrics: [
        { value: '.NET 10', label: 'API + Worker Hosts' },
        { value: 'Hexagonal', label: 'Ports & Adapters' },
        { value: '0 Roslyn', label: 'AOT Docker Images' },
      ],
      challenges: [
        {
          challenge:
            'Mobile app development and automated testing could not be blocked by live multi-tenant clinic backend availability.',
          solution:
            'Designed strict Ports & Adapters with pluggable Fake (in-memory world) and Http (resilient YuMed gateway) adapters, enforced by a production startup guard that refuses Fake mode.',
        },
        {
          challenge:
            'Runtime Roslyn compilation in Wolverine increased container image size, memory footprint, and cold-start latency.',
          solution:
            'Configured build-time Wolverine codegen write with RuntimeCompilation=false and automated Docker build checks failing if any Roslyn or EF design-time DLL enters the release image.',
        },
        {
          challenge:
            'Preventing double-bookings, duplicate mutations, and cross-account data leaks across linked family profiles.',
          solution:
            'Implemented slot holds with background expiry cleanup, idempotency middleware, per-account server-verified identity linking, and PostgreSQL + RabbitMQ Testcontainers integration suites.',
        },
      ],
      tech: [
        '.NET 10',
        'EF Core 10',
        'PostgreSQL',
        'WolverineFx (CQRS)',
        'RabbitMQ',
        '.NET Aspire',
        'Firebase Admin (FCM)',
        'OpenTelemetry',
        'Testcontainers',
        'NUnit & NBomber',
      ],
      features: [
        'Dual-host architecture: YuMed.Mobile.Api (/v1) and YuMed.Mobile.Worker (RabbitMQ events, FCM push, hold cleanup)',
        'Phone + OTP authentication, server-checked identity verification, and multi-device session security',
        'Clinic directory, slot search, booking holds & safeguards, cross-clinic appointments, Family & Health Profile APIs',
        'Full observability stack (OpenTelemetry, Serilog, Prometheus, Grafana, Loki, Tempo) and -warnaserror quality gates',
      ],
      accentColor: '#818CF8',
      iconBg: '#121830',
      iconText: 'MB',
      banner: 'images/projects/yumed-mobile-be.svg',
    },
    {
      id: 'yumed-mobile-app',
      name: 'YuMed Patient Mobile App (v2.0)',
      type: 'Mobile · Flutter Clean Architecture',
      category: 'mobile',
      year: '2026',
      featured: true,
      description:
        'Cross-platform Flutter v2.0 patient application featuring clinic search, appointment booking, Health Profile, PDF medical reports, Family accounts, Yume AI assistant, biometric vault security, and EN/AR localization.',
      story:
        'Delivered v2.0 end-to-end across 13 modular Clean Architecture features with flutter_bloc, fpdart functional error handling, custom biometric vault package, and automated navigation/flow test suites.',
      role: 'Full-Stack & Flutter Engineer',
      metrics: [
        { value: '13', label: 'Feature Modules' },
        { value: 'v2.0', label: 'Full UI & Flow Release' },
        { value: 'EN / AR', label: 'RTL Localized' },
      ],
      challenges: [
        {
          challenge:
            'Protecting sensitive patient health records and session tokens across multiple devices while keeping login frictionless.',
          solution:
            'Integrated a dedicated yumed_biometric_vault package with flutter_secure_storage, server-checked identity verification, and an active-devices security management screen.',
        },
        {
          challenge:
            'Maintaining predictable state and reliable navigation across 13 interconnected healthcare flows (booking, family switching, health cards, reminders).',
          solution:
            'Enforced Feature-First Clean Architecture (data/domain/presentation) with flutter_bloc, Freezed immutable models, fpdart Either error handling, GoRouter, and bloc_test + integration_test suites.',
        },
      ],
      tech: [
        'Flutter & Dart 3',
        'flutter_bloc (BLoC)',
        'GoRouter',
        'Dio & Freezed',
        'GetIt & Injectable',
        'fpdart',
        'FCM & Local Notifications',
        'Biometric Vault',
        'pdfrx',
        'bloc_test & mocktail',
      ],
      features: [
        '13 modular features: Auth, Onboarding, Home, Booking, Appointments, Health Profile, Family, Yume Assistant, Reminders, Payments, Notifications, Profile, Contact',
        'Native PDF report viewer (pdfrx), timezone-aware medication reminders, and Firebase Cloud Messaging push alerts',
        'Phone-first tablet responsive framing, connectivity awareness, and dedicated demo flavor for stakeholder showcases',
        'Verified with very_good_analysis, bloc_test unit suites, and end-to-end navigation flow tests',
      ],
      accentColor: '#10B981',
      iconBg: '#0D211D',
      iconText: 'YA',
      banner: 'images/projects/yumed-mobile-app.svg',
    },
    {
      id: 'customer-management',
      name: 'Customer Management SaaS API',
      type: 'Backend · Multi-Tenant .NET 9 & Aspire',
      category: 'backend',
      year: '2025',
      featured: true,
      description:
        'Production-grade multi-tenant Customer Management API with per-tenant SQL Server database isolation, dedicated OpenIddict OAuth2/OIDC Identity Server, YARP Gateway, GraphQL, gRPC, OData, and 200+ automated tests.',
      story:
        'Built as an enterprise architecture reference combining multi-protocol APIs (REST, GraphQL, gRPC, OData, SignalR), SQL Temporal Tables for audit history, MongoDB read snapshots via RabbitMQ, and HybridCache with Redis.',
      role: 'Backend Architect (.NET 9)',
      metrics: [
        { value: '200+', label: 'Automated Test Cases' },
        { value: 'Per-Tenant', label: 'DB Isolation' },
        { value: '5 Protocols', label: 'REST·gRPC·GQL·OData·WS' },
      ],
      challenges: [
        {
          challenge:
            'Guaranteeing zero cross-tenant data leakage while supporting dynamic database provisioning, audit history, and high-throughput queries.',
          solution:
            'Implemented per-tenant SQL Server database isolation with YARP token introspection, SQL Temporal Tables for automatic audit trails, RabbitMQ-fed MongoDB snapshots, and Redis HybridCache.',
        },
      ],
      tech: [
        'ASP.NET Core 9',
        '.NET Aspire',
        'Wolverine',
        'SQL Server',
        'OpenIddict OAuth2/OIDC',
        'YARP Gateway',
        'MongoDB & RabbitMQ',
        'HybridCache & Redis',
        'gRPC & GraphQL',
        'OData & SignalR',
        'QuestPDF',
        'xUnit & NSubstitute',
      ],
      features: [
        'Per-tenant SQL Server database isolation with dedicated OpenIddict Identity Server and YARP token introspection',
        'CQRS with Wolverine & FluentValidation, SQL Temporal Tables for audit history, and MongoDB snapshots via RabbitMQ',
        'Multi-protocol access: REST, GraphQL (HotChocolate), gRPC inter-service calls, OData queries, SignalR live monitoring, and QuestPDF reports',
        '200+ unit, integration (WebApplicationFactory with in-process auth), and domain tests verifying tenant isolation, RBAC, and EN/AR localization',
      ],
      accentColor: '#38BDF8',
      iconBg: '#111827',
      iconText: 'CM',
      github: 'https://github.com/abdoshady550/Customer_Mangment',
      banner: 'images/projects/customer-mgmt.svg',
    },
    {
      id: 'gym-assistant-api',
      name: 'Gym Assistant API (Live on Google Play)',
      type: 'Full-Stack · Production Fitness REST API',
      category: 'fullstack',
      year: '2025',
      description:
        'Production-deployed .NET REST API powering a live fitness mobile application on Google Play—featuring JWT + Google/Facebook OAuth, real-time trainer-trainee chat via SignalR, and Firebase push notifications.',
      story:
        'Engineered with Clean Architecture, automatic personal record (PR) detection during workout sessions, trainer-trainee request workflows, body measurement analytics, and RBAC (Admin/Trainer/User).',
      role: 'Backend Developer (.NET)',
      metrics: [
        { value: 'Google Play', label: 'Production Deployed' },
        { value: 'SignalR', label: 'Real-Time Chat' },
        { value: 'OAuth 2.0', label: 'Google & Facebook' },
      ],
      challenges: [
        {
          challenge:
            'Delivering instant trainer-trainee messaging, PR milestone detection, and push alerts without coupling domain logic to external auth or notification providers.',
          solution:
            'Isolated SignalR hubs, Firebase Cloud Messaging, and Google/Facebook OAuth behind Clean Architecture interfaces with a full database seeding pipeline and RBAC policies.',
        },
      ],
      tech: [
        'ASP.NET Core',
        'Clean Architecture',
        'SQL Server & EF Core',
        'JWT & OAuth2',
        'SignalR',
        'Firebase Push',
        'RBAC',
      ],
      features: [
        'Production-deployed REST API powering a live Google Play fitness application',
        'JWT authentication with Google & Facebook OAuth and role-based access control (Admin / Trainer / User)',
        'Real-time trainer-trainee chat via SignalR and Firebase push notifications',
        'Workout session tracking with automatic Personal Record (PR) detection and body measurement progress analytics',
      ],
      accentColor: '#10B981',
      iconBg: '#0E241E',
      iconText: 'GA',
      github: 'https://github.com/abdoshady550/GymAssistant_API',
    },
    {
      id: 'mechanic-shop-system',
      name: 'Mechanic Shop Management System',
      type: 'Backend · Clean Architecture & Scheduling',
      category: 'backend',
      year: '2025',
      description:
        'Complete automotive workshop management system handling customers, vehicles, spot-and-time work order scheduling & relocation, repair tasks, labor tracking, and automated PDF invoicing.',
      story:
        'Designed with strict Clean Architecture boundaries, Result Pattern error handling, domain state machines for work orders, and role-based access control.',
      role: 'Backend Developer (.NET)',
      metrics: [
        { value: 'Clean Arch', label: 'Domain-Driven' },
        { value: 'PDF', label: 'Automated Invoicing' },
        { value: 'RBAC', label: 'Role-Based Access' },
      ],
      challenges: [
        {
          challenge:
            'Preventing workshop bay scheduling overlaps and enforcing valid work-order lifecycle transitions before billing.',
          solution:
            'Modeled spot-and-time conflict validation and explicit state transitions in the domain layer, paired with automated invoice issuance, PDF download, and payment status tracking.',
        },
      ],
      tech: [
        'ASP.NET Core',
        'C# & EF Core',
        'SQL Server',
        'Clean Architecture',
        'CQRS & MediatR',
        'Result Pattern',
        'PDF Invoicing',
        'RBAC',
      ],
      features: [
        'Customer and vehicle registry with service history tracking',
        'Work order scheduling and relocation across workshop spots and time slots',
        'Explicit repair state tracking, labor/task breakdown, and role-based access control',
        'End-to-end invoicing workflow: issue, fetch, PDF download, and mark paid',
      ],
      accentColor: '#818CF8',
      iconBg: '#16162A',
      iconText: 'MS',
      github: 'https://github.com/abdoshady550/Mechanic-Shop-System',
    },
  ] as readonly ProjectItem[],
  process: [
    {
      index: '01',
      title: 'Explicit Architectural Boundaries',
      text: 'Clean & Hexagonal Architecture with strict separation of Domain, Application, and Infrastructure—keeping systems testable and adaptable.',
    },
    {
      index: '02',
      title: 'Resilient Distributed Messaging',
      text: 'Transactional Outbox, idempotency filters, rate limiting, and RabbitMQ workers ensure zero lost events under real-world failures.',
    },
    {
      index: '03',
      title: 'Zero-Allocation Observability',
      text: 'Structured OpenTelemetry metrics, distributed tracing, and Prometheus/Grafana dashboards built in from day one.',
    },
    {
      index: '04',
      title: 'Production-Grade Test Confidence',
      text: 'Unit, subcutaneous, Testcontainers integration, and NBomber load tests paired with StyleCop and SonarAnalyzer gates.',
    },
  ] as readonly ProcessItem[],
};
