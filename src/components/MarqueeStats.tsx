"use client";

const TECHS = [
  "React.js","Next.js","Node.js","TypeScript","FastAPI","Python",
  "MongoDB","MySQL","PostgreSQL","React Native","Nest.js","Redux",
  "Razorpay","Stripe","LLM APIs","Docker","Vercel","AWS S3",
  "React.js","Next.js","Node.js","TypeScript","FastAPI","Python",
  "MongoDB","MySQL","PostgreSQL","React Native","Nest.js","Redux",
  "Razorpay","Stripe","LLM APIs","Docker","Vercel","AWS S3",
];

const STATS = [
  { num: "1+",  label: "Years Experience" },
  { num: "3+",  label: "Production Systems" },
  { num: "10+", label: "Tech Stacks" },
  { num: "∞",   label: "Lines of Code" },
];

export function Marquee() {
  return (
    <div className="overflow-hidden py-[1.4rem] border-t border-b border-[var(--border)] bg-[var(--surface)]">
      <div className="marquee-track">
        {TECHS.map((tech, i) => (
          <div
            key={i}
            className="font-clash text-[0.9rem] font-semibold tracking-[0.05em] text-[var(--muted)] flex items-center gap-4 shrink-0"
          >
            <span className="w-[5px] h-[5px] rounded-full bg-[var(--accent3)] inline-block shrink-0" />
            {tech}
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatsBar() {
  return (
    <div className="bg-[var(--card)] border-b border-[var(--border)] py-8 px-16 flex justify-center gap-20 flex-wrap">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={`reveal ${i > 0 ? `reveal-delay-${i}` : ""} text-center`}
        >
          <div className="font-clash text-[2.2rem] font-extrabold text-[var(--text)] tracking-[-0.03em]">
            {s.num}
          </div>
          <div className="text-[0.75rem] text-[var(--muted)] font-cabinet tracking-[0.06em] mt-1 uppercase">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}