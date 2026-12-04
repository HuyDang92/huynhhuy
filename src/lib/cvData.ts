import type { AboutData, ExperienceItem, ProjectItem, SettingsData, SkillsData } from "./portfolioData";

// Content mirrored from CV_Fullstack_Developer_DangHuynhHuy.pdf.
// Used as the fallback when Firestore is empty/unreachable, and by
// Admin → Settings → "Import from CV" to overwrite Firestore in one click.

const ACCENT = "%2349D1FF";
const logo = (icon: string) => `https://api.iconify.design/${icon}.svg`;
const mono = (icon: string) => `https://api.iconify.design/${icon}.svg?color=${ACCENT}`;

export const CV_RESUME_PATH = "/CV_Fullstack_Developer_DangHuynhHuy.pdf";

export const CV_HIGHLIGHTS = [
   { value: "3.5", label: "Years experience" },
   { value: "10+", label: "Web apps shipped" },
   { value: "5", label: "Mobile apps" },
   { value: "10,000+", label: "Platform users" },
];

export const CV_ABOUT: AboutData = {
   name: "Dang Huynh Huy",
   bio:
      "I'm a full-stack developer with 3.5 years of experience building web and mobile products end to end across education, e-commerce, " +
      "management tools and subscription platforms. I've shipped 10+ web apps and 5 mobile apps for users in 5 countries, working across the React and " +
      "Node.js ecosystem (React, Next.js, React Native, NestJS) with PostgreSQL and MongoDB, automated tests (Playwright, Vitest, Jest) and CI/CD. " +
      "I bring AI into products through LLM-powered features, and into my workflow through AI coding agents. " +
      "If you want to talk about an opportunity, a product idea or just tech, I'd love to hear from you.",
   location: "Ho Chi Minh City, Vietnam",
   when: "2021 – Present",
   storyDescription:
      "I grew up in Long An and moved to Ho Chi Minh City to study Software Engineering at FPT Polytechnic (2021 – 2024), graduating with Honours (GPA 3.6/4.0). " +
      "I started as a front-end intern at FPT Polytechnic, building an internal platform used by students and teachers on every campus nationwide. " +
      "In January 2024 I joined EnglishWing, where I grew into a full-stack role — building front ends, NestJS services and CI/CD for 10+ web apps and 5 mobile apps.",
   email: "danghuynhhuy776@gmail.com",
   resumeLink: CV_RESUME_PATH,
};

export const CV_SKILLS: SkillsData = [
   {
      id: "frontend",
      label: "Frontend",
      items: [
         { name: "TypeScript", logoUrl: logo("logos/typescript-icon") },
         { name: "JavaScript", logoUrl: logo("logos/javascript") },
         { name: "React", logoUrl: logo("logos/react") },
         { name: "Next.js", logoUrl: logo("logos/nextjs-icon") },
         { name: "React Native (Expo)", logoUrl: mono("simple-icons/expo") },
         { name: "Tailwind CSS", logoUrl: logo("logos/tailwindcss-icon") },
         { name: "PWA", logoUrl: mono("simple-icons/pwa") },
         { name: "Redux Toolkit", logoUrl: logo("logos/redux") },
         { name: "Zustand", logoUrl: logo("devicon/zustand") },
         { name: "TanStack Query", logoUrl: logo("logos/react-query-icon") },
      ],
   },
   {
      id: "backend",
      label: "Backend",
      items: [
         { name: "Node.js", logoUrl: logo("logos/nodejs-icon") },
         { name: "NestJS", logoUrl: logo("logos/nestjs") },
         { name: "REST APIs", logoUrl: mono("mdi/api") },
         { name: "Prisma", logoUrl: mono("simple-icons/prisma") },
         { name: "PostgreSQL", logoUrl: logo("logos/postgresql") },
         { name: "MongoDB", logoUrl: logo("logos/mongodb-icon") },
         { name: "Redis", logoUrl: logo("logos/redis") },
         { name: "JWT Auth", logoUrl: mono("simple-icons/jsonwebtokens") },
         { name: "WebSocket (Socket.io)", logoUrl: mono("simple-icons/socketdotio") },
         { name: "Firebase", logoUrl: logo("logos/firebase") },
         { name: "LLM APIs", logoUrl: mono("simple-icons/openai") },
      ],
   },
   {
      id: "testingDevops",
      label: "Testing & DevOps",
      items: [
         { name: "Playwright (E2E)", logoUrl: logo("logos/playwright") },
         { name: "Vitest", logoUrl: logo("logos/vitest") },
         { name: "Jest", logoUrl: logo("logos/jest") },
         { name: "GitLab CI/CD", logoUrl: logo("logos/gitlab") },
         { name: "Docker", logoUrl: logo("logos/docker-icon") },
         { name: "DigitalOcean", logoUrl: logo("logos/digital-ocean-icon") },
         { name: "Git", logoUrl: logo("logos/git-icon") },
         { name: "Code Review", logoUrl: mono("mdi/source-pull") },
      ],
   },
   {
      id: "practicesAi",
      label: "Practices & AI",
      items: [
         { name: "OOP", logoUrl: mono("mdi/cube-outline") },
         { name: "Performance Optimisation", logoUrl: mono("mdi/speedometer") },
         { name: "Claude Code", logoUrl: logo("logos/claude-icon") },
         { name: "Cursor", logoUrl: mono("simple-icons/cursor") },
         { name: "MCP Workflows", logoUrl: mono("mdi/connection") },
         { name: "Custom Agent Rules & Skills", logoUrl: mono("mdi/robot-outline") },
      ],
   },
   {
      id: "languages",
      label: "Languages",
      items: [
         { name: "Vietnamese (native)", logoUrl: mono("mdi/translate") },
         { name: "English (intermediate)", logoUrl: mono("mdi/translate") },
      ],
   },
];

