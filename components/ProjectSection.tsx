"use client";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ExternalLink, FolderGit2, X } from "lucide-react";

type ProjectCategory = "All" | "AI & Data" | "Systems & IoT" | "Fullstack";

interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  badge?: string;
  summary: string;
  highlights: string[];
  image: string;
  imageContain?: boolean;
  url: string;
  urlLabel: string;
  tech: string[];
  featured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "financial-rag",
    name: "Point-in-Time Financial RAG",
    subtitle: "Undergraduate Thesis · Frozen LLMs & Bayesian Adaptive Retrieval",
    year: "2026",
    category: "AI & Data",
    badge: "Undergraduate Thesis",
    featured: true,
    summary:
      "End-to-end point-in-time financial RAG pipeline over 95,185 news anchors and 122,436 SEC EDGAR regulatory paragraphs across 69 tickers with zero look-ahead bias.",
    highlights: [
      "Built strict point-in-time ingestion & 252-day rolling OLS residual return labeling across 1D/3D/5D horizons.",
      "Implemented Hybrid Retrieval (BM25 + dense cosine embeddings) paired with a rule-based NLP event classifier and deterministic market-context cards.",
      "Integrated online Bayesian Source Memory (Beta-Bernoulli utility with shrinkage) to rerank evidence and generate citation-backed signals on frozen Qwen2.5-7B / Llama-3.1-8B.",
    ],
    image: "/project/financial-rag.svg",
    url: "https://github.com/esuuun",
    urlLabel: "GitHub",
    tech: ["Python", "PyTorch", "BM25 + Dense RAG", "Bayesian Memory", "OLS Regression", "Pandas"],
  },
  {
    id: "drownt",
    name: "DROWNT — Smart Life Vest",
    subtitle: "Edge AI (TinyML), Dual-Core FreeRTOS, LoRa & SAR Dashboard",
    year: "2026",
    category: "Systems & IoT",
    badge: "Despro 2",
    summary:
      "Wearable drowning detection vest running a TinyML Random Forest model on ESP32-S3 (<1 ms inference), streaming GPS & vitals over 915 MHz LoRa to a React SAR map.",
    highlights: [
      "Engineered on-device TinyML Random Forest inference on ESP32-S3 processing SpO2, heart rate, temperature, IMU pitch/roll, and water contact.",
      "Built dual-core FreeRTOS firmware with adaptive 915 MHz SX1276 LoRa telemetry (1–5 km range) and local CO2 inflation + siren triggers.",
      "Developed the tactical SAR mission control web dashboard in React + Leaflet connected via Web Serial API.",
    ],
    image: "/project/drownt.png",
    imageContain: true,
    url: "https://github.com/esuuun",
    urlLabel: "GitHub",
    tech: ["C / FreeRTOS", "ESP32-S3", "TinyML", "LoRa 915MHz", "React.js", "Web Serial API"],
  },
  {
    id: "lerne",
    name: "Lerne — Peer-Tutoring Time Bank",
    subtitle: "STACK 2026 · Postgres Row Level Security & HMAC-SHA256 QR",
    year: "2026",
    category: "Fullstack",
    badge: "STACK 2026",
    summary:
      "Campus peer-tutoring time bank where UI students trade tutoring hours 1:1. All credit rules, row locks, and signed session QR tokens are enforced inside PostgreSQL.",
    highlights: [
      "Enforced Row Level Security (RLS) on every table and an append-only credit ledger with row-level locks to prevent negative balances or double-spending.",
      "Generated 120-second HMAC-SHA256 signed QR session tokens inside PostgreSQL using security-definer transactions.",
      "Verified end-to-end with Playwright E2E tests, real Postgres DB constraint tests, and an automated WCAG 2.2 AA accessibility audit.",
    ],
    image: "/project/lerne.svg",
    url: "https://github.com/esuuun",
    urlLabel: "GitHub",
    tech: ["Next.js", "TypeScript", "PostgreSQL RLS", "HMAC-SHA256", "Playwright", "Supabase"],
  },
  {
    id: "sift-ai",
    name: "SIFT AI — Agentic Research Tool",
    subtitle: "Automated Company Profiling · 100% Test Pass Rate & 82% Coverage",
    year: "2025",
    category: "AI & Data",
    summary:
      "Agentic AI automation workflow that researches company backgrounds and compiles structured sales & entity profiles using FastAPI, Gemini API, and BrowserUse.",
    highlights: [
      "Built modular FastAPI backend orchestrating autonomous web navigation (BrowserUse) and LLM synthesis (Gemini API).",
      "Replaced manual company profiling workflows with structured, reproducible JSON/report outputs.",
      "Delivered with automated unit and integration test suites achieving a 100% pass rate and 82% code coverage prior to release.",
    ],
    image: "/project/siftai.png",
    url: "https://github.com/esuuun",
    urlLabel: "GitHub",
    tech: ["Python", "FastAPI", "Gemini API", "BrowserUse", "React", "PyTest"],
  },
  {
    id: "sisva",
    name: "SISVA Exam & School Platform",
    subtitle: "Freelance Fullstack · Concurrent Anti-Cheat Exam System",
    year: "2025",
    category: "Fullstack",
    summary:
      "Full-stack school management and anti-cheat online exam platform supporting real-time monitoring and automated scoring across concurrent sessions.",
    highlights: [
      "Supported real-time exam monitoring and concurrent session handling for school-wide assessments.",
      "Automated exam grading and reporting workflows, cutting manual grading time by 30%.",
      "Built role-based dashboards for administrators, teachers, students, and parents.",
    ],
    image: "/project/sisva.png",
    url: "https://github.com/esuuun",
    urlLabel: "GitHub",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "teamtrackr",
    name: "TeamTrackr",
    subtitle: "1st Place — Technoskill 1.0 Fullstack Web Development Competition",
    year: "2024",
    category: "Fullstack",
    badge: "1st Place",
    summary:
      "Employee management and attendance tracking web application built with my team—winning 1st place at Technoskill 1.0 Fullstack Competition.",
    highlights: [
      "Designed and shipped full-stack employee directory, task tracking, and role workflows under competition deadlines.",
      "Built a responsive Vite + Tailwind frontend backed by a PostgreSQL relational schema.",
    ],
    image: "/project/teamtrackr.png",
    url: "https://github.com/esuuun/Technoskill-Frontend",
    urlLabel: "GitHub",
    tech: ["React", "Vite", "Tailwind CSS", "PostgreSQL"],
  },
  {
    id: "workoutwiz",
    name: "WorkoutWiz",
    subtitle: "Solo SaaS · AI Workout Planner with Subscription Flow",
    year: "2024",
    category: "Fullstack",
    summary:
      "Solo-built AI workout planning SaaS shipped end-to-end with user authentication, personalized routine generation, and subscription billing.",
    highlights: [
      "Scoped, designed, and deployed the complete full-stack product independently.",
      "Integrated user authentication, PostgreSQL persistence, and subscription payment flow.",
    ],
    image: "/project/workoutwiz.png",
    url: "https://workoutwiz.tech/",
    urlLabel: "Live Site",
    tech: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL"],
  },
];

