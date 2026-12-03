"use client";
import React, { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Briefcase,
  ChevronDown,
  ExternalLink,
  MapPin,
} from "lucide-react";

type Category = "All" | "Industry" | "Research & Campus";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  type: string;
  category: "Industry" | "Research & Campus";
  period: string;
  location: string;
  logo: string;
  isCurrent?: boolean;
  bullets: string[];
  skills: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    id: "superbank",
    role: "AML MIS & Reporting Intern",
    company: "Superbank",
    type: "Internship",
    category: "Industry",
    period: "Sep 2026 – Present",
    location: "Jakarta, Indonesia",
    logo: "/logos/superbank.svg",
    isCurrent: true,
    bullets: [
      "Supported the design, deployment, and management of real-time AML MIS monitoring and compliance reporting dashboards.",
      "Conducted gap analysis between legacy rule-based AML monitoring systems and Machine Learning (ML) models built by data scientists to evaluate detection accuracy and operational impact.",
      "Audited existing AML rule logic and tuned parameters to close detection blind spots.",
      "Executed SQL and Python ad-hoc queries to investigate behavioral and geographic anomalies (e.g., high-risk or overseas login patterns) for regulatory compliance inquiries.",
    ],
    skills: ["SQL", "Python", "AML Monitoring", "Rule Auditing", "Gap Analysis", "Dashboards"],
  },
  {
    id: "ntust",
    role: "Research Assistant Intern (TEEP 2026 Awardee)",
    company: "National Taiwan University of Science and Technology (NTUST)",
    type: "Research",
    category: "Research & Campus",
    period: "Jun 2026 – Aug 2026",
    location: "Taipei, Taiwan",
    logo: "/logos/ntust.png",
    bullets: [
      "Deployed and operated containerized 5G core microservices using Docker Compose on Ubuntu Linux for a Non-3GPP/ISAC integration prototype.",
      "Troubleshot container networking, dynamic IP reconfiguration, and inter-service dependencies across restarts.",
      "Automated environment provisioning and MongoDB data layer validation using shell scripting and structured hypothesis-driven testing.",
    ],
    skills: ["Docker Compose", "Ubuntu Linux", "MongoDB", "Shell Scripting", "5G Core", "System Validation"],
  },
  {
    id: "nanovest",
    role: "QA Engineer Intern",
    company: "Nanovest",
    type: "Internship",
    category: "Industry",
    period: "Feb 2026 – Aug 2026",
    location: "Jakarta, Indonesia",
    logo: "/logos/nanovest.png",
    bullets: [
      "Translated business and compliance requirements into structured BDD test specifications across 32 feature stories for a multi-currency wallet rollout.",
      "Executed UAT and debugged failing automated test cases in the Robot Framework suite across 6 production releases.",
      "Tracked 16 defects in Jira with 14 resolved and shipped, and authored structured release sign-off documentation for audit compliance.",
    ],
    skills: ["Robot Framework", "BDD / UAT", "Jira", "Test Automation", "Fintech"],
  },
  {
    id: "netlab",
    role: "Laboratory Assistant",
    company: "Network Laboratory, Universitas Indonesia",
    type: "Teaching",
    category: "Research & Campus",
    period: "Jun 2025 – Jul 2026",
    location: "Depok, Indonesia",
    logo: "/logos/ui.svg",
    bullets: [
      "Instructed Linux Operating Systems, Computer Networks, SQL Database Systems, and Java Object-Oriented Programming coursework.",
      "Prepared practical lab modules and ran weekly hands-on debugging and code review sessions for undergraduate students.",
    ],
    skills: ["Linux OS", "SQL", "Java (OOP)", "Computer Networks", "Code Review"],
  },
  {
    id: "pertamina",
    role: "SSC ICT Intern",
    company: "Pertamina Kilang Internasional",
    type: "Internship",
    category: "Industry",
    period: "Jul 2025 – Aug 2025",
    location: "Indramayu, Indonesia",
    logo: "/logos/pertamina.svg",
    bullets: [
      "Built and maintained a real-time SNMP network monitoring dashboard (Python, FastAPI, PostgreSQL) polling critical metrics every 30 seconds with >99% validated accuracy.",
      "Supported 24/7 industrial network operations and troubleshooting in mission-critical environments.",
    ],
    skills: ["Python", "FastAPI", "PostgreSQL", "SNMP", "24/7 Operations"],
  },
  {
    id: "exercise",
    role: "Senior Software Engineer",
    company: "Exercise FTUI",
    type: "Leadership",
    category: "Research & Campus",
    period: "Jan 2025 – Feb 2026",
    location: "Depok, Indonesia",
    logo: "/logos/exercise.png",
    bullets: [
      "Led a team of 5 developers shipping full-stack registration and payment web apps (React/Next.js) supporting 500+ users, cutting manual admin workload by 60%.",
    ],
    skills: ["Next.js", "React", "TypeScript", "Team Leadership", "Git"],
  },
];