export const CV_EXPERIENCE: ExperienceItem[] = [
   {
      id: "englishwing",
      company: "EnglishWing · Ho Chi Minh City",
      logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXL4aV__eAfmCs-CAlihutMsItPCzWpBtlL6BtkRLRBQ&s=10",
      role: "Full-stack Developer",
      startDate: "Jan 2024",
      endDate: "Present",
      current: true,
      description: [
         "• Product Delivery: Shipped 5 React Native apps (App Store and Google Play) and 10+ React/Next.js web products, with 10,000+ users on the main platform.",
         "• Quality & CI/CD: Set up automated testing (Jest, Vitest, Playwright) and CI/CD pipelines with Docker-based deployments.",
         "• Performance: Made slow production websites fast by optimising API logic, lazy loading and code splitting.",
         "• UX/UI & Collaboration: Designed UX/UI with BAs and designers, and proposed improvements to code quality and team workflow.",
         "• AI Workflow: Brought AI coding agents (Claude Code, Cursor) into the team's workflow with custom rules, skills and MCP integrations.",
      ].join("\n"),
   },
   {
      id: "fpt-polytechnic",
      company: "FPT Polytechnic · Ho Chi Minh City",
      logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr2qF-VSaMNEu0PiYdDK4yxOnhY0VB3e630EnZNmybCQ&s=10",
      role: "Frontend Developer",
      startDate: "Jun 2023",
      endDate: "Dec 2023",
      current: false,
      description:
         [
            "• Practice Workshop Management System, an internal platform used on all FPT Polytechnic campuses (React, TypeScript, RTK Query, Socket.io; front-end team of 5).",
            "• Bootstrapped the front-end codebase from the first commit and designed its architecture, including role-based routing and navigation for 6 user roles.",
            "• Built the core data-table component behind the platform's main management screens, with filtering and Excel import/export for bulk data.",
            "• Delivered the RTK Query data layer and real-time notifications over Socket.io for users on every campus.",
            "• Grew from intern to developer, working through pull requests and code review.",
         ].join("\n"),
   },
];

