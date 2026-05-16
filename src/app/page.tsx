"use client";
import { useEffect } from "react";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import { Marquee, StatsBar } from "@/components/MarqueeStats";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import { Contact, Footer } from "@/components/ContactFooter";

export default function Home() {
  useEffect(() => {
    // IntersectionObserver — adds "visible" class when element enters viewport
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            // stop watching once visible — no need to re-trigger
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    // Observe all current + future .reveal elements
    const attachAll = () => {
      document.querySelectorAll(".reveal:not(.visible)").forEach((el) => {
        io.observe(el);
      });
    };

    // MutationObserver watches for new .reveal elements added to DOM
    const mo = new MutationObserver(() => attachAll());
    mo.observe(document.body, { childList: true, subtree: true });

    // Small delay so all child components have rendered
    const t = setTimeout(attachAll, 60);

    return () => {
      io.disconnect();
      mo.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <StatsBar />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
