"use client";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const NAV_LINKS = ["Work", "Skills", "Experience", "Contact"];

const MARQUEE_TOOLS = [
  "Figma",
  "Figma Make",
  "Cursor",
  "Lovable",
  "Bolt",
  "Claude",
];

const SKILLS = [
  {
    branch: "Design",
    items: [
      {
        title: "Product Design",
        desc: "End-to-end product design from research to high-fidelity prototypes. I translate complex requirements into clean, intuitive interfaces — with a focus on usability, consistency, and design systems that scale.",
        tools: ["Figma", "Prototyping", "User Research"],
      },
      {
        title: "AI-Driven Workflows",
        desc: "Bridging design and development using Figma Make, Cursor, Claude, and Lovable. I leverage AI to accelerate the design-to-code pipeline, reducing handoff friction and shipping faster.",
        tools: ["Claude", "Cursor", "Figma Make"],
      },
    ],
  },
  {
    branch: "Engineering",
    items: [
      {
        title: "Systems Thinking",
        desc: "Building robust design systems, component libraries, and scalable UI architecture. I create reusable foundations that keep products consistent across teams and platforms.",
        tools: ["Design Systems", "Tokens", "Components"],
      },
      {
        title: "Frontend Fluency",
        desc: "Hands-on with React, TypeScript, and Tailwind CSS. I prototype in code, collaborate directly with engineers, and bridge the gap between design intent and production output.",
        tools: ["React", "TypeScript", "Tailwind CSS"],
      },
    ],
  },
];

const EXPERIENCE = [
  {
    year: "2024 — Present",
    company: "Snap Technologies",
    role: "Product Designer · Part-time",
    desc: "Leading end-to-end UX/UI design for client-facing websites and AI-powered internal products. Built Voice Draft — a Chrome extension with local Whisper transcription and Ollama LLM integration.",
    tags: ["Product Design", "AI Tools", "Chrome Extension"],
  },
  {
    year: "May 2023 — Dec 2025",
    company: "Grootan Technologies",
    role: "UX/UI Designer · Full-time",
    desc: "Contributed to 4+ enterprise product verticals — Verification, SSO/Auth, Conversational AI, Computer Vision. Improved design-to-dev delivery by 30–40%. Top Performer Q2 2024 & Q2 2025.",
    tags: ["Enterprise", "Design Systems", "Verification"],
  },
];

const EDUCATION = [
  {
    year: "2019 — May 2023",
    institution: "PSNA College of Engineering & Technology",
    degree: "Computer Software Engineering",
    desc: "Studied Computer Software Engineering with focus on software development, algorithms, and system design. Gained hands-on experience in UI/UX design and frontend development.",
    tags: ["Software Engineering", "UI/UX", "Frontend"],
  },
  {
    year: "Feb 2023 — Jul 2023",
    institution: "DesignBoat UI/UX School",
    degree: "UX/UI Designer · UX/UI Design",
    desc: "Completed intensive UX/UI design program covering user research, wireframing, prototyping, visual design, and design thinking. Applied industry-standard tools and methodologies to real-world projects.",
    tags: ["UX Research", "Prototyping", "Design Thinking"],
  },
];

const CERTIFICATIONS = [
  {
    year: "May 2022",
    name: "Google UX Design",
    issuer: "Coursera",
    desc: "Completed the professional UX design certificate covering foundations of UX, UX research, wireframing, prototyping, and high-fidelity designs in Figma.",
    tags: ["UX Design", "Figma", "Research"],
  },
  {
    year: "Jul 2025",
    name: "Design Thinking in the Age of AI",
    issuer: "LinkedIn",
    desc: "Explored the intersection of design thinking methodologies and artificial intelligence, covering AI-augmented ideation, rapid prototyping with generative tools, and ethical AI design practices.",
    tags: ["AI", "Design Thinking", "Ethics"],
  },
  {
    year: "Jun 2025",
    name: "The AI-Driven Product Designer",
    issuer: "LinkedIn",
    desc: "Learned to integrate AI tools into the product design workflow — from AI-assisted user research and automated design generation to intelligent prototyping and data-driven design decisions.",
    tags: ["AI Tools", "Product Design", "Automation"],
  },
];