const CATEGORIES: Category[] = ["All", "Industry", "Research & Campus"];

export function MyTimeline() {
  const [filter, setFilter] = useState<Category>("All");
  const [expandedIds, setExpandedIds] = useState<string[]>(["superbank", "ntust"]);
  const railRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 80%", "end 60%"],
  });
  const railHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const filtered = EXPERIENCES.filter(
    (item) => filter === "All" || item.category === filter
  );

  const allExpanded =
    filtered.length > 0 && filtered.every((item) => expandedIds.includes(item.id));

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filtered.map((item) => item.id));
    }
  };

  return (
    <section id="journey" className="w-full max-w-5xl mx-auto px-4 md:px-8 py-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-foreground/50 font-semibold mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            Career &amp; Research
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Experience &amp; Journey
          </h2>
          <p className="text-foreground/60 text-sm md:text-base mt-1.5">
            Roles across digital banking, fintech, industrial operations, and systems research.
          </p>
        </div>

        <a
          href="https://www.linkedin.com/in/mikhsank/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-secondary/10 hover:bg-secondary/30 hover:border-foreground/25 text-sm font-medium text-foreground transition-colors self-start md:self-auto"
        >
          View on LinkedIn
          <ExternalLink className="w-3.5 h-3.5 text-foreground/60" />
        </a>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="inline-flex items-center p-1 rounded-xl bg-secondary/20 border border-border">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-3.5 py-1.5 text-xs md:text-sm font-medium rounded-lg transition-colors ${
                  active ? "text-foreground" : "text-foreground/50 hover:text-foreground/80"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="expFilter"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-secondary border border-border"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={toggleAll}
          className="text-xs md:text-sm text-foreground/60 hover:text-foreground transition-colors px-3 py-1.5 rounded-lg border border-border bg-secondary/10 hover:bg-secondary/30"
        >
          {allExpanded ? "Collapse all" : "Expand all"}
        </button>
      </div>

      {/* LinkedIn-Style Feed with Monochrome Scroll Progress Rail */}
      <div ref={railRef} className="relative pl-6 md:pl-10">
        <div className="absolute left-2 md:left-3.5 top-3 bottom-3 w-[2px] bg-border rounded-full" />
        <motion.div
          style={{ height: railHeight }}
          className="absolute left-2 md:left-3.5 top-3 w-[2px] bg-gradient-to-b from-foreground via-foreground/40 to-transparent rounded-full origin-top"
        />

        <div className="flex flex-col gap-4">
          {filtered.map((item, idx) => {
            const isOpen = expandedIds.includes(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="relative"
              >
                {/* Node Marker */}
                <span
                  className={`absolute -left-[21px] md:-left-[31px] top-6 w-3 h-3 rounded-full border-2 ${
                    item.isCurrent
                      ? "bg-foreground border-foreground/40 shadow-[0_0_10px_rgba(255,255,255,0.45)]"
                      : "bg-background border-foreground/40"
                  }`}
                />

                <div
                  className={`rounded-3xl border transition-colors bg-secondary/5 backdrop-blur-sm ${
                    isOpen
                      ? "border-foreground/20 bg-secondary/10"
                      : "border-border hover:border-foreground/25"
                  }`}
                >
                  {/* Clickable Card Header */}
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-4 md:p-5 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 md:gap-4 min-w-0">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 border border-border overflow-hidden">
                        <img
                          src={item.logo}
                          alt={`${item.company} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base md:text-lg font-semibold text-foreground">
                            {item.role}
                          </h3>
                          {item.isCurrent && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-secondary text-foreground border border-border">
                              <span className="w-1.5 h-1.5 rounded-full bg-foreground animate-pulse" />
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-foreground/85 font-medium mt-0.5">
                          {item.company}{" "}
                          <span className="text-foreground/50 font-normal">&middot; {item.type}</span>
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-foreground/50 mt-1">
                          <span>{item.period}</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-foreground/50 shrink-0 mt-1 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-foreground" : ""
                      }`}
                    />
                  </button>

                  {/* Collapsible Details */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-5 md:px-5 md:pb-5 pt-1 md:pl-[88px] border-t border-border/60">
                          <ul className="space-y-2 text-sm text-foreground/75 list-disc pl-4 mt-3">
                            {item.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="leading-relaxed">
                                {bullet}
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-1.5 mt-4">
                            {item.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2.5 py-0.5 text-xs rounded-md bg-secondary/50 text-foreground/80 border border-border"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