export const CV_PROJECTS: ProjectItem[] = [
   {
      id: "suda-studio",
      thumb: "/suda-studio.webp",
      name: "SUDA Studio Platform",
      date: "Mar 2026 – Present",
      description:
         "Multi-tenant, white-label e-learning platform: each channel is a branded learning portal with its own roster, lessons, quizzes and subscriptions.",
      role:
         "Team of 2. Owned the front end: the Next.js student PWA (Toss Payments subscriptions, pronunciation scoring with Azure Speech, Google sign-in, web push, Vitest unit tests) and the React admin console. Contributed NestJS backend modules and helped set up the CI/CD pipeline.",
      technologies: "Next.js, React 19, NestJS, Prisma, PostgreSQL, Vitest, Docker",
      type: "web",
      link: "https://sudastudio.app/",
   },
   {
      id: "five-second-story",
      thumb: "",
      name: "Today's 5-Second Story",
      date: "",
      description:
         'Mobile-first PWA for Korean academies: staff log daily "fact cards" and the director turns them, with weekly trend topics, into AI-drafted posts for NAVER, Instagram, Kakao and the website.',
      role:
         "Main developer. Designed and built the product end to end (React PWA, NestJS API, PostgreSQL schema, Docker and a GitLab CI pipeline deploying to DigitalOcean); built the AI content engine with weekly trend collection (Naver DataLab, Google Trends), prompt design and SEO/GEO evaluation criteria, plus per-client data isolation, idempotent submissions and schema-validated AI output.",
      technologies: "React 19, Vite PWA, NestJS, PostgreSQL, Prisma, Docker, GitLab CI",
      type: "web",
   },
   {
      id: "lucete-point-mall",
      thumb: "",
      name: "Lucete Point Mall",
      date: "Dec 2025 – Present",
      description:
         "Reward-points mall for Lucete academy students: students earn points in class and exchange them for products, campus staff approve exchanges, and head office manages products, stock and campuses.",
      role:
         "Built the Expo student app (points wallet, history, product catalogue, notifications) published on the App Store and Google Play through EAS, the React admin console and mobile web, and NestJS features for exchange approval with rollback, refunds, stock control and per-campus filtering.",
      technologies: "React Native (Expo), React, Redux Toolkit, Zustand, NestJS, TypeORM, PostgreSQL, Redis",
      type: "app",
      ios: "https://apps.apple.com/kr/app/id6758235469",
      android: "https://play.google.com/store/apps/details?id=com.newsayabc.lucetepointmall",
   },
   {
      id: "suda-learning",
      thumb: "/suda.webp",
      name: "SUDA Learning",
      date: "Jul 2025 – Jan 2026",
      description:
         "Internal English-learning platform tailored for BTC clients, covering all four skills (listening, reading, writing and speaking) with AI-generated lessons and pronunciation assessment.",
      role:
         "Owned the front end: student lesson flows, dashboards and the admin console, AI lesson generation, pronunciation scoring with Azure Speech, and route-level error boundaries.",
      technologies: "React, TypeScript, Redux Toolkit, TanStack Query, Ant Design, Tailwind CSS, Azure Speech SDK",
      type: "web",
      link: "https://suda.englishwing.com/",
   },
   {
      id: "wing-platform",
      thumb: "",
      name: "Wing Platform",
      date: "Dec 2025 – Jun 2026",
      description:
         "Multi-campus learning management system: head office manages schools and textbooks, campuses manage classes, teachers and students, and teachers assign and evaluate work.",
      role:
         "Built the React front end for all four roles, including AI-assisted batch evaluation with result review and bulk publishing, and Korean localisation.",
      technologies: "React, TypeScript, Redux Toolkit, Ant Design, Vite",
      type: "web",
   },
   {
      id: "wing-metaverse",
      thumb: "/metaverse.webp",
      name: "Wing Metaverse",
      date: "Apr 2024 – Present",
      description:
         "Real-time English-learning world combining an online game, video calls and ChatGPT conversation practice.",
      role:
         "Built real-time map rendering and character movement over WebSocket, and peer-to-peer video calling with WebRTC.",
      technologies: "React, TypeScript, Socket.io, WebRTC, Firebase",
      type: "web",
      link: "https://debate.englishwing.com/play",
   },
   {
      id: "newsay-kidz",
      thumb: "/newsayKidz.webp",
      name: "Newsay Kidz App",
      date: "",
      description:
         "English-learning app for children: learn through games and practise pronunciation. Published on the App Store and Google Play.",
      role: "Set up the codebase, built the UI and integrated the backend APIs, including in-app purchases.",
      technologies: "React Native, Expo, Zustand, TanStack Query, React Navigation, In-App Purchase, Firebase",
      type: "app",
      ios: "https://apps.apple.com/vn/app/newsay-kidz/id6749581739",
      android: "https://play.google.com/store/apps/details?id=com.englishwing.newsaykidz",
   },
   {
      id: "newsay-abc",
      thumb: "/ABCApp.webp",
      name: "Newsay ABC App",
      date: "",
      description:
         "English-learning app for young learners with games and pronunciation practice, plus a companion web version (alphabet, story books, rhythm games, cinema and an explorable world map). Published on the App Store and Google Play.",
      role: "Set up the codebase, built the app UI and the web version, and integrated the backend APIs, including in-app purchases.",
      technologies: "React Native, Expo, Zustand, TanStack Query, React Navigation, In-App Purchase, Firebase",
      type: "app",
      ios: "https://apps.apple.com/vn/app/newsay-abc/id6745933507",
      android: "https://play.google.com/store/apps/details?id=com.englishwing.newsayabc",
   },
   {
      id: "lucete-lat",
      thumb: "",
      name: "Lucete LAT 2.0",
      date: "Nov 2026 – Present",
      description:
         "Adaptive online placement test: students sit a 45-minute test with a 6-character code, an adaptive engine picks items from a 564-item bank plus speaking and writing tasks, campus staff see their own students and head office sees every campus.",
      role:
         "Set up the monorepo (React web app, Express API on PostgreSQL, adaptive engine with unit tests and a simulator), Docker deployment, and flow documentation covering test sessions, AI scoring and report review.",
      technologies: "React, Vite, Node.js, Express, PostgreSQL, Docker, Turborepo",
      type: "web",
   },
   {
      id: "lucete-ai-tutor",
      thumb: "",
      name: "Lucete AI Tutor",
      date: "Jan 2024 – Jun 2025",
      description:
         "AI tutor for three learner levels (E-Kong, E-Level, M-Level) with read-aloud, vocabulary, writing, sentence-pattern and news-discussion activities, guided by animated characters that listen, think, talk and cheer.",
      role: "Built the front end of the learning flows, dashboards and reports, and the character state system that reacts to the learner.",
      technologies: "React, TypeScript, Redux Toolkit, Tailwind CSS, Ant Design, Vite",
      type: "web",
   },
   {
      id: "newsay-web",
      thumb: "",
      name: "Newsay Web",
      date: "Nov 2023 – Present",
      description:
         "English-through-news platform: students read news, listen to podcasts, watch YouTube lessons and comic strips and join discussions, with a dedicated kids area and a CMS for the content team.",
      role: "Built student, kids and admin features (news, podcast and comic-strip editors, discussions with a 3D avatar), plus bilingual EN/KO policy pages for the apps.",
      technologies: "React, TypeScript, Redux Toolkit, Three.js, Tailwind CSS, Ant Design, Vite",
      type: "web",
   },
   {
      id: "wing-writing",
      thumb: "/writing.webp",
      name: "Wing Writing",
      date: "Aug 2023 – Present",
      description:
         "Writing platform where students practise with AI feedback, create their own e-books and artwork, and stay motivated with points, a study room and a virtual pet room. A B2C version runs alongside the academy version.",
      role: "Set up the codebase and built most of the student front end across the original and remade versions: AI writing centre, e-book creator, points and pet room, JWT auth and socket integration.",
      technologies: "React, TypeScript, Redux Toolkit, TanStack Query, Tailwind CSS, Ant Design, Framer Motion",
      type: "web",
      link: "https://plus.writing.englishwing.online/",
   },
   {
      id: "fpt-workshop",
      thumb: "/xth.webp",
      name: "FPT Polytechnic Hands-on Workshop",
      date: "Jun 2023 – Dec 2023",
      description:
         "Internal platform used by students and teachers across all FPT Polytechnic campuses nationwide to manage lecturer projects and student registration.",
      role: "Built the React front end: JWT authentication, real-time notifications, Redux Toolkit API layer and performance optimisation.",
      technologies: "React, TypeScript, Redux Toolkit, RTK Query, Tailwind CSS, Ant Design, AG Grid, ECharts",
      type: "web",
      link: "https://xuongthuchanh.poly.edu.vn/",
   },
   {
      id: "reading-time",
      thumb: "/rdt.webp",
      name: "Reading Time",
      date: "",
      description: "Online education platform with 1-on-1 teacher sessions that help students practise reading.",
      role: "Set up the codebase, built the UI, integrated backend APIs and optimised performance.",
      technologies: "React, TypeScript, Redux Toolkit, TanStack Query, Tailwind CSS, Ant Design, AG Grid, ECharts",
      type: "web",
      link: "https://www.readingtime.vn/",
   },
   {
      id: "fpoly-recruitment",
      thumb: "/vieclam.webp",
      name: "FPoly Recruitment",
      date: "",
      description: "Recruitment website connecting students with employers.",
      role: "Built the UI, JWT authentication, the API layer and integrated the backend APIs.",
      technologies: "React, TypeScript, Zustand, TanStack Query, Tailwind CSS, DaisyUI, Ant Design, ECharts",
      type: "web",
      link: "https://vieclam.io.vn/",
   },
];

export const CV_SETTINGS: SettingsData = {
   siteTitle: "Dang Huynh Huy – Full-stack Developer",
   contactEmail: "danghuynhhuy776@gmail.com",
   resumeLink: CV_RESUME_PATH,
   githubUrl: "https://github.com/HuyDang92",
   linkedinUrl: "https://www.linkedin.com/in/dang-huynh-huy-55b78b29a/",
   instagramUrl: "https://www.instagram.com/dhhuy_0/",
};
