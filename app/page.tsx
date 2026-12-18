"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import data from "@/data/projects.json";
import SkillBadge from "@/components/SkillBadge";
import ProjectCard from "@/components/ProjectCard";
import StatCard from "@/components/StatCard";
import { FadeIn } from "@/components/AnimationPrimitives";
import Footer from "@/components/Footer";

const { developer, projects } = data;
const experience = (data as any).experience as {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}[];
const achievements = (data as any).achievements as string[];
const publication = (data as any).publication as {
  title: string;
  publisher: string;
  year: string;
};
const education = (data as any).education as {
  degree: string;
  institution: string;
  location: string;
  period: string;
  coursework: string[];
}[];

const featuredProjects = projects.filter((p) => p.featured);

const focusAreas = [
  {
    id: "01",
    label: "FULL-STACK ENGINEERING",
    desc: "Java, React, Next.js, TypeScript, Node.js — production web applications end to end.",
  },
  {
    id: "02",
    label: "BACKEND & API SYSTEMS",
    desc: "REST API design, JWT/RBAC auth, middleware pipelines, microservices, and clean architecture.",
  },
  {
    id: "03",
    label: "DATA & PERFORMANCE",
    desc: "PostgreSQL, MongoDB, Redis, Qdrant — schema design, query optimization, and scalable data workflows.",
  },
];

