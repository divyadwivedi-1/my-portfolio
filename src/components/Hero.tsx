"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const orb1 = useRef<HTMLDivElement>(null);
  const orb2 = useRef<HTMLDivElement>(null);
  const orb3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (orb1.current) orb1.current.style.transform = `translateY(${y * 0.25}px)`;
      if (orb2.current) orb2.current.style.transform = `translateY(${y * 0.40}px)`;
      if (orb3.current) orb3.current.style.transform = `translateY(${y * 0.15}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-16 pt-28 pb-20"
    >
      {/* BG */}
      <div className="grid-bg absolute inset-0 z-0">
        <div ref={orb1} className="orb orb-1" />
        <div ref={orb2} className="orb orb-2" />
        <div ref={orb3} className="orb orb-3" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[920px] w-full">

        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-[14px] py-[5px] rounded-[4px] border border-[var(--border-md)] bg-[var(--card)] text-[0.72rem] text-[var(--muted)] font-clash tracking-[0.12em] uppercase mb-8 animate-fadeUp">
          <span className="pulse-dot w-[6px] h-[6px] bg-[#555] rounded-full inline-block" />
          Available for opportunities
        </div>

        {/* Title */}
        <h1 className="font-clash text-[clamp(3rem,7.5vw,6.5rem)] font-extrabold leading-none mb-6 tracking-[-0.03em] text-[var(--text)] animate-fadeUp-100">
          <span className="block">Hi, I&apos;m</span>
          <span className="grad-text block">Divya Dwivedi</span>
          <span className="block font-light text-[0.6em] text-[var(--muted)] tracking-[0.01em] mt-[0.2em]">
            Full Stack Developer
          </span>
        </h1>

        {/* Sub */}
        <p className="text-[1.05rem] text-[var(--muted)] leading-[1.75] max-w-[500px] mb-10 font-cabinet animate-fadeUp-200">
          Full Stack Developer with 1.6 years building production-grade web applications
          across FinTech, Agri-Tech, E-Commerce, and AI-driven platforms — from scalable
          REST APIs to pixel-perfect frontends.
        </p>

        {/* CTAs */}
        <div className="flex gap-4 flex-wrap animate-fadeUp-300">
          <a
            href="#projects"
            className="px-[30px] py-[13px] rounded-[6px] bg-[var(--text)] text-[var(--bg)] font-clash text-[0.88rem] font-semibold no-underline inline-flex items-center gap-2 transition-[opacity,transform] duration-[250ms] hover:opacity-80 hover:-translate-y-0.5"
          >
            View Projects →
          </a>
          <a
            href="#contact"
            className="px-[30px] py-[13px] rounded-[6px] border border-[var(--border-md)] bg-transparent text-[var(--text)] font-clash text-[0.88rem] font-semibold no-underline inline-flex items-center gap-2 transition-all duration-[250ms] hover:bg-[var(--surface)] hover:-translate-y-0.5"
          >
            Let&apos;s Connect
          </a>
        </div>
      </div>
    </section>
  );
}