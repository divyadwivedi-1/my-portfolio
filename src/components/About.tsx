"use client";
import { useState } from "react";

const CHIPS = [
  "Problem Solving","Clean Code","Agile/Scrum","System Design",
  "AI Integration","Payment Gateways","Performance Optimization","API Design",
];

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-theme-surface px-16 py-24">
      <div className="about-grid max-w-[1160px] mx-auto grid grid-cols-2 gap-20 items-center">

        {/* Photo column */}
        <div className="float-anim reveal relative">
          <div className="photo-frame">
            {!imgError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src="/assets/divya.jpg"
                alt="Divya Dwivedi"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-top block"
              />
            ) : (
              <div className="photo-placeholder">
                <div className="photo-placeholder-initials">DD</div>
                <div className="photo-placeholder-label">
                  Add your photo at<br />
                  <code className="text-[0.7rem] opacity-70">public/assets/divya.jpeg</code>
                </div>
              </div>
            )}
          </div>

          {/* Floating badge */}
          <div className="float-anim float-delay absolute -bottom-[18px] -right-[18px] bg-[var(--card)] border border-[var(--border-md)] rounded-[10px] px-5 py-[0.9rem] flex items-center gap-[10px] shadow-badge">
            <span className="text-[1.6rem]">⚡</span>
            <div>
              <div className="text-[0.7rem] text-[var(--muted)] font-cabinet">Currently</div>
              <div className="font-clash text-[0.95rem] font-bold text-[var(--text)]">Open to Work</div>
            </div>
          </div>
        </div>

        {/* Text column */}
        <div className="reveal reveal-delay-1">
          <div className="section-tag">About Me</div>
          <h2 className="font-clash text-[clamp(1.8rem,3.5vw,3rem)] font-bold leading-[1.15] mb-6 tracking-[-0.02em]">
            Passionate developer with an eye for{" "}
            <em className="italic font-normal text-[var(--muted)]">details</em>
          </h2>
          <p className="text-[var(--muted)] leading-[1.8] text-base mb-[1.1rem] font-cabinet">
            I&apos;m Divya Dwivedi, a Full Stack Developer (MERN | Python) with 1+ years of experience
            building scalable, production-grade web and mobile applications across FinTech, Agri-Tech,
            E-Commerce, SaaS, and AI-driven platforms. I&apos;ve designed and delivered 3+ large-scale
            systems from the ground up.
          </p>
          <p className="text-[var(--muted)] leading-[1.8] text-base mb-8 font-cabinet">
            Proven experience integrating AI/LLM services, building secure payment systems, real-time
            architectures, and third-party API integrations. I enjoy owning products end-to-end — from
            system design and backend APIs to frontend UI and deployment.
          </p>

          <div className="flex flex-wrap gap-2">
            {CHIPS.map((chip) => (
              <span
                key={chip}
                className="px-[13px] py-[5px] rounded-[4px] border border-[var(--border-md)] bg-[var(--card)] text-[0.78rem] text-[var(--muted)] font-cabinet transition-all duration-[250ms] cursor-default hover:bg-[var(--text)] hover:text-[var(--bg)] hover:border-[var(--text)]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}