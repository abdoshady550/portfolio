import type { Language } from '../context/PreferencesContext';
import { NAV_LINKS, portfolio } from './portfolio';

export const UI_COPY = {
  en: {
    nav: NAV_LINKS,
    resume: 'Resume',
    letsTalk: "Let's Talk",
    exploreWork: 'Explore Case Studies',
    downloadCv: 'Preview CV',
    resumePreviewTitle: 'Resume Preview',
    openNewTab: 'Open in New Tab',
    downloadPdf: 'Download PDF',
    downloadDocx: 'DOCX',
    workLabel: 'Selected Case Studies',
    workTitle: 'Production systems & engineering challenges',
    workSubtitle:
      'From multi-tenant healthcare microservices and .NET 10 mobile backends to Clean Architecture Flutter apps—click any project to inspect architectural challenges & solutions.',
    filters: {
      all: 'All Projects',
      backend: 'Backend (.NET)',
      mobile: 'Mobile (Flutter)',
      fullstack: 'Full-Stack',
    },
    detailsBtn: 'Case Study & Challenges',
    engineeringImpact: 'Engineering Impact',
    challengesTitle: 'Challenges & Solutions',
    challengeLabel: 'Challenge',
    solutionLabel: 'Solution',
    keyHighlights: 'Key Engineering Highlights',
    stackLabel: 'Stack',
    viewRepo: 'View Repository',
    archLabel: 'System Architecture',
    archTitle: 'Engineered for reliability at scale',
    archSubtitle:
      'Production software stays fast and maintainable when boundaries, messaging, and observability are designed intentionally.',
    liveFlowLabel: 'LIVE END-TO-END FLOW · FLUTTER ⇄ YARP GATEWAY ⇄ .NET 10 MICROSERVICES',
    archNodes: [
      {
        title: '01. Flutter & Web Clients',
        desc: 'Clean Architecture, BLoC/Cubit, GoRouter, biometric vault & EN/AR localization.',
      },
      {
        title: '02. .NET 10 APIs & YARP',
        desc: 'Wolverine CQRS, OpenIddict OAuth2, rate limiting, idempotency & OTel metrics.',
      },
      {
        title: '03. Postgres · RabbitMQ · Outbox',
        desc: 'Transactional outbox, multi-tenant isolation, Redis HybridCache & FCM workers.',
      },
    ],
    expLabel: 'Experience',
    expTitle: 'Where I have engineered',
    expSubtitle:
      'Hands-on backend and full-stack delivery across enterprise healthcare SaaS, mobile platforms, and production APIs.',
    skillsLabel: 'Technical Stack',
    skillsTitle: 'Tools of the craft',
    skillsSubtitle:
      'A production-tested toolkit spanning .NET 9/10 microservices, distributed messaging, observability, and Flutter mobile engineering.',
    contactLabel: '05 / Contact',
    contactTitle1: "Let's engineer something",
    contactTitleAccent: 'built to scale.',
    contactSub:
      'Open to Backend (.NET), Distributed Systems, and Full-Stack opportunities in Egypt and remote teams.',
    rights: 'All rights reserved.',
  },
  ar: {
    nav: [
      { label: 'الخبرات', href: '#experience' },
      { label: 'المشاريع', href: '#work' },
      { label: 'المهارات', href: '#stack' },
      { label: 'الهندسة', href: '#about' },
      { label: 'تواصل معي', href: '#contact' },
    ],
    resume: 'السيرة الذاتية',
    letsTalk: 'تواصل معي',
    exploreWork: 'استعرض دراسة المشاريع',
    downloadCv: 'معاينة السيرة الذاتية',
    resumePreviewTitle: 'معاينة السيرة الذاتية',
    openNewTab: 'فتح في تبويب جديد',
    downloadPdf: 'تحميل PDF',
    downloadDocx: 'DOCX',
    workLabel: 'دراسات حالة ومشاريع',
    workTitle: 'أنظمة إنتاجية وتحديات هندسية',
    workSubtitle:
      'من أنظمة الميكروسيرفس الطبية متعددة المستأجرين وباك إند .NET 10 إلى تطبيقات Flutter — اضغط على أي مشروع لاستعراض التحديات والحلول المعمارية.',
    filters: {
      all: 'كل المشاريع',
      backend: 'باك إند (.NET)',
      mobile: 'موبايل (Flutter)',
      fullstack: 'فول ستاك',
    },
    detailsBtn: 'دراسة الحالة والتحديات',
    engineeringImpact: 'الأثر الهندسي',
    challengesTitle: 'التحديات الهندسية والحلول',
    challengeLabel: 'التحدي',
    solutionLabel: 'الحل',
    keyHighlights: 'أبرز الإنجازات التقنية',
    stackLabel: 'التقنيات المستخدمة',
    viewRepo: 'عرض الكود على GitHub',
    archLabel: 'هندسة الأنظمة',
    archTitle: 'مبنية للاعتمادية والتوسع',
    archSubtitle:
      'الأنظمة القوية تظل سريعة وقابلة للصيانة عندما تُصمم حدودها المعمارية ومراقبتها بدقة من البداية.',
    liveFlowLabel: 'تدفق متكامل · FLUTTER ⇄ YARP GATEWAY ⇄ .NET 10 MICROSERVICES',
    archNodes: [
      {
        title: '01. تطبيقات Flutter والويب',
        desc: 'Clean Architecture، إدارة حالة BLoC/Cubit، تشفير بيومتري ودعم كامل للعربية والإنجليزية.',
      },
      {
        title: '02. خدمات .NET 10 و YARP',
        desc: 'Wolverine CQRS، توثيق OpenIddict، حماية Rate Limiting، وقياسات OpenTelemetry.',
      },
      {
        title: '03. PostgreSQL و RabbitMQ',
        desc: 'نمط Transactional Outbox، عزل بيانات المستأجرين، Redis HybridCache، وإشعارات FCM.',
      },
    ],
    expLabel: 'الخبرات العملية',
    expTitle: 'مسيرتي الهندسية',
    expSubtitle:
      'خبرة عملية في بناء أنظمة الباك إند الموزعة والمنصات الطبية وتطبيقات الموبايل الإنتاجية.',
    skillsLabel: 'المهارات التقنية',
    skillsTitle: 'أدوات العمل والإنتاج',
    skillsSubtitle:
      'مجموعة تقنيات مختبرة في الإنتاج تشمل .NET 9/10 وخدمات الميكروسيرفس والمراقبة واختبارات التكامل وFlutter.',
    contactLabel: '05 / تواصل معي',
    contactTitle1: 'خلينا نبني نظام',
    contactTitleAccent: 'جاهز للتوسع.',
    contactSub:
      'متاح لفرص العمل كمهندس برمجيات .NET Backend أو Full-Stack في مصر أو عن بُعد.',
    rights: 'جميع الحقوق محفوظة.',
  },
} as const;

