// Single source of truth for all site content.
// Edit this file to update the portfolio; components only render it.

export const SITE_URL = 'https://narasimhasaichilmakuri.netlify.app';

// Put your resume PDF at public/resume.pdf and set this to '/resume.pdf'.
// Left empty, the Resume button is hidden (better than a broken link).
export const RESUME_URL = '';

export const profile = {
  name: 'Narasimha Sai Chilmakuri',
  shortName: 'Sai',
  role: 'SDE-2 · Backend Engineer',
  company: 'Raymedis',
  location: 'Hyderabad, India',
  email: 'chilamakuri604@gmail.com',
  headline:
    'I build Java and Spring Boot backends, and the gRPC services that connect them to real medical imaging hardware.',
  intro:
    'Backend engineer with 3+ years shipping production systems at Raymedis — from payments, auth and notification workflows on AWS to real-time fluoroscopy software running on hospital hardware.',
  openTo: 'Open to backend and distributed systems roles',
  links: {
    linkedin: 'https://www.linkedin.com/in/discretebody/',
    github: 'https://github.com/discreteBody',
    codolio: 'https://codolio.com/profile/discretebody',
  },
};

export const highlights = [
  { value: '30s → 8s', label: 'Image acquisition time (P95) after moving from JNI to a C++ gRPC service' },
  { value: '< 6 ms', label: 'P95 latency of the live fluoroscopy video pipeline' },
  { value: '−28%', label: '2K DICOM transfer latency with JPEG-LS lossless compression' },
  { value: '3', label: 'Junior engineers mentored' },
];

export type Role = {
  title: string;
  company: string;
  period: string;
  start: string; // ISO, for structured data
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    title: 'SDE-2',
    company: 'Raymedis',
    period: 'Jun 2026 — Present',
    start: '2026-06',
    summary:
      'Backend for the medical equipment commerce platform, AI imaging products and a new greenfield platform.',
    points: [
      'Built services and REST APIs for catalogue, orders, inventory and payments, plus an admin panel for operations and shipping.',
      'Implemented mobile OTP auth, JWT and RBAC; integrated Razorpay; built license generation with hardware-bound validation.',
      'Designed cross-module idempotency and duplicate-request handling across payment, order, inventory and notification flows.',
      'Built async SMS and email notifications on AWS SQS and SES.',
      'Driving backend architecture for a greenfield platform: service boundaries, Saga-based distributed transactions, event-driven workflows on Lambda, Aurora PostgreSQL and DocumentDB.',
      'Contributing to AI chest X-ray products: AI overlays, pre-filled reports and screening for TB, lung cancer and heart failure.',
      'Mentoring three junior engineers.',
    ],
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'AWS', 'SQS / SES', 'Lambda', 'Aurora PostgreSQL', 'DocumentDB'],
  },
  {
    title: 'SDE-1',
    company: 'Raymedis',
    period: 'Nov 2023 — May 2026',
    start: '2023-11',
    summary:
      'Built and maintained the RxView and FxView radiography and fluoroscopy products, from hardware integration to clinical workflows.',
    points: [
      'Cut image acquisition from ~30 s to 8 s (P95) by replacing a JNI path with an independent C++ service connected over gRPC.',
      'Integrated multiple flat-panel detector and camera vendors through C++ SDK services, including FLIR Spinnaker.',
      'Designed Java ↔ C++ gRPC communication with structured errors, health checks, retries and exponential backoff.',
      'Built a live video pipeline with P95 under 6 ms and P99 ≤ 25 ms across 5,000+ measured iterations.',
      'Real-time image processing in OpenCV: noise suppression, CLAHE and adaptive gamma, plus snapshots and recording.',
      'Cut 2K DICOM transfer latency from 650 ms to 470 ms with JPEG-LS; built DICOM and HIS/RIS workflows.',
      'Re-engineered the legacy WPF RxView app into Java/JavaFX.',
      'Spring Data JPA + PostgreSQL persistence; Docker, GitHub Actions CI/CD and AWS ECS Fargate deployments.',
    ],
    stack: ['Java', 'JavaFX', 'C++', 'gRPC', 'OpenCV', 'DICOM', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    title: 'Software Engineering Intern',
    company: 'Zoho',
    period: 'Mar 2022 — May 2022',
    start: '2022-03',
    summary: 'Built CricMS, a cricket management web application, end to end.',
    points: [
      'Core Java, Servlets and JSP with role-based access control and full CRUD.',
      'Applied SOLID and OOP design patterns; unit-tested with JUnit.',
    ],
    stack: ['Java', 'Servlets', 'JSP', 'JUnit'],
  },
];

