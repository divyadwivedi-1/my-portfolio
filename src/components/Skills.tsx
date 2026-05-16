"use client";
import { useEffect } from "react";

const SKILLS = [
  { icon:"⚛️", name:"Frontend",       desc:"React.js, Next.js, React Native, Angular, TypeScript, Redux, Zustand, React Query, Tailwind CSS, Bootstrap",      level:85, label:"Advanced" },
  { icon:"🖥️", name:"Backend",        desc:"Node.js, Nest.js, Express.js, Python, FastAPI, REST API Design, Microservices, Webhooks, Performance Optimization", level:80, label:"Proficient" },
  { icon:"🗄️", name:"Databases",      desc:"MongoDB, MySQL, PostgreSQL, Query Optimisation, Indexing, Mongoose, Authentication & Authorization",                level:75, label:"Proficient" },
  { icon:"💳", name:"Integrations",   desc:"Payment Gateways (Razorpay, Stripe), SendGrid, WhatsApp Business API, Firebase, Digio, LLM/AI APIs",               level:78, label:"Proficient" },
  { icon:"💬", name:"Languages",      desc:"JavaScript (ES6+), TypeScript, Python, SQL, HTML5/CSS3",                                                            level:85, label:"Advanced" },
  { icon:"☁️", name:"DevOps & Cloud", desc:"Git, GitHub, Vercel, Netlify, AWS (S3), Docker basics, CI/CD pipelines, Linux CLI",                               level:65, label:"Intermediate" },
];

export default function Skills() {
  useEffect(() => {
    const ob = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target.querySelector(".skill-bar-fill") as HTMLElement | null;
            if (bar) bar.classList.add("animated");
            ob.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -30px 0px" }
    );
    const t = setTimeout(() => {
      document.querySelectorAll(".skill-card-item").forEach((el) => ob.observe(el));
    }, 80);
    return () => { ob.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <section id="skills" className="bg-[var(--surface)] px-16 py-24">
      <div className="max-w-[1160px] mx-auto">

        <div className="reveal text-center mb-16">
          <div className="section-tag justify-center">Technical Skills</div>
          <h2 className="font-clash text-[clamp(2rem,4vw,3rem)] font-bold tracking-[-0.02em]">
            What I work with
          </h2>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(270px,1fr))] gap-5">
          {SKILLS.map((sk, i) => (
            <div
              key={sk.name}
              className={`skill-card-item reveal ${i % 3 !== 0 ? `reveal-delay-${i % 3}` : ""} bg-[var(--card)] border border-[var(--border)] rounded-[10px] p-7 transition-all duration-[350ms] ease-in-out cursor-default hover:border-[var(--border-hover)] hover:-translate-y-1 hover:shadow-skill-hover`}
            >
              <div className="text-[1.8rem] mb-[0.9rem]">{sk.icon}</div>
              <div className="font-clash text-base font-bold mb-[0.4rem] text-[var(--text)] tracking-[-0.01em]">
                {sk.name}
              </div>
              <div className="text-[0.82rem] text-[var(--muted)] leading-[1.6] mb-[1.1rem] font-cabinet">
                {sk.desc}
              </div>
              <div className="h-[2px] bg-[var(--border)] rounded-[2px] overflow-hidden">
                {/* --target-width is a runtime value set by JS, style prop required */}
                <div
                  className="skill-bar-fill"
                  style={{ "--target-width": `${sk.level}%` } as React.CSSProperties}
                />
              </div>
              <div className="text-[0.7rem] text-[var(--muted)] text-right mt-[5px] font-clash tracking-[0.08em] uppercase">
                {sk.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}