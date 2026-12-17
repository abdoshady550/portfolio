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
    body: 'At Meccano, I engineered backend services for an enterprise multi-tenant healthcare SaaS platform—focusing on API gateway integration, transactional outbox messaging, and low-overhead OpenTelemetry observability—and led the delivery of a dedicated .NET 10 mobile backend and cross-platform Flutter patient application.',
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
        'Core backend engineer contributing to an enterprise multi-tenant healthcare SaaS platform and leading the architecture and delivery of its dedicated .NET 10 mobile backend and Flutter patient application.',
      highlights: [
        'Engineered distributed backend services and a dedicated mobile integration gateway with tenant resolution, idempotency, rate limiting, and localized EN/AR RFC-7807 error contracts.',
        'Implemented a Transactional Outbox pipeline for appointment lifecycle events with feature-flag gating, fail-closed eligibility checks, capped exponential back-off, and dead-letter recovery.',
        'Standardized zero-allocation OpenTelemetry metrics across services to eliminate hot-path heap allocations, and hardened standalone automated database migration jobs.',
        'Architected and delivered the dedicated .NET 10 mobile backend (API + background worker, EF Core, PostgreSQL, Wolverine CQRS, RabbitMQ, .NET Aspire, FCM, Testcontainers) and contributed to the v2.0 Flutter patient app.',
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
      id: 'healthcare-saas',
      name: 'Enterprise Healthcare SaaS Platform',
      type: 'Flagship · Multi-Tenant Microservices (.NET)',
      category: 'backend',
      year: '2026',
      featured: true,
      description:
        'Enterprise multi-tenant healthcare SaaS backend built on distributed ASP.NET Core microservices, supporting clinic operations, scheduling, patient workflows, API gateway routing, and full OpenTelemetry observability. (Internal architecture details generalized under NDA.)',
      story:
        'Contributed across core scheduling and integration capabilities—delivering a secure external integration gateway, transactional event outbox, zero-allocation telemetry metrics, and safe schema migration workflows.',
      role: 'Core Backend Engineer (.NET) · Meccano',
      metrics: [
        { value: 'Multi-Tenant', label: 'Healthcare SaaS' },
        { value: 'Microservices', label: 'Distributed .NET' },
        { value: '0-Alloc', label: 'OTel Metrics Hot Path' },
      ],
      challenges: [
        {
          challenge:
            'High-frequency multi-tag metric recordings caused unnecessary heap array and closure delegate allocations on hot paths, and repeated module registrations risked overwriting telemetry options.',
          solution:
            'Engineered zero-allocation struct-based metric overloads using static state-tuple lambdas and added DI registration guards to preserve primary host configuration.',
        },
        {
          challenge:
            'Appointment lifecycle transitions required guaranteed asynchronous delivery to downstream mobile systems without exposing ineligible tenant data.',
          solution:
            'Built a Transactional Outbox pipeline with atomic event emission, fail-closed eligibility verification at dispatch time, feature-flag gating, capped exponential back-off, and recovery handling.',
        },
        {
          challenge:
            'Exposing multi-tenant backend APIs safely to external mobile clients required strict tenant isolation, abuse protection, and consistent bilingual error contracts.',
          solution:
            'Implemented gateway-level routing, tenant directory resolution, per-IP fixed-window rate limiting, idempotency filters, atomic OTP attempt verification, and localized EN/AR RFC-7807 errors.',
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
        'Docker & Kubernetes',
      ],
      features: [
        'Dedicated integration gateway layer with tenant resolution, idempotency enforcement, feature flags, and localized EN/AR RFC-7807 error contracts',
        'Transactional Outbox for appointment lifecycle events with fail-closed eligibility checks and capped exponential back-off',
        'Unified zero-allocation OpenTelemetry metrics pipeline across distributed services with Prometheus & Grafana dashboards',
        'OTP-verified patient access, registration, and secure clinical-results delivery workflows',
        'Container-safe standalone EF Core migration jobs and encrypted configuration handling',
      ],
      accentColor: '#38BDF8',
      iconBg: '#0E1525',
      iconText: 'HS',
      banner: 'images/projects/healthcare-saas.svg',
    },
    {
      id: 'mobile-backend',
      name: 'Healthcare Patient Mobile Backend (.NET 10)',
      type: 'Backend · Hexagonal API & Worker',
      category: 'backend',
      year: '2026',
      featured: true,
      description:
        'Dedicated patient-facing .NET 10 backend (API + background worker) managing OTP authentication, multi-device security, provider discovery, slot holds, cross-clinic appointments, health profiles, and push notifications. (Details generalized under NDA.)',
      story:
        'Architected from scratch as an independent service using Hexagonal Architecture (Ports & Adapters), Wolverine CQRS with build-time AOT code generation, .NET Aspire orchestration, and Testcontainers.',
      role: 'Lead Backend Engineer (.NET 10) · Meccano',
      metrics: [
        { value: '.NET 10', label: 'API + Worker Hosts' },
        { value: 'Hexagonal', label: 'Ports & Adapters' },
        { value: 'AOT', label: 'Lean Docker Images' },
      ],
      challenges: [
        {
          challenge:
            'Mobile development and automated testing needed to stay decoupled from live upstream multi-tenant clinic backend availability.',
          solution:
            'Designed strict Ports & Adapters with pluggable in-memory test and resilient HTTP production adapters, enforced by a startup configuration guard in production.',
        },
        {
          challenge:
            'Runtime code compilation increased container image size, memory footprint, and cold-start latency.',
          solution:
            'Configured build-time Wolverine code generation and automated Docker build checks to strip compiler and design-time dependencies from release images.',
        },
        {
          challenge:
            'Preventing double-bookings, duplicate mutations, and cross-account data access across linked family profiles.',
          solution:
            'Implemented temporary slot holds with background expiry cleanup, idempotency middleware, server-verified identity linking, and PostgreSQL + RabbitMQ Testcontainers integration suites.',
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
        'Dual-host architecture separating the public API from asynchronous background workers (event processing, push notifications, cleanup)',
        'Phone + OTP authentication, server-verified identity checks, and multi-device session security',
        'Provider directory, slot search, booking holds & safeguards, cross-clinic appointments, and family/health profile APIs',
        'Full observability stack (OpenTelemetry, Serilog, Prometheus, Grafana, Loki, Tempo) and strict compiler/analyzer quality gates',
      ],
      accentColor: '#818CF8',
      iconBg: '#121830',
      iconText: 'MB',
      banner: 'images/projects/mobile-backend.svg',
    },
    {
      id: 'patient-mobile-app',
      name: 'Healthcare Patient Mobile App',
      type: 'Mobile · Flutter Clean Architecture',
      category: 'mobile',
      year: '2026',
      featured: true,
      description:
        'Cross-platform Flutter patient application featuring provider search, appointment booking, health profiles, PDF report viewing, family account management, biometric security, reminders, and full EN/AR localization. (Details generalized under NDA.)',
      story:
        'Delivered end-to-end across modular Clean Architecture features with flutter_bloc, fpdart functional error handling, biometric secure storage, and automated navigation/flow test suites.',
      role: 'Full-Stack & Flutter Engineer · Meccano',
      metrics: [
        { value: 'Modular', label: 'Clean Architecture' },
        { value: 'v2.0', label: 'UI & Flow Release' },
        { value: 'EN / AR', label: 'RTL Localized' },
      ],
      challenges: [
        {
          challenge:
            'Protecting sensitive patient health records and session tokens across multiple devices while keeping login frictionless.',
          solution:
            'Integrated a dedicated biometric vault module with secure local storage, server-checked identity verification, and active-device session controls.',
        },
        {
          challenge:
            'Maintaining predictable state and reliable navigation across interconnected healthcare workflows (booking, family switching, health profiles, reminders).',
          solution:
            'Enforced Feature-First Clean Architecture (data/domain/presentation) with flutter_bloc, Freezed immutable models, fpdart Either error handling, GoRouter, and automated unit + flow tests.',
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
        'Biometric Security',
        'PDF Viewer',
        'bloc_test & mocktail',
      ],
      features: [
        'Modular patient workflows covering authentication, onboarding, appointment booking, health profiles, family accounts, reminders, and notifications',
        'In-app PDF document viewing, timezone-aware local reminders, and Firebase Cloud Messaging push alerts',
        'Responsive phone-first layout support for tablets and connectivity-aware error handling',
        'Verified with strict Dart linting, bloc_test unit suites, and automated navigation flow tests',
      ],
      accentColor: '#10B981',
      iconBg: '#0D211D',
      iconText: 'MA',
      banner: 'images/projects/patient-mobile-app.svg',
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
