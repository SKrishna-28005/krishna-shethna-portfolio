import { useState, useEffect, useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  GraduationCap,
  Award,
  Copy,
  Check,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  Phone,
} from "lucide-react";
import Navbar from "./components/Navbar";
import ProjectModal from "./components/ProjectModal";
import { LinkedInIcon, GitHubIcon } from "./components/BrandIcons";
import {
  PERSONAL_INFO,
  ABOUT_CARDS,
  EXPERIENCES,
  PROJECTS,
  SKILL_CATEGORIES,
  EDUCATION,
  CERTIFICATIONS,
} from "./data/portfolioData";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [photoError, setPhotoError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080D1A] text-[#F5F7FF] overflow-x-hidden">
        <div className="relative z-10">
          <Navbar />

          <main className="max-w-6xl mx-auto px-6">
            {/* HERO SECTION */}
            <section
              id="home"
              className="pt-16 pb-20 md:pt-24 md:pb-28 border-b border-white/[0.08]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="lg:col-span-7 space-y-6"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111C32] border border-[#176BFF]/30 font-mono text-[11px] tracking-wider text-[#55B7FF]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#176BFF]" />
                    {PERSONAL_INFO.heroLabel}
                  </div>

                  <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#F5F7FF] leading-[1.1]">
                    {PERSONAL_INFO.headline}
                  </h1>

                  <p className="text-base sm:text-lg text-[#A9B8CF] leading-relaxed max-w-2xl">
                    {PERSONAL_INFO.heroDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-2">
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#176BFF] hover:bg-[#176BFF]/90 text-[#F5F7FF] text-sm font-medium transition-all"
                    >
                      Explore Projects
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <a
                      href={PERSONAL_INFO.resumePath}
                      download={PERSONAL_INFO.resumeFilename}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111C32] border border-white/[0.12] hover:border-[#176BFF]/50 text-[#F5F7FF] text-sm font-medium transition-colors"
                    >
                      <Download className="w-4 h-4 text-[#55B7FF]" />
                      Download Resume
                    </a>

                    <a
                      href="#contact"
                      className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-[#A9B8CF] hover:text-[#F5F7FF] transition-colors"
                    >
                      Contact Me
                    </a>
                  </div>

                  <div className="flex items-center gap-5 pt-4 border-t border-white/[0.08]">
                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#A9B8CF] hover:text-[#55B7FF] transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      GitHub
                    </a>
                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-[#A9B8CF] hover:text-[#55B7FF] transition-colors"
                    >
                      <LinkedInIcon className="w-4 h-4" />
                      LinkedIn
                    </a>
                  </div>
                </motion.div>

                {/* Portrait */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="lg:col-span-5 order-first flex justify-center lg:justify-start"
                >
                  <div className="relative w-64 sm:w-72 lg:w-[320px]">
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111C32]">
                      {!photoError ? (
                        <img
                          src={PERSONAL_INFO.photoPath}
                          alt="Krishna Shethna"
                          onError={() => setPhotoError(true)}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#A9B8CF]">
                          Place portrait at public/profile.jpg
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* ABOUT SECTION — BENTO GRID */}
            <section id="about" className="py-20 border-b border-white/[0.08]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45 }}
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#55B7FF] mb-2">
                  01 / About
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] mb-6">
                  Beyond the Code.
                </h2>

                <div className="space-y-4 text-[#A9B8CF] text-base leading-relaxed max-w-3xl mb-10">
                  {PERSONAL_INFO.aboutParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>

                {/* 4-Card Asymmetric Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="md:col-span-2 rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-6 transition-colors">
                    <div className="flex items-center gap-2 text-[#55B7FF] font-mono text-xs mb-3">
                      <GraduationCap className="w-4 h-4" />
                      EDUCATION
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                      {EDUCATION.degree}
                    </h3>
                    <p className="text-sm text-[#A9B8CF] mt-1">{EDUCATION.specialization}</p>
                    <p className="text-xs text-[#A9B8CF]/80 mt-3">
                      {EDUCATION.institution} · {EDUCATION.location} · <span className="whitespace-nowrap">{EDUCATION.batch}</span>
                    </p>
                  </div>

                  {ABOUT_CARDS.map((card, idx) => (
                    <div
                      key={card.id}
                      className={`rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-6 transition-colors ${
                        idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2 text-[#55B7FF] font-mono text-xs mb-3">
                        {idx === 0 && <Cpu className="w-4 h-4" />}
                        {idx === 1 && <Layers className="w-4 h-4" />}
                        {idx === 2 && <Sparkles className="w-4 h-4" />}
                        {card.label}
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#F5F7FF] mb-1.5">
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#A9B8CF] leading-relaxed">{card.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* EXPERIENCE TIMELINE */}
            <section id="experience" className="py-20 border-b border-white/[0.08]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#55B7FF] mb-2">
                02 / Experience
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] mb-12">
                Experience
              </h2>

              <div className="relative border-l border-white/[0.12] ml-3 space-y-10">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="relative pl-8"
                  >
                    <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#176BFF] ring-4 ring-[#080D1A]" />
                    <div className="rounded-2xl bg-[#111C32] border border-white/[0.08] p-6">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                        <h3 className="font-display text-xl font-semibold text-[#F5F7FF]">
                          {exp.company} — {exp.role}
                        </h3>
                        <span className="font-mono text-xs text-[#A9B8CF] whitespace-nowrap">
                          {exp.duration}
                        </span>
                      </div>
                      <p className="font-mono text-xs text-[#55B7FF] mb-4">{exp.program}</p>
                      <ul className="space-y-2 text-sm text-[#A9B8CF]">
                        {exp.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 w-1 h-1 rounded-full bg-[#55B7FF] shrink-0" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* PROJECTS — ASYMMETRIC BENTO GRID */}
            <section id="projects" className="py-20 border-b border-white/[0.08]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#55B7FF] mb-2">
                03 / Projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] mb-12">
                Featured Projects
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {PROJECTS.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={`group rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/45 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                      idx === 0 ? "md:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs text-[#55B7FF]">{project.category}</span>
                        <span className="font-mono text-xs text-[#A9B8CF]/70">{project.number}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#F5F7FF] mt-1 mb-2 group-hover:text-[#55B7FF] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#A9B8CF] leading-relaxed mb-4">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#080D1A] border border-white/[0.08] text-[#A9B8CF]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08]">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F7FF] hover:text-[#55B7FF] transition-colors cursor-pointer"
                        >
                          View Details
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[#A9B8CF] hover:text-[#F5F7FF] ml-auto"
                          >
                            <GitHubIcon className="w-3.5 h-3.5" />
                            GitHub
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-[#A9B8CF] hover:text-[#F5F7FF]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Live
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* TECHNICAL SKILLS — BENTO */}
            <section id="skills" className="py-20 border-b border-white/[0.08]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#55B7FF] mb-2">
                04 / Skills
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] mb-12">
                Technical Skills
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SKILL_CATEGORIES.map((group, idx) => (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-6 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#55B7FF] mb-4">
                      {group.category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="text-xs px-3 py-1.5 rounded-lg bg-[#080D1A] border border-white/[0.08] text-[#F5F7FF]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* EDUCATION & CERTIFICATIONS */}
            <section id="education" className="py-20 border-b border-white/[0.08]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#55B7FF] mb-2">
                05 / Education
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] mb-8">
                Education
              </h2>

              <div className="rounded-2xl bg-[#111C32] border border-[#176BFF]/30 hover:border-[#176BFF]/60 p-6 sm:p-8 transition-colors">
                <div className="flex items-center gap-2.5 text-[#55B7FF] font-mono text-xs mb-3">
                  <GraduationCap className="w-5 h-5" />
                  UNDERGRADUATE DEGREE
                </div>
                <h3 className="font-display text-2xl font-bold text-[#F5F7FF]">
                  {EDUCATION.degree}
                </h3>
                <p className="text-base text-[#55B7FF] mt-1">{EDUCATION.specialization}</p>
                <p className="text-sm text-[#A9B8CF] mt-3">{EDUCATION.institution}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#A9B8CF] mt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#55B7FF]" />
                    {EDUCATION.location}
                  </span>
                  <span className="font-mono text-[#55B7FF] whitespace-nowrap">{EDUCATION.batch}</span>
                </div>
              </div>
            </section>

            <section id="certifications" className="py-20 border-b border-white/[0.08]">
              <p className="font-mono text-xs uppercase tracking-widest text-[#55B7FF] mb-2">
                06 / Credentials
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] mb-10">
                Certifications &amp; Achievements
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-5 transition-colors"
                  >
                    <Award className="w-4 h-4 text-[#55B7FF] mb-3" />
                    <h3 className="text-sm font-semibold text-[#F5F7FF] leading-snug mb-1">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-[#A9B8CF]">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CONTACT SECTION */}
            <section id="contact" className="py-20">
              <p className="font-mono text-xs uppercase tracking-widest text-[#55B7FF] mb-2">
                07 / Contact
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F5F7FF] mb-4">
                Let&apos;s Build Something Intelligent.
              </h2>
              <p className="text-base text-[#A9B8CF] max-w-2xl mb-10">
                I&apos;m always interested in exploring innovative AI ideas, collaborating on meaningful projects, and connecting with people working in technology.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-[#111C32] border border-white/[0.08] p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between text-[#55B7FF]">
                    <Mail className="w-5 h-5" />
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#A9B8CF] hover:text-[#F5F7FF] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#55B7FF]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="text-sm font-medium text-[#F5F7FF] hover:text-[#55B7FF] break-all"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <GitHubIcon className="w-5 h-5 text-[#55B7FF]" />
                  <div>
                    <p className="font-mono text-xs text-[#A9B8CF]">GitHub</p>
                    <p className="text-sm font-medium text-[#F5F7FF]">@SKrishna-28005</p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <LinkedInIcon className="w-5 h-5 text-[#55B7FF]" />
                  <div>
                    <p className="font-mono text-xs text-[#A9B8CF]">LinkedIn</p>
                    <p className="text-sm font-medium text-[#F5F7FF]">Krishna Shethna</p>
                  </div>
                </a>

                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, "")}`}
                  className="rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#55B7FF]" />
                  <div>
                    <p className="font-mono text-xs text-[#A9B8CF]">Phone</p>
                    <p className="text-sm font-medium text-[#F5F7FF]">{PERSONAL_INFO.phone}</p>
                  </div>
                </a>
              </div>
            </section>
          </main>

          {/* FOOTER */}
          <footer className="border-t border-white/[0.08] bg-[#0B1223] py-8">
            <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A9B8CF]">
              <div>
                <span className="font-display font-bold text-[#F5F7FF]">KRISHNA SHETHNA</span>
                <span className="mx-2 text-white/20">·</span>
                <span>AI/ML Engineer</span>
              </div>
              <div className="flex items-center gap-5">
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F7FF]">
                  GitHub
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5F7FF]">
                  LinkedIn
                </a>
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-[#F5F7FF]">
                  Email
                </a>
                <span>© {new Date().getFullYear()}</span>
              </div>
            </div>
          </footer>

          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </div>
      </div>
    </MotionConfig>
  );
}
