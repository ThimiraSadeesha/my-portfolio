import type { Tech } from "@/data/tech";

/**
 * Everything on /projects comes from this list, in this order.
 */
export type Project = {
  /** Exact GitHub repository name. Leave out when the code is not public. */
  repo?: string;
  name: string;
  description: string;
  stack: Tech[];
  /** Extra link, e.g. a live site or npm page. */
  link?: { label: string; href: string };
  /** Shown on the home page. */
  featured?: boolean;
};

export const GITHUB_USERNAME = "ThimiraSadeesha";

export const repoUrl = (repo: string) =>
  `https://github.com/${GITHUB_USERNAME}/${repo}`;

export const PROJECTS: Project[] = [
  {
    repo: "aws-simulation",
    name: "CloudSim",
    description:
      "An AWS-style cloud you can run on a laptop. It has a real IAM policy engine, VPC routing, load balancing and auto scaling, plus guided labs that check your work against live simulator state.",
    stack: ["Go", "Rust", "Next.js", "SQLite"],
    featured: true,
  },
  {
    name: "Pocket",
    description:
      "A free monthly budget planner. It works out what you really saved, splits spending into needs and wants, spreads big bills over the months before they are due, and imports your Excel budget.",
    stack: ["Next.js"],
    link: { label: "Live", href: "https://pocket.auren.rest/" },
    featured: true,
  },
  {
    repo: "k8s-config",
    name: "K3s cluster",
    description:
      "The source of truth for the Kubernetes cluster I run myself. A push builds the image, updates the Kustomize overlay and deploys it, with a reviewer required before production.",
    stack: ["Kubernetes", "GitHub Actions", "Grafana"],
    featured: true,
  },
  {
    repo: "repliq-db-cli",
    name: "Repliq DB",
    description:
      "A command-line tool that backs up and copies whole MySQL databases, including views, triggers, stored procedures and events. Published on npm and Homebrew.",
    stack: ["TypeScript", "Node.js", "MySQL"],
    link: { label: "npm", href: "https://www.npmjs.com/package/repliq-db" },
    featured: true,
  },
  {
    repo: "zent-app",
    name: "Zent",
    description:
      "A dashboard for watching remote Linux servers and managing their Docker containers over SSH, with every API payload encrypted using AES-256-GCM.",
    stack: ["Next.js", "Docker"],
    link: { label: "Live", href: "https://zent.auren.rest/login" },
    featured: true,
  },
  {
    repo: "Accident-Detection-Mobile-App",
    name: "Accident Detection",
    description:
      "Sensors on an ESP32 detect a crash, and the app alerts emergency contacts with the exact location. Includes a NestJS API and an Angular dashboard.",
    stack: ["Flutter", "NestJS", "MQTT"],
  },
  {
    repo: "tcp-from-scratch",
    name: "TCP from scratch",
    description:
      "A raw TCP server that parses HTTP requests and routes them by hand, with no framework.",
    stack: ["Go"],
  },
  {
    repo: "n8n-automations",
    name: "Recruitment pipeline",
    description:
      "Scores incoming CVs with an LLM, books interviews in Google Calendar, and logs every candidate to Airtable.",
    stack: ["n8n", "Airtable"],
  },
  {
    repo: "lumilogger",
    name: "Lumi Logger",
    description:
      "A small logging library for Node.js with coloured console output, file persistence and full type definitions.",
    stack: ["TypeScript", "Node.js"],
    link: { label: "npm", href: "https://www.npmjs.com/package/lumilogger" },
  },
  {
    repo: "fullstack-kubernetes-lab",
    name: "Kubernetes lab",
    description:
      "A full-stack app on Minikube with horizontal pod autoscaling and load tests to prove it scales.",
    stack: ["Next.js", "NestJS", "MySQL", "Kubernetes"],
  },
  {
    repo: "postgres-replication-docker",
    name: "Postgres replication",
    description:
      "Streaming replication with one primary and two replicas in Docker Compose, with tutorials and troubleshooting notes.",
    stack: ["PostgreSQL", "Docker"],
  },
  {
    repo: "nest-api-ci-cd-pipeline",
    name: "Nest pipeline",
    description:
      "A GitHub Actions pipeline that deploys a NestJS API to a VPS with Docker Compose.",
    stack: ["GitHub Actions", "NestJS", "Docker"],
  },
  {
    repo: "lawyer-plus-app",
    name: "Lawyer Plus",
    description:
      "Practice management for law firms: clients, cases, documents, billing and calendar, with role-based access.",
    stack: ["PHP", "MySQL", "Bootstrap"],
  },
  {
    repo: "Newspaper-Distribution-Mobile-App",
    name: "Distributor App",
    description:
      "An Android app for newspaper distributors to plan trips, follow routes on a map and keep delivery records.",
    stack: ["Android", "PHP", "SQLite"],
  },
];