const WRITING = [
  {
    year: "2025",
    title: "FPM: A Culture of Engineering + Technology",
    outlet: "Snap Technologies · Internal Talk",
    cta: "View Deck",
  },
  {
    year: "2024",
    title: "Designing for LLM Systems",
    outlet: "Grootan · Product UX Guild",
    cta: "Read Case Study",
  },
  {
    year: "2023",
    title: "Design Thinking at Velocity",
    outlet: "DesignBoat · Alumni Session",
    cta: "Read Notes",
  },
];

/* ------------------------------------------------------------------ */
/*  Tiny helpers                                                       */
/* ------------------------------------------------------------------ */

function CornerBrackets({
  color = "border-red-600",
}: {
  color?: string;
}) {
  const base = "absolute w-3 h-3";
  return (
    <>
      <span className={`${base} top-0 left-0 border-t-2 border-l-2 ${color}`} />
      <span className={`${base} top-0 right-0 border-t-2 border-r-2 ${color}`} />
      <span className={`${base} bottom-0 left-0 border-b-2 border-l-2 ${color}`} />
      <span className={`${base} bottom-0 right-0 border-b-2 border-r-2 ${color}`} />
    </>
  );
}

function Tag({ label }: { label: string }) {
  return (
    <span className="px-3 py-1 text-[11px] font-space-mono text-[#666] border border-[#333] rounded-sm transition-colors duration-150 group-hover:bg-red-500 group-hover:border-red-500 group-hover:text-white hover:bg-red-500 hover:border-red-500 hover:text-white">
      {label}
    </span>
  );
}