export function getHeroCopy(lang: Language) {
  if (lang === 'en') return portfolio.hero;
  return {
    ...portfolio.hero,
    eyebrow: 'باك إند .NET 10  ·  أنظمة موزعة  ·  FLUTTER',
    headlineLine1: 'ببني أنظمة باك إند',
    headlineItalic: '.NET موزعة',
    headlineLine2: 'ومنصات موبايل متكاملة.',
    intro:
      'مهندس برمجيات ومطور باك إند .NET متخصص في بناء خدمات الميكروسيرفس متعددة المستأجرين بـ ASP.NET Core و PostgreSQL و RabbitMQ و OpenTelemetry، بالإضافة لتطوير تطبيقات Flutter.',
    metrics: [
      { value: '+6', label: 'أنظمة إنتاجية ومشاريع مؤسسية' },
      { value: '+7', label: 'خدمات ميكروسيرفس لمنصة YuMed الطبية' },
      { value: '+200', label: 'اختبار وحدة وتكامل مؤتمت' },
    ],
  };
}

export function getAboutCopy(lang: Language) {
  if (lang === 'en') return { about: portfolio.about, process: portfolio.process };
  return {
    about: {
      ...portfolio.about,
      lead: 'أنا عبدالرحمن محمود شادي، خريج علوم حاسب (جامعة المنوفية)، متخصص في بناء أنظمة الباك إند الموزعة بـ .NET ومنصات الموبايل المتكاملة.',
      body: 'في شركة Meccano، ساهمت في تطوير الخدمات الأساسية لمنصة YuMed الطبية (الحجوزات، بوابة التكامل، Transactional Outbox، وقياسات OpenTelemetry بدون استهلاك ذاكرة إضافي)، وقدت بناء باك إند الموبايل بـ .NET 10 وإطلاق الإصدار الثاني من تطبيق Flutter.',
    },
    process: [
      {
        index: '01',
        title: 'حدود معمارية واضحة',
        text: 'تطبيق Clean و Hexagonal Architecture بفصل تام بين Domain و Application و Infrastructure لسهولة الصيانة والاختبار.',
      },
      {
        index: '02',
        title: 'تراسل موزع وموثوق',
        text: 'استخدام Transactional Outbox و Idempotency و Rate Limiting و RabbitMQ لضمان عدم فقدان أي حدث في الإنتاج.',
      },
      {
        index: '03',
        title: 'مراقبة وأداء عالي',
        text: 'قياسات OpenTelemetry خالية من التخصيص الزائد للذاكرة مع لوحات Prometheus و Grafana و Loki و Tempo.',
      },
      {
        index: '04',
        title: 'اختبارات إنتاجية شاملة',
        text: 'اختبارات Unit و Integration باستخدام Testcontainers واختبارات ضغط بـ NBomber مع قواعد StyleCop و SonarAnalyzer.',
      },
    ],
  };
}
