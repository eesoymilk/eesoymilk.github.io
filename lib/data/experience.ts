import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "fieldai",
    company: "FieldAI",
    position: "Software Engineer, MLOps",
    location: "Irvine, CA",
    startDate: "2026-08",
    endDate: null,
    bullets: [
      "First-line PagerDuty responder for production robotics data pipelines (2M+ Airflow task runs per month), working with site engineers to diagnose errors and turning failures into fixes such as smarter retries with more resources and consolidated Kubernetes schedulers.",
      "Support the Trunk merge queue rollout by replacing long-lived GitHub Actions secrets with short-lived credentials for 200k+ workflow runs per month, using dedicated IAM roles via GitHub OIDC for AWS Secrets Manager and a Lambda broker for GitHub PATs.",
      "Enabled developers to test changes to 100+ Airflow DAGs before merging by provisioning isolated, self-hosted Airflow environments on EKS from a pull request label, with automatic graceful shutdown when they go idle or the PR merges.",
      "Sped up warm-cache builds roughly 2× by migrating image builds from AWS Step Functions and Batch to Actions Runner Controller on EKS.",
      "Delivered two customer-isolated mapping environments integrating robot uploads, Airflow post-processing, and dedicated S3 migration.",
    ],
    technologies: [
      "Airflow",
      "Kubernetes",
      "AWS (EKS, IAM, Lambda, S3)",
      "GitHub Actions",
      "Python",
      "Docker",
    ],
  },
  {
    id: "shin-da",
    company: "Shin-Da Information Co., Ltd.",
    position: "Software Engineer (Contract)",
    location: "Taichung, Taiwan",
    startDate: "2025-04",
    endDate: "2025-09",
    bullets: [
      "Cut financial report review time by 35% by building an internal platform with production and staging environments for CPAs.",
    ],
    technologies: ["Python", "AWS", "PostgreSQL"],
  },
  {
    id: "marker-x",
    company: "Marker X Biomedical Co., Ltd.",
    position: "Software Engineer (Contract)",
    location: "Taipei, Taiwan",
    startDate: "2024-03",
    endDate: "2024-08",
    bullets: [
      "Unified mass spectrometry, experiment data, and client tissue samples in PostgreSQL and reduced analysis pipeline latency by 90%.",
    ],
    technologies: ["PostgreSQL", "Python", "Mass Spectrometry", "Backend"],
  },
  {
    id: "itri",
    company: "Industrial Technology Research Institute (ITRI)",
    position: "Research Development & Software Engineer Intern",
    location: "Hsinchu, Taiwan",
    startDate: "2023-07",
    endDate: "2023-12",
    bullets: [
      "Built a RAG-based memory system and fine-tuned PyTorch models for elder-care robots, achieving 90% intent recognition.",
      "Designed a high-concurrency Go backend for secure record exchange in Taiwan's National Health Insurance system.",
    ],
    technologies: ["Go", "PyTorch", "RAG"],
  },
];