function SectionDivider() {
  return <div className="h-px w-full bg-[#1E1E22]" />;
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

import { useState } from "react";
import { RoleMatrixTitle } from "@/components/ui/role-matrix-title";
import { PixelCat } from "@/components/ui/pixel-cat";

interface ActiveSkill {
  branch: string;
  title: string;
  desc: string;
  tools: string[];
}

export default function VHomepage() {
  const [activeSkill, setActiveSkill] = useState<ActiveSkill | null>(null);

  return (
    <main className="min-h-screen bg-[#0C0C0C] text-white font-montserrat">
      {/* ── Navigation ── */}
      <nav className="sticky top-0 z-50 flex justify-center py-4 px-4">
        <div className="flex w-full max-w-[1100px] items-center gap-4 px-5 md:px-8 h-12 rounded-full bg-[#09090A]/90 backdrop-blur-xl border border-white/[0.06] shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
          <span className="text-xs md:text-[15px] font-bold tracking-wide">
            vidhyasri.
          </span>

          <div className="hidden md:flex items-center gap-1.5 text-[11px] text-[#999] font-medium">
            {NAV_LINKS.map((l, i) => (
              <span key={l}>
                {i > 0 && <span className="text-[#333] mx-1.5">·</span>}
                <a href={`#${l.toLowerCase()}`} className="hover:text-white transition-colors">
                  {l}
                </a>
              </span>
            ))}
          </div>

          <div className="flex-1" />

          <div className="flex bg-[#111114] border border-[#2A2A2E] rounded-sm overflow-hidden text-[10px] md:text-xs font-medium">
            <span className="px-4 md:px-5 py-2 text-red-500 bg-red-500/20">
              Resume
            </span>
            <span className="px-4 md:px-5 py-2 text-[#666]">Interactive</span>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section
        id="work"
        className="relative px-5 md:px-12 xl:px-[120px] pt-10 md:pt-16 pb-0 overflow-hidden"
      >
        {/* Geometric decorations */}
        <Cross className="hidden lg:block absolute right-60 top-48 text-[#3A3A3C]" />
        <Cross className="hidden lg:block absolute left-[680px] top-20 text-red-500/25" />
        <Diamond className="hidden lg:block absolute right-[530px] top-56 text-red-500/25" />
        <Dot className="hidden lg:block absolute left-[660px] top-40 bg-[#3A3A3C]" />
        <Dot className="hidden lg:block absolute right-96 bottom-96 bg-red-500/30" />

        {/* Eyebrow */}
        <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-6">
          <span className="text-[#666] text-2xl md:text-[32px] font-medium tracking-wide">
            Vidhyasri
          </span>
          <span className="text-[#3A3A3C] text-sm">·</span>
          <RoleMatrixTitle />
        </div>

        {/* Headline */}
        <h1 className="text-[30px] md:text-[40px] lg:text-[48px] font-bold leading-[1.1] tracking-tight max-w-[800px] mb-6 md:mb-8">
          I design products that close the gap between how things work and how
          they feel.
        </h1>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-3 md:gap-4 pt-6 md:pt-8 pb-6 md:pb-8">
          <button className="relative px-7 md:px-9 py-3.5 md:py-4 bg-[#0C0C0C] border border-[#333] text-[11px] md:text-[13px] font-semibold tracking-[0.25em] hover:border-red-500/40 hover:bg-[#111116] hover:shadow-[0_0_24px_rgba(248,113,113,0.35)] transition-all group">
            <CornerBrackets />
            View My Work
            <span className="ml-2 inline-block group-hover:translate-x-1 transition-transform">
              →
            </span>
          </button>
          <button className="relative px-7 md:px-9 py-3.5 md:py-4 bg-[#0C0C0C] border border-[#333] text-[11px] md:text-[13px] font-semibold tracking-[0.25em] text-[#888] hover:text-white hover:border-[#555] hover:bg-[#111116] hover:shadow-[0_0_24px_rgba(148,163,184,0.25)] transition-all">
            <CornerBrackets color="border-[#3A3A3C]" />
            Download Resume
          </button>
        </div>

        {/* Pixel cat above marquee */}
        <div className="mt-2 md:mt-4">
          <PixelCat />
        </div>

        {/* Marquee strip */}
        <div className="-mx-5 md:-mx-12 xl:-mx-[120px] mt-2 md:mt-4">
          <div className="relative border-y border-[#1A1A1A] bg-[#0A0A0C] h-14 md:h-16 flex items-center overflow-hidden">
            <div className="flex-shrink-0 z-10 flex items-center gap-3 md:gap-5 px-5 md:px-8 h-full bg-[#0A0A0C] border-r border-[#1A1A1A]">
              <span className="text-[9px] md:text-[10px] font-semibold tracking-[0.4em] text-[#666]">
                TOOLS I VIBE WITH
              </span>
              <span className="w-px h-7 bg-[#2A2A2E]" />
            </div>

            <div className="flex-1 overflow-hidden relative">
              <div className="animate-marquee flex items-center gap-10 whitespace-nowrap w-[400%]">
                {Array.from({ length: 20 }).map((_, loopIndex) =>
                  MARQUEE_TOOLS.map((t) => (
                    <span
                      key={`${t}-${loopIndex}`}
                      className="flex items-center gap-10"
                    >
                      <span className="font-space-mono text-sm text-[#666] tracking-widest">
                        {t}
                      </span>
                      <span className="text-[8px] text-red-500/25">✦</span>
                    </span>
                  ))
                )}
              </div>
              <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-[#0A0A0C] to-transparent z-10" />
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ── Skills ── */}
      <section
        id="skills"
        className="px-5 md:px-12 xl:px-[120px] py-14 md:py-20"
      >
        <p className="text-[10px] font-semibold tracking-[0.4em] text-[#666] mb-4 md:mb-6">
          WHAT I BRING
        </p>
        <p className="text-[20px] md:text-[24px] lg:text-[28px] font-semibold leading-[1.3] tracking-tight max-w-[800px] mb-10 md:mb-16">
          Design meets engineering. I craft visually refined, technically sound
          interfaces, scalable design systems, and production-ready code with
          modern AI tools.
        </p>

        {/* Skills tree */}
        <div className="relative pl-8 md:pl-[88px]">
          {/* Vertical trunk */}
          <div className="absolute left-2 top-4 bottom-6 w-px bg-[#2A2A2E]" />

          {/* Root node */}
          <div className="absolute left-0 top-0 flex items-center gap-2.5">
            <svg className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M6 3v12M18 9a3 3 0 100-6 3 3 0 000 6zM6 21a3 3 0 100-6 3 3 0 000 6zM18 9a9 9 0 01-9 9" />
            </svg>
            <span className="font-space-mono text-sm font-bold text-white">
              Core Skills
            </span>
          </div>

          <div className="space-y-10 md:space-y-16 pt-10 md:pt-12">
            {SKILLS.map((branch) => (
              <div key={branch.branch}>
                {/* Branch label */}
                <div className="flex items-center gap-2 mb-4 md:mb-6 -ml-8">
                  <div className="w-10 h-px bg-[#2A2A2E]" />
                  <span className="text-red-500">
                    {branch.branch === "Design" ? (
                      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                    ) : (
                      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M4 17l6-6-6-6M12 19h8" /></svg>
                    )}
                  </span>
                  <span className="font-space-mono text-xs font-bold text-white">
                    {branch.branch}
                  </span>
                </div>

                {/* Skill cards */}
                <div className="space-y-4 md:space-y-6">
                  {branch.items.map((skill) => (
                    <button
                      key={skill.title}
                      type="button"
                      onClick={() =>
                        setActiveSkill({
                          branch: branch.branch,
                          title: skill.title,
                          desc: skill.desc,
                          tools: skill.tools,
                        })
                      }
                      className="relative text-left w-full p-6 md:p-7 bg-[#0C0C0C] border border-[#333] group hover:border-red-500/25 transition-transform transition-colors hover:-translate-y-0.5 duration-200 cursor-pointer"
                    >
                      <CornerBrackets />
                      <h3 className="text-lg font-semibold tracking-tight mb-4">
                        {skill.title}
                      </h3>
                      <p className="font-space-mono text-[11px] md:text-xs text-[#666] leading-relaxed mb-4 max-w-[464px]">
                        {skill.desc}
                      </p>
                      <div className="flex gap-2 flex-wrap">
                        {skill.tools.map((t) => (
                          <Tag key={t} label={t} />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ── Experience ── */}
      <section
        id="experience"
        className="px-5 md:px-12 xl:px-[120px] py-14 md:py-20"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 md:mb-12">
          <p className="text-[10px] font-semibold tracking-[0.4em] text-white">
            EXPERIENCE
          </p>
          <div className="flex items-center gap-2 text-[#4A4A4C] text-[10px] md:text-[11px]">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" /></svg>
            <span className="font-space-mono">
              Hover to explore projects
            </span>
          </div>
        </div>

        <div className="divide-y divide-[#333]">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.company}
              className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 md:gap-0 py-8 group"
            >
              <div className="space-y-2">
                <p className="font-space-mono text-[11px] text-[#4A4A4C]">
                  {exp.year}
                </p>
                <h3 className="text-lg font-bold">{exp.company}</h3>
                <p className="font-space-mono text-xs text-[#666]">
                  {exp.role}
                </p>
              </div>
              <div className="space-y-4">
                <p className="font-space-mono text-xs text-[#666] leading-relaxed">
                  {exp.desc}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {exp.tags.map((t) => (
                    <Tag key={t} label={t} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* ── Education ── */}
      <section className="px-5 md:px-12 xl:px-[120px] py-14 md:py-20">
        <p className="text-[10px] font-semibold tracking-[0.4em] text-white mb-8 md:mb-12">
          EDUCATION
        </p>
        <div className="divide-y divide-[#333]">
          {EDUCATION.map((edu) => (
            <div
              key={edu.institution}
              className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 md:gap-0 py-8"
            >
              <div className="space-y-2">
                <p className="font-space-mono text-[11px] text-[#4A4A4C]">
                  {edu.year}
                </p>
                <h3 className="text-lg font-bold">{edu.institution}</h3>
                <p className="font-space-mono text-xs text-[#666]">{edu.degree}</p>
              </div>
              <div className="space-y-4">
                <p className="font-space-mono text-xs text-[#666] leading-relaxed">
                  {edu.desc}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {edu.tags.map((t) => (
                    <Tag key={t} label={t} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* ── Certifications ── */}
      <section className="px-5 md:px-12 xl:px-[120px] py-14 md:py-20">
        <p className="text-[10px] font-semibold tracking-[0.4em] text-white mb-8 md:mb-12">
          CERTIFICATIONS
        </p>
        <div className="divide-y divide-[#333]">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.name}
              className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 md:gap-0 py-8"
            >
              <div className="space-y-2">
                <p className="font-space-mono text-[11px] text-[#4A4A4C]">
                  {cert.year}
                </p>
                <h3 className="text-lg font-bold">{cert.name}</h3>
                <p className="font-space-mono text-xs text-[#666]">{cert.issuer}</p>
              </div>
              <div className="space-y-4">
                <p className="font-space-mono text-xs text-[#666] leading-relaxed">
                  {cert.desc}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {cert.tags.map((t) => (
                    <Tag key={t} label={t} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* ── Writing / Talks ── */}
      <section
        id="writing"
        className="px-5 md:px-12 xl:px-[120px] py-14 md:py-20"
      >
        <p className="text-[10px] font-semibold tracking-[0.4em] text-white mb-8 md:mb-12">
          WRITING & TALKS
        </p>
        <div className="space-y-4 md:space-y-5">
          {WRITING.map((item) => (
            <article
              key={item.title}
              className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#26262A] pb-4 md:pb-5"
            >
              <div className="space-y-1">
                <p className="font-space-mono text-[11px] text-[#4A4A4C]">
                  {item.year}
                </p>
                <h3 className="text-sm md:text-base font-semibold">
                  {item.title}
                </h3>
                <p className="font-space-mono text-[11px] text-[#666]">
                  {item.outlet}
                </p>
              </div>
              <button className="self-start md:self-auto text-[11px] font-space-mono tracking-[0.2em] uppercase text-red-500 hover:text-red-400 transition-colors">
                {item.cta}
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer
        id="contact"
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 px-5 md:px-12 xl:px-[120px] py-10 border-t border-[#1E1E22]"
      >
        <div className="space-y-2">
          <p className="text-xl font-bold">vidhyasri.</p>
          <p className="font-space-mono text-[11px] text-[#666]">
            Product Designer · Chennai × Bangalore
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 md:gap-6 font-space-mono text-[11px]">
          <a
            href="#"
            className="text-[#666] hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-red-500 hover:text-red-400 transition-colors"
          >
            Interactive Portfolio
          </a>
          <a
            href="mailto:vidhya@example.com"
            className="text-[#666] hover:text-white transition-colors"
          >
            vidhya@example.com
          </a>
        </div>
      </footer>

      {/* ── Skill Detail Modal ── */}
      {activeSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl mx-4 md:mx-0 bg-[#050506] border border-[#333] px-6 py-6 md:px-10 md:py-8 shadow-[0_40px_120px_rgba(0,0,0,0.85)]">
            {/* Close button */}
            <button
              type="button"
              onClick={() => setActiveSkill(null)}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#333] text-[#666] hover:text-white hover:border-red-500/60 hover:bg-red-500/10 transition-colors"
              aria-label="Close"
            >
              ×
            </button>

            {/* Header */}
            <p className="text-[11px] font-space-mono tracking-[0.35em] text-red-500 mb-4">
              {activeSkill.branch.toUpperCase()}
            </p>
            <h2 className="text-xl md:text-2xl font-semibold mb-3">
              {activeSkill.title}
            </h2>
            <p className="font-space-mono text-[13px] text-[#9b9b9f] leading-relaxed max-w-2xl mb-8">
              {activeSkill.desc}
            </p>

            {/* How I work (simple three-column layout using existing copy) */}
            <div className="grid gap-6 md:grid-cols-3 mb-8">
              {[1, 2, 3].map((idx) => (
                <div key={idx} className="space-y-2">
                  <p className="font-space-mono text-[11px] text-red-500">
                    {String(idx).padStart(2, "0")}
                  </p>
                  <p className="text-sm font-semibold">
                    {idx === 1
                      ? "Research & Discovery"
                      : idx === 2
                      ? "Behavioral Mapping"
                      : "Pixel-perfect Execution"}
                  </p>
                  <p className="font-space-mono text-[11px] text-[#666] leading-relaxed">
                    {idx === 1 &&
                      "Deep-dive into user needs, constraints, and the product’s value story."}
                    {idx === 2 &&
                      "Map out journeys, information architecture, and key interaction flows."}
                    {idx === 3 &&
                      "Translate decisions into polished interfaces and micro-interactions."}
                  </p>
                </div>
              ))}
            </div>

            {/* Tools / projects row */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#1E1E22] pt-4 mt-2">
              {activeSkill.tools.map((t) => (
                <Tag key={t} label={t} />
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

/* ------------------------------------------------------------------ */
/*  Geometric decoration components                                    */
/* ------------------------------------------------------------------ */

function Cross({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-4 h-4 ${className}`}>
      <div className="absolute left-1/2 top-0 w-0.5 h-full bg-current -translate-x-1/2" />
      <div className="absolute top-1/2 left-0 h-0.5 w-full bg-current -translate-y-1/2" />
    </div>
  );
}

function Diamond({ className = "" }: { className?: string }) {
  return (
    <div className={`w-2 h-2 rotate-45 bg-current ${className}`} />
  );
}

function Dot({ className = "" }: { className?: string }) {
  return <div className={`w-1 h-1 rounded-full ${className}`} />;
}
