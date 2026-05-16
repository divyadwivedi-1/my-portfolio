"use client";

const CONTACT_LINKS = [
  { icon: "✉",  label: "dwivedidivya655@gmail.com", href: "mailto:dwivedidivya655@gmail.com", external: false, download: false },
  { icon: "📞", label: "+91 6388487605",             href: "tel:+916388487605",                external: false, download: false },
  { icon: "in", label: "LinkedIn",                   href: "https://www.linkedin.com/in/divya-dwivedi655/", external: true, download: false },
  { icon: "gh", label: "GitHub",                     href: "https://github.com/divyadwivedi-1", external: true, download: false },
  { icon: "↓",  label: "Download CV",                href: "/Divya_1+Y_FullStack_Developer.pdf", external: false, download: true },
];

export function Contact() {
  return (
    <section id="contact" className="bg-[var(--bg)] py-14">
      <div className="max-w-[880px] mx-auto text-center">
        <div className="section-tag reveal justify-center">Get In Touch</div>

        <h2 className="reveal font-clash text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] mb-4">
          Let&apos;s build something{" "}
          <span className="italic font-light text-[var(--muted)]">great</span>{" "}
          together
        </h2>

        <p className="reveal text-[var(--muted)] text-base leading-[1.75] mb-12 font-cabinet">
          I&apos;m open to new opportunities. Whether you have a role in mind or just
          want to say hello — my inbox is always open.
        </p>

        <div className="reveal flex justify-center gap-[0.85rem] flex-wrap">
          {CONTACT_LINKS.map((l) => {
            const extraProps: React.AnchorHTMLAttributes<HTMLAnchorElement> = {};
            if (l.external) {
              extraProps.target = "_blank";
              extraProps.rel = "noopener noreferrer";
            }
            if (l.download) {
              extraProps.download = "";
            }

            return (
              <a
                key={l.label}
                href={l.href}
                {...extraProps}
                className="px-6 py-3 rounded-[6px] border border-[var(--border)] no-underline text-[var(--text)] text-[0.85rem] font-clash font-semibold flex items-center gap-2 transition-all duration-[250ms] bg-[var(--card)] hover:bg-[var(--text)] hover:text-[var(--bg)] hover:border-[var(--text)] hover:-translate-y-0.5"
              >
                <span className="font-mono text-[0.9rem] w-4 text-center">{l.icon}</span>
                {l.label}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] px-16 py-7 flex justify-between items-center text-[0.78rem] text-[var(--muted)] font-cabinet flex-wrap gap-3">
      <div className="font-clash font-extrabold text-base text-[var(--text)] tracking-[-0.02em]">
        Divya Dwivedi
      </div>
      <div>Designed &amp; Built with ❤ · 2025</div>
      <div className="tracking-[0.06em] uppercase text-[0.72rem]">Full Stack Developer</div>
    </footer>
  );
}