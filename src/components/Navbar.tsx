"use client";
import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/useTheme";

const LINKS = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggle }           = useTheme();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] flex justify-between items-center backdrop-blur-[18px] bg-[var(--nav-bg)] border-b border-[var(--border)] transition-[padding,background] duration-[350ms] ease-in-out ${
        scrolled ? "px-16 py-3" : "px-16 py-[1.4rem]"
      }`}
    >
      {/* Logo */}
      <div className="font-clash text-[1.25rem] font-extrabold text-[var(--text)] tracking-[-0.02em]">
        Divya<span className="text-[var(--muted)] font-normal">.dev</span>
      </div>

      {/* Desktop links */}
      <div className="hidden md:flex gap-10">
        {LINKS.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            className="font-clash font-medium text-[0.82rem] tracking-[0.04em] no-underline text-[var(--muted)] transition-colors duration-[250ms] hover:text-[var(--text)]"
          >
            {l}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {/* Theme toggle */}
        <button
          onClick={toggle}
          className="theme-toggle"
          aria-label="Toggle theme"
          title={isDark ? "Switch to light" : "Switch to dark"}
        >
          <div className={`theme-toggle-thumb ${isDark ? "dark-mode" : ""}`}>
            {isDark ? "☀" : "●"}
          </div>
        </button>

        {/* Hire Me */}
        <a
          href="#contact"
          className="px-[22px] py-[9px] rounded-[6px] bg-[var(--text)] text-[var(--bg)] font-clash text-[0.82rem] font-semibold tracking-[0.04em] no-underline inline-flex items-center gap-[6px] transition-[opacity,transform] duration-200 hover:opacity-85 hover:-translate-y-px"
        >
          Hire Me
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden bg-transparent border border-theme-border-md rounded-[6px] px-[10px] py-[7px] cursor-pointer text-theme-text font-clash text-base"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? "✕" : "≡"}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-[var(--card)] border-b border-[var(--border)] px-8 py-6 flex flex-col gap-5">
          {LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={() => setMobileOpen(false)}
              className="font-clash font-semibold text-base text-theme-text no-underline"
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}