export type Project = {
  name: string;
  description: string;
  details?: string;
  stack: string[];
  repo: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: 'Sharded Saga Wallet',
    description: 'Cross-shard money transfers with an orchestrated Saga.',
    details:
      'Apache ShardingSphere over MySQL shards, Saga orchestration with compensation, idempotency keys and retries. Load-tested with k6, integration-tested with Testcontainers.',
    stack: ['Spring Boot', 'ShardingSphere', 'MySQL', 'Resilience4j', 'k6'],
    repo: 'https://github.com/discreteBody/Wallet_Application',
    featured: true,
  },
  {
    name: 'Bandhan',
    description: 'Professional-networking backend built as microservices.',
    details:
      'Spring Cloud gateway, Kafka-driven feeds and notifications, Neo4j connection graph and Redis caching, traced with Zipkin and the ELK stack. 10K+ events/sec in load tests.',
    stack: ['Spring Cloud', 'Kafka', 'Neo4j', 'Redis', 'ELK', 'Zipkin'],
    repo: 'https://github.com/discreteBody/bandhan-x',
    featured: true,
  },
  {
    name: 'Document Q&A (RAG)',
    description: 'Retrieval-augmented chat over your documents with Spring AI.',
    details:
      'Streaming responses, prompt patterns, input guardrails and a RAG pipeline on a Redis vector store.',
    stack: ['Spring AI', 'Redis Vector', 'OpenAI', 'Spring Boot'],
    repo: 'https://github.com/discreteBody/Chat-Application-With-RAG',
    featured: true,
  },
  {
    name: 'Double-Entry Ledger Wallet',
    description: 'Pessimistic locking, deadlock-safe lock ordering and idempotent transactions.',
    stack: ['Spring Boot', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/discreteBody/dino-wallet-service',
  },
  {
    name: 'URL Shortener',
    description: 'Redis cache-aside with sliding TTL and negative caching, PostgreSQL fallback.',
    stack: ['Java 21', 'Spring Boot', 'Redis', 'PostgreSQL'],
    repo: 'https://github.com/discreteBody/UrlShortner',
  },
  {
    name: 'Observability Stack',
    description: 'Micrometer metrics, Prometheus, Grafana P95/P99 dashboards and Alertmanager.',
    stack: ['Prometheus', 'Grafana', 'Micrometer'],
    repo: 'https://github.com/discreteBody/monitoringSystem',
  },
  {
    name: 'Group Chat',
    description: 'Real-time rooms over WebSocket + STOMP with membership checks.',
    stack: ['Spring Boot', 'WebSocket', 'STOMP'],
    repo: 'https://github.com/discreteBody/GroupChat',
  },
  {
    name: 'Playlist Backend',
    description: 'Spotify and YouTube OAuth2 integration with JWT auth.',
    stack: ['Spring Security', 'OAuth2', 'PostgreSQL'],
    repo: 'https://github.com/discreteBody/IlovemusicBackend',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Java 21', 'C++', 'SQL', 'TypeScript'] },
  { group: 'Backend', items: ['Spring Boot', 'Spring Security', 'Hibernate / JPA', 'REST', 'gRPC', 'Microservices', 'Spring AI'] },
  { group: 'Messaging & data', items: ['Kafka', 'Redis', 'PostgreSQL / Aurora', 'MySQL', 'MongoDB', 'Neo4j'] },
  { group: 'Cloud & DevOps', items: ['AWS (EC2, S3, SQS, SES, Lambda, ECS)', 'Docker', 'Kubernetes', 'GitHub Actions'] },
  { group: 'Imaging', items: ['JavaFX', 'OpenCV', 'DICOM', 'JNI'] },
];

export const education = {
  school: 'Vel Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology',
  degree: 'B.Tech, Computer Science and Engineering',
  period: '2019 — 2023',
  note: 'CGPA 8.8',
};

export const recognition = [
  'Best Employee of the Quarter at Raymedis',
  '1,000+ DSA problems solved across LeetCode and CodeChef',
  '3rd place, GeeksforGeeks University Challenge',
];
