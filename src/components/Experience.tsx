"use client";

const EXPERIENCES = [
  {
    role: "Full Stack Developer",
    type: "Job",
    company: "Finome Technologies",
    companyUrl: null,
    period: "Feb 2025 – Present",
    dotShade: "var(--text)",
    points: [
      "Developed and shipped multiple full-stack web applications across FinTech, Agri-Tech, and SaaS platforms",
      "Built scalable REST APIs with optimized database queries and caching strategies, improving application performance",
      "Designed responsive frontend interfaces and admin dashboards using reusable component architecture",
      "Integrated LLM-powered services and AI model APIs into backend workflows enabling intelligent automation",
      "Built FinTech Advisory Platform — portfolio management, payment integrations (Razorpay/Stripe), role-based dashboards",
      "Built Milk Rush — dairy farm management system with React Native mobile app, cattle records, and health tracking APIs",
    ],
  },
  {
    role: "Tech Intern · MERN Full Stack Developer",
    type: "Internship · 3 months",
    company: "Silo Fortune",
    companyUrl: "https://www.silofortune.com/",
    period: "Nov 2024 – Jan 2025",
    dotShade: "var(--muted)",
    points: [
      "Built web-based platforms with reusable UI components and backend APIs",
      "Assisted in designing responsive frontend interfaces and integrating REST APIs",
      "Gained hands-on experience in MERN full-stack development lifecycle and Git workflows",
    ],
  },
  {
    role: "Master of Business Administration (MBA)",
    type: "Education",
    company: "Computer Science & Engineering — Galgotia's Institute of Management and Technology",
    companyUrl: null,
    period: "2023 – 2025 · CGPA 8.0",
    dotShade: "var(--accent3)",
    points: [
      "Specialization in Information Technology and Systems Management",
      "Gained knowledge in IT project management, business analytics, and technology strategy",
    ],
  },
  {
    role: "Bachelor of Technology (B.Tech)",
    type: "Education",
    company: "Computer Science & Engineering — Maharaja Ranjit Singh Punjab Technical University",
    companyUrl: null,
    period: "2019 – 2023 · CGPA 8.5",
    dotShade: "var(--accent3)",
    points: [
      "Strong foundation in Data Structures, Algorithms, DBMS, and Operating Systems",
      "Built multiple academic projects using modern web technologies",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-theme-bg px-2 py-14">
      <div className="max-w-[920px] mx-auto">

        <div className="text-center mb-16">
          <div className="section-tag reveal justify-center">Experience</div>
          <h2 className="reveal font-clash text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em]">
            My Journey
          </h2>
        </div>

        <div className="relative pl-12">
          {/* Vertical line */}
          <div className="timeline-line absolute left-0 top-0 bottom-0 w-px" />

          {EXPERIENCES.map((exp, i) => (
            <div
              key={exp.role}
              className={`reveal ${i > 0 ? `reveal-delay-${Math.min(i, 3)}` : ""} relative ${i < EXPERIENCES.length - 1 ? "mb-12" : ""}`}
            >
              {/* Dot — dotShade is dynamic so style prop is required here */}
              <div
                className="absolute -left-12 top-[0.55rem] w-[11px] h-[11px] rounded-full border-2 border-theme-bg -translate-x-1/2 shadow-dot"
                style={{ background: exp.dotShade }}
              />

              {/* Header */}
              <div className="mb-3">
                <div className="flex items-center gap-[10px] flex-wrap">
                  <div className="font-clash text-[1.1rem] font-bold text-[var(--text)] tracking-[-0.01em]">
                    {exp.role}
                  </div>
                  <span className="px-[9px] py-[2px] rounded-[4px] border border-[var(--border-md)] bg-[var(--card)] text-[0.68rem] font-clash text-[var(--muted)] tracking-[0.06em] uppercase">
                    {exp.type}
                  </span>
                </div>

                {exp.companyUrl ? (
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[0.88rem] text-[var(--accent2)] no-underline font-cabinet mt-[3px] transition-colors duration-200 hover:text-[var(--text)]"
                  >
                    {exp.company} ↗
                  </a>
                ) : (
                  <div className="text-[0.88rem] text-[var(--muted)] font-cabinet mt-[3px]">
                    {exp.company}
                  </div>
                )}

                <div className="inline-flex items-center px-[10px] py-[3px] rounded-[4px] bg-theme-surface border border-theme-border text-[0.72rem] text-[var(--muted)] font-clash tracking-[0.05em] mt-2">
                  {exp.period}
                </div>
              </div>

              {/* Points */}
              <ul className="list-none mt-3">
                {exp.points.map((pt) => (
                  <li
                    key={pt}
                    className="text-[0.875rem] text-[var(--muted)] py-1 pl-[1.1rem] relative leading-[1.75] font-cabinet"
                  >
                    <span className="absolute left-0 text-theme-accent3 text-[0.65rem] top-2">▸</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}