const FILTERS: ProjectCategory[] = ["All", "AI & Data", "Systems & IoT", "Fullstack"];

function ProjectSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects = PROJECTS.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="project" className="w-full max-w-6xl mx-auto px-4 md:px-8 py-16">
      {/* Header + Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground/50 font-semibold mb-2">
            <FolderGit2 className="w-3.5 h-3.5" />
            Portfolio
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Selected Projects
          </h2>
          <p className="text-foreground/60 text-sm md:text-base mt-1.5">
            Systems, AI pipelines, and full-stack apps I&apos;ve built. Click any card for technical details.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center p-1 rounded-xl bg-secondary/20 border border-border self-start md:self-auto">
          {FILTERS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-3.5 py-1.5 text-xs md:text-sm font-medium rounded-lg transition-colors ${
                  active ? "text-foreground" : "text-foreground/50 hover:text-foreground/80"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectTab"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-secondary border border-border"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bento Grid: 1 Featured Wide Card (2 cols) + Symmetrical 2-col Rows */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project) => {
            const isFeatured = activeCategory === "All" && project.featured;
            return (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelected(project)}
                className={`group cursor-pointer rounded-3xl border border-border bg-secondary/5 hover:bg-secondary/10 hover:border-foreground/25 transition-all overflow-hidden flex flex-col ${
                  isFeatured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
                }`}
              >
                {/* Preview Image */}
                <div
                  className={`relative overflow-hidden border-b md:border-b-0 ${
                    isFeatured
                      ? "aspect-[16/10] md:aspect-auto md:h-full md:border-r border-border"
                      : "aspect-[16/10] border-b border-border"
                  } ${project.imageContain ? "bg-neutral-100" : "bg-card"}`}
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      project.imageContain ? "object-contain p-3" : "object-cover"
                    }`}
                  />
                  {project.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-background/85 backdrop-blur-md text-foreground border border-border">
                      {project.badge}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 md:p-6 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-foreground/50 mb-2">
                      <span className="text-foreground/70 font-medium">{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-foreground/85 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-xs text-foreground/50 mt-0.5">{project.subtitle}</p>
                    <p className="text-sm text-foreground/75 mt-3 leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-[11px] rounded-md bg-secondary/50 text-foreground/80 border border-border"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span className="px-2 py-0.5 text-[11px] rounded-md bg-secondary/30 text-foreground/50 border border-border">
                          +{project.tech.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border/70">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground group-hover:text-foreground/80 transition-colors">
                        Architecture &amp; Details
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-xs text-foreground/55 hover:text-foreground transition-colors"
                      >
                        {project.urlLabel}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Interactive Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-card text-foreground shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-background/80 border border-border flex items-center justify-center text-foreground/70 hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className={`w-full aspect-[16/9] border-b border-border ${
                  selected.imageContain ? "bg-neutral-100" : "bg-background"
                }`}
              >
                <img
                  src={selected.image}
                  alt={selected.name}
                  className={`w-full h-full ${
                    selected.imageContain ? "object-contain p-4" : "object-cover"
                  }`}
                />
              </div>

              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-foreground/60 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary text-foreground border border-border font-medium">
                    {selected.category}
                  </span>
                  {selected.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary/50 text-foreground/85 border border-border font-medium">
                      {selected.badge}
                    </span>
                  )}
                  <span>&middot; {selected.year}</span>
                </div>

                <h3 className="text-2xl font-bold text-foreground">{selected.name}</h3>
                <p className="text-sm text-foreground/55 mt-1">{selected.subtitle}</p>
                <p className="text-sm md:text-base text-foreground/80 mt-4 leading-relaxed">
                  {selected.summary}
                </p>

                <div className="mt-5">
                  <h4 className="text-xs uppercase tracking-wider text-foreground/50 font-semibold mb-2.5">
                    Key Engineering Notes
                  </h4>
                  <ul className="space-y-2 text-sm text-foreground/75 list-disc pl-5">
                    {selected.highlights.map((h, i) => (
                      <li key={i} className="leading-relaxed">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-6">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs rounded-md bg-secondary/60 text-foreground/85 border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-border flex justify-end">
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-foreground text-background font-semibold text-sm hover:opacity-90 transition-opacity"
                  >
                    Open {selected.urlLabel}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default ProjectSection;
