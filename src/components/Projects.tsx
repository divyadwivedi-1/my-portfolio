"use client";
import { useState } from "react";

const PROJECTS = [
  {
    emoji: "📈",
    label: "FinTech",
    title: "FinTech Advisory & Portfolio Management Platform",
    desc: "Full-stack fintech platform with investment portfolio subscriptions, real-time performance tracking, financial analytics dashboards, payment integrations (Razorpay/Stripe), and role-based admin panels. Optimized for low-latency API responses on large financial datasets.",
    tags: ["Next.js","React Native","FastAPI","MySQL","Razorpay","Redux","Digio"],
    liveUrl: "https://www.altqube.com/",
    githubUrl: "#",
  },
  {
    emoji: "🐄",
    label: "Agri-Tech",
    title: "Milk Rush — Dairy Farm Management Platform",
    desc: "End-to-end dairy farm management system with website, mobile app, backend APIs, and admin dashboard. Supports cattle records, health monitoring, farm operations, multi-user access, automated notifications, and scheduled background tasks.",
    tags: ["React.js","React Native","Node.js","MongoDB","REST API"],
    liveUrl: "https://www.milkrush.in/",
    githubUrl: "#",
  },
  {
    emoji: "🤖",
    label: "AI · SaaS",
    title: "Flickly — AI-Powered Survey Platform",
    desc: "AI-powered survey platform where users generate complete surveys from a single prompt using LLM APIs. Built responsive dashboards for survey creation, publishing, and analytics. Integrated authentication, performance caching, and backend AI-generation endpoints.",
    tags: ["Next.js","TypeScript","LLM APIs","React Query","Zustand","Vercel"],
    liveUrl: "https://www.flickly.co/",
    githubUrl: "#",
  },
];

const EXTRA_PROJECT = {
  emoji: "💼",
  label: "Consulting",
  title: "Tech Future Consulting",
  desc: "Professional technology consulting platform offering strategic guidance, digital transformation services, and end-to-end tech solutions for businesses looking to scale and modernize their operations.",
  tags: ["Consulting","Web","Strategy","Digital Transformation"],
  liveUrl: "https://techfutureconsulting.com/",
  githubUrl: "#",
};

export default function Projects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? [...PROJECTS, EXTRA_PROJECT] : PROJECTS;

  return (
    <section id="projects" className="bg-theme-surface px-16 py-14">
      <div className="max-w-[1160px] mx-auto">

        {/* Header */}
        <div className="mb-12 flex justify-between items-end flex-wrap gap-4">
          <div>
            <div className="section-tag reveal">Projects</div>
            <h2 className="reveal font-clash text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em]">
              Things I&apos;ve built
            </h2>
          </div>
          <button
            onClick={() => setShowAll((prev) => !prev)}
            className="reveal px-5 py-[9px] rounded-[6px] border border-theme-border-md bg-transparent text-theme-muted font-clash text-[0.8rem] font-semibold no-underline transition-all duration-[250ms] hover:bg-theme-text hover:text-theme-bg hover:border-theme-text cursor-pointer"
          >
            {showAll ? "Show Less ↑" : "View All →"}
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-5">
          {visibleProjects.map((p, i) => (
            <div
              key={p.title}
              className={`reveal ${i > 0 ? `reveal-delay-${i}` : ""} bg-[var(--card)] border border-[var(--border)] rounded-[10px] overflow-hidden transition-all duration-[350ms] ease-in-out hover:-translate-y-[5px] hover:shadow-card-hover hover:border-theme-border-md`}
            >
              {/* Thumb */}
              <div className="h-[180px] bg-[var(--surface)] flex items-center justify-center relative border-b border-[var(--border)]">
                <span className="text-[3.5rem] opacity-25">{p.emoji}</span>
                <span className="absolute top-[0.9rem] right-[0.9rem] px-[9px] py-[3px] rounded-[4px] border border-[var(--border)] bg-[var(--card)] text-[0.65rem] text-[var(--muted)] font-clash tracking-[0.1em] uppercase">
                  {p.label}
                </span>
              </div>

              {/* Body */}
              <div className="p-[1.4rem]">
                <div className="font-clash text-[1.05rem] font-bold mb-[0.4rem] text-[var(--text)] tracking-[-0.01em]">
                  {p.title}
                </div>
                <div className="text-[0.83rem] text-[var(--muted)] leading-[1.65] mb-4 font-cabinet">
                  {p.desc}
                </div>
                <div className="flex gap-[6px] flex-wrap mb-4">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-[9px] py-[2px] rounded-[4px] bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)] text-[0.7rem] font-clash tracking-[0.04em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[0.8rem] text-[var(--muted)] no-underline font-clash font-semibold transition-colors duration-200 hover:text-[var(--text)]"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}