function SectionDivider() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "1px",
          background: "var(--color-border)",
          position: "relative",
        }}
      >
        {[0, 25, 50, 75, 100].map((pct) => (
          <div
            key={pct}
            style={{
              position: "absolute",
              left: `${pct}%`,
              top: "-4px",
              width: "1px",
              height: "9px",
              background: "var(--color-border)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function SectionLabel({
  spec,
  title,
}: {
  spec: string;
  title: string;
}) {
  return (
    <div
      style={{
        borderLeft: "1px solid var(--color-border)",
        paddingLeft: "24px",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: -4,
          width: 7,
          height: 1,
          background: "var(--color-border)",
        }}
      />
      <p
        style={{
          fontSize: "10px",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--color-text-primary)",
          marginBottom: "16px",
        }}
      >
        {spec}
      </p>
      <h2
        style={{
          fontSize: "clamp(24px, 3vw, 32px)",
          fontWeight: 400,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          color: "var(--color-text-primary)",
          textTransform: "uppercase",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      {/* ─── HERO ─── */}
      <section
        ref={heroRef}
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "160px 24px 80px",
          maxWidth: "1400px",
          margin: "0 auto",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <motion.div
          style={{
            y: heroY,
            opacity: heroOpacity,
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "40px",
          }}
          className="hero-grid"
        >
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <FadeIn delay={0}>
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  marginBottom: "40px",
                }}
              >
                <span style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase" }}>
                  [ SYS.STAT ]
                </span>
                {developer.availableForWork ? (
                  <span
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span style={{ width: 6, height: 6, background: "var(--color-text-primary)" }} />{" "}
                    READY FOR DEPLOYMENT
                  </span>
                ) : (
                  <span
                    style={{
                      fontSize: "10px",
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span style={{ width: 6, height: 6, border: "1px solid var(--color-text-primary)" }} />{" "}
                    UNAVAILABLE
                  </span>
                )}
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div style={{ position: "relative" }}>
                <div
                  style={{
                    position: "absolute",
                    top: "-20px",
                    left: 0,
                    width: "1px",
                    height: "150%",
                    background: "var(--color-border)",
                  }}
                />
                <h1
                  style={{
                    fontSize: "clamp(60px, 10vw, 120px)",
                    fontWeight: 400,
                    letterSpacing: "-0.05em",
                    lineHeight: 0.9,
                    color: "var(--color-text-primary)",
                    margin: "0 0 0 -5px",
                    textTransform: "uppercase",
                  }}
                >
                  {developer.name.split(" ")[0]}
                  <br />
                  {developer.name.split(" ")[1]}
                </h1>
              </div>
            </FadeIn>
          </div>

          <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", paddingBottom: "10px" }}>
            <FadeIn delay={0.2}>
              <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "24px" }}>
                <span
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "16px",
                  }}
                >
                  // ROLE: {developer.title.toUpperCase()}
                </span>
                <p
                  style={{
                    fontSize: "clamp(14px, 1.5vw, 16px)",
                    color: "var(--color-text-primary)",
                    lineHeight: 1.6,
                    maxWidth: "480px",
                    fontWeight: 400,
                  }}
                >
                  {developer.tagline}
                </p>

                <a href={developer.cvUrl} download style={{ textDecoration: "none", display: "inline-block", marginTop: "32px" }}>
                  <motion.div
                    whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 400, damping: 20 } }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      padding: "12px 24px",
                      border: "1px solid var(--color-border)",
                      background: "var(--color-text-primary)",
                      color: "var(--color-bg)",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "crosshair",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "12px",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                    }}
                  >
                    <Download size={14} />
                    Download CV
                  </motion.div>
                </a>

                <div
                  style={{
                    marginTop: "32px",
                    fontSize: "10px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    display: "flex",
                    gap: "24px",
                    flexWrap: "wrap",
                  }}
                >
                  <span>LOC: {developer.location}</span>
                  <span>COORD: 12.9716° N, 77.5946° E</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </motion.div>

        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "24px",
            right: "24px",
            height: "1px",
            background: "var(--color-border)",
          }}
        >
          <div style={{ position: "absolute", left: "0", top: "-4px", width: "1px", height: "9px", background: "var(--color-text-primary)" }} />
          <div style={{ position: "absolute", right: "0", top: "-4px", width: "1px", height: "9px", background: "var(--color-text-primary)" }} />
          <div style={{ position: "absolute", left: "50%", top: "-4px", width: "1px", height: "9px", background: "var(--color-text-primary)" }} />
        </div>

        <style>{`
          @media (max-width: 900px) {
            .hero-grid { grid-template-columns: 1fr !important; gap: 60px !important; }
            .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          }
        `}</style>
      </section>

      <SectionDivider />

      {/* ─── ABOUT ─── */}
      <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "120px 24px" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "80px", alignItems: "start" }}
          className="about-grid"
        >
          <FadeIn delay={0}>
            <SectionLabel spec="[ SPEC.01 // ABOUT ]" title="Building reliable, production-ready systems." />
          </FadeIn>

          <FadeIn delay={0.1}>
            <div>
              <p
                style={{
                  fontSize: "14px",
                  color: "var(--color-text-primary)",
                  lineHeight: 1.8,
                  marginBottom: "48px",
                  maxWidth: "680px",
                }}
              >
                {developer.bio}
              </p>

              <div style={{ display: "grid", gap: "0", borderTop: "1px solid var(--color-border)" }}>
                {focusAreas.map(({ id, label, desc }, i) => (
                  <motion.div
                    key={id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 100, damping: 20, delay: i * 0.1 }}
                    whileHover={{ x: 10, transition: { type: "spring", stiffness: 400, damping: 25 } }}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "24px",
                      padding: "24px 0",
                      borderBottom: "1px solid var(--color-border)",
                      cursor: "crosshair",
                    }}
                  >
                    <div style={{ fontSize: "10px", letterSpacing: "0.1em" }}>{id}</div>
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: "12px",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "var(--color-text-primary)",
                          marginBottom: "8px",
                        }}
                      >
                        {label}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--color-text-primary)", lineHeight: 1.7 }}>
                        {desc}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <SectionDivider />

      {/* ─── EXPERIENCE ─── */}
      <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "120px 24px" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "80px", alignItems: "start" }}
          className="about-grid"
        >
          <FadeIn delay={0}>
            <SectionLabel spec="[ SPEC.02 // EXPERIENCE ]" title="Professional record." />
          </FadeIn>

          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {experience.map((exp, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "24px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      marginBottom: "8px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.05em",
                          color: "var(--color-text-primary)",
                          marginBottom: "6px",
                        }}
                      >
                        {exp.role}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--color-text-primary)", letterSpacing: "0.05em" }}>
                        {exp.company} — {exp.location}
                      </div>
                    </div>
                    <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-text-primary)" }}>
                      {exp.period}
                    </div>
                  </div>
                  <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    {exp.highlights.map((h, i) => (
                      <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                        <span style={{ fontSize: "10px", letterSpacing: "0.1em", minWidth: "20px", paddingTop: "3px" }}>
                          {(i + 1).toString().padStart(2, "0")}
                        </span>
                        <p style={{ fontSize: "13px", lineHeight: 1.75, color: "var(--color-text-primary)", margin: 0 }}>
                          {h}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ─── STATS & SKILLS ─── */}
      <section
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "120px 24px",
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "80px",
          alignItems: "start",
        }}
        className="about-grid"
      >
        <FadeIn>
          <SectionLabel spec="[ SPEC.03 // METRICS ]" title="Skills & metrics." />
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: "64px" }}>
          <FadeIn delay={0.1}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
              <StatCard value="1+" label="YRS EXP." delay={0} />
              <StatCard value="4" label="PROJECTS" delay={0.1} />
              <StatCard value="5+" label="CLIENTS SERVED" delay={0.2} />
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "24px" }}>
              <span
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: "24px",
                }}
              >
                // TECHNICAL SKILLS
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {developer.skills.map((skill, i) => (
                  <SkillBadge key={skill} skill={skill} index={i} />
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <SectionDivider />

      {/* ─── PROJECTS ─── */}
      <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "120px 24px" }}>
        <FadeIn>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "64px",
              borderBottom: "1px solid var(--color-border)",
              paddingBottom: "24px",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <SectionLabel spec="[ SPEC.04 // PROJECTS ]" title="Selected works." />

            <Link href="/projects" style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ x: 5, transition: { type: "spring", stiffness: 300, damping: 10 } }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                INDEX <ArrowRight size={14} />
              </motion.div>
            </Link>
          </div>
        </FadeIn>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
            gap: "24px",
          }}
        >
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* ─── ACHIEVEMENTS / PUBLICATION / EDUCATION ─── */}
      <section style={{ maxWidth: "1400px", margin: "0 auto", padding: "120px 24px" }}>
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "80px", alignItems: "start" }}
          className="about-grid"
        >
          <FadeIn delay={0}>
            <SectionLabel spec="[ SPEC.05 // RECORD ]" title="Achievements, publication & education." />
          </FadeIn>

          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            <FadeIn delay={0.05}>
              <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "24px" }}>
                <span
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "24px",
                  }}
                >
                  // ACHIEVEMENTS
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {achievements.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                      <span style={{ fontSize: "10px", letterSpacing: "0.1em", minWidth: "20px", paddingTop: "3px" }}>
                        {(i + 1).toString().padStart(2, "0")}
                      </span>
                      <p style={{ fontSize: "13px", lineHeight: 1.75, color: "var(--color-text-primary)", margin: 0 }}>
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "24px" }}>
                <span
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "24px",
                  }}
                >
                  // PUBLICATION
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--color-text-primary)", lineHeight: 1.5 }}>
                    {publication.title}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--color-text-primary)", letterSpacing: "0.05em" }}>
                    {publication.publisher} — {publication.year}
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "24px" }}>
                <span
                  style={{
                    fontSize: "10px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    display: "block",
                    marginBottom: "24px",
                  }}
                >
                  // EDUCATION
                </span>
                {education.map((edu, idx) => (
                  <div key={idx}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "16px",
                        alignItems: "flex-start",
                        flexWrap: "wrap",
                        marginBottom: "8px",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                            color: "var(--color-text-primary)",
                            marginBottom: "6px",
                          }}
                        >
                          {edu.degree}
                        </div>
                        <div style={{ fontSize: "12px", color: "var(--color-text-primary)", letterSpacing: "0.05em" }}>
                          {edu.institution} — {edu.location}
                        </div>
                      </div>
                      <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-text-primary)" }}>
                        {edu.period}
                      </div>
                    </div>
                    <div style={{ marginTop: "16px" }}>
                      <span style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: "10px" }}>
                        Relevant Coursework
                      </span>
                      <p style={{ fontSize: "12px", lineHeight: 1.8, color: "var(--color-text-primary)", margin: 0 }}>
                        {edu.coursework.join(" · ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section style={{ maxWidth: "1400px", margin: "0 auto 80px", padding: "0 24px" }}>
        <FadeIn>
          <motion.div
            whileHover={{ scale: 0.995, transition: { type: "spring", stiffness: 400, damping: 25 } }}
            style={{
              border: "1px solid var(--color-border)",
              padding: "48px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "48px",
              position: "relative",
              background: "transparent",
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: "200px",
                height: "40px",
                borderTop: "1px solid var(--color-border)",
                borderLeft: "1px solid var(--color-border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
              }}
            >
              FORM: INQUIRY
            </div>
            <div style={{ position: "absolute", top: -5, left: -5, width: 10, height: 10, borderTop: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />
            <div style={{ position: "absolute", top: -5, right: -5, width: 10, height: 10, borderTop: "1px solid var(--color-border)", borderRight: "1px solid var(--color-border)" }} />
            <div style={{ position: "absolute", bottom: -5, left: -5, width: 10, height: 10, borderBottom: "1px solid var(--color-border)", borderLeft: "1px solid var(--color-border)" }} />

            <div>
              <p
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--color-text-primary)",
                  marginBottom: "16px",
                }}
              >
                [ SPEC.06 // TRANSMISSION ]
              </p>
              <h2
                style={{
                  fontSize: "clamp(24px, 3vw, 32px)",
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  color: "var(--color-text-primary)",
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                  marginBottom: "16px",
                }}
              >
                Let&apos;s build something reliable.
              </h2>
              <p style={{ fontSize: "13px", color: "var(--color-text-primary)", maxWidth: "420px", lineHeight: 1.7 }}>
                Open to full-stack engineering roles and product collaborations.
              </p>
            </div>

            <Link href={`mailto:${developer.email}`} style={{ textDecoration: "none" }}>
              <motion.div
                whileHover={{ scale: 1.05, transition: { type: "spring", stiffness: 400, damping: 20 } }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "16px 32px",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-text-primary)",
                  color: "var(--color-bg)",
                  fontSize: "11px",
                  fontWeight: 600,
                  cursor: "crosshair",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                <Mail size={14} />
                TRANSMIT
              </motion.div>
            </Link>
          </motion.div>
        </FadeIn>
      </section>

      <Footer />
    </>
  );
}
