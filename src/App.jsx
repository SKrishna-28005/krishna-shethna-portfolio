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

function NeuralBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodes = Array.from({ length: 28 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(85, 183, 255, 0.35)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(23, 107, 255, ${0.14 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-60"
    />
  );
}

function ProjectVisual({ pattern, number }) {
  const visuals = {
    forecast: (
      <div className="flex items-end justify-center gap-2 h-24 w-44">
        {[35, 52, 46, 68, 60, 84, 96].map((h, i) => (
          <div
            key={i}
            style={{ height: `${h}%` }}
            className={`flex-1 rounded-t-sm ${
              i >= 5 ? "bg-[#176BFF]/80 border-t border-[#55B7FF]" : "bg-white/[0.08]"
            }`}
          />
        ))}
      </div>
    ),
    pipeline: (
      <div className="flex items-center gap-2.5">
        <span className="px-2.5 py-1.5 rounded border border-white/10 bg-[#080D1A] font-mono text-[10px] text-[#A9B8CF]">
          DATA
        </span>
        <span className="w-6 h-[1px] bg-[#176BFF]" />
        <span className="px-2.5 py-1.5 rounded border border-[#176BFF]/50 bg-[#176BFF]/15 font-mono text-[10px] text-[#55B7FF]">
          AUTOML
        </span>
        <span className="w-6 h-[1px] bg-[#176BFF]" />
        <span className="px-2.5 py-1.5 rounded border border-white/10 bg-[#080D1A] font-mono text-[10px] text-[#A9B8CF]">
          EXPORT
        </span>
      </div>
    ),
    vision: (
      <div className="relative w-28 h-20 border border-[#55B7FF]/50 rounded flex items-center justify-center">
        <span className="font-mono text-[10px] tracking-wider text-[#55B7FF]">CV_DETECT</span>
      </div>
    ),
    rag: (
      <div className="space-y-2 w-44">
        <div className="h-2 w-3/4 rounded bg-white/10" />
        <div className="h-2 w-full rounded bg-white/[0.06]" />
        <div className="h-2 w-5/6 rounded bg-[#176BFF]/40 border border-[#176BFF]/40" />
        <div className="h-2 w-2/3 rounded bg-white/[0.06]" />
      </div>
    ),
    campus: (
      <div className="flex flex-col items-center gap-1.5">
        <Layers className="w-6 h-6 text-[#55B7FF]" />
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#A9B8CF]">
          24h Hackathon
        </span>
      </div>
    ),
    multimodal: (
      <div className="flex items-center gap-3">
        <span className="px-2.5 py-1 rounded border border-[#55B7FF]/40 bg-[#176BFF]/10 font-mono text-[10px] text-[#55B7FF]">
          CLIP
        </span>
        <span className="text-[#A9B8CF] text-xs">+</span>
        <span className="px-2.5 py-1 rounded border border-[#55B7FF]/40 bg-[#176BFF]/10 font-mono text-[10px] text-[#55B7FF]">
          BLIP
        </span>
      </div>
    ),
  };

  return (
    <div className="relative w-full h-44 rounded-xl bg-[#0B1223] border border-white/[0.07] flex items-center justify-center overflow-hidden group-hover:border-[#176BFF]/40 transition-colors">
      <div className="transition-transform duration-300 group-hover:scale-105">
        {visuals[pattern] || visuals.pipeline}
      </div>
      <span className="absolute top-3 left-3 font-mono text-[11px] px-2 py-0.5 rounded bg-[#080D1A]/90 border border-white/[0.08] text-[#A9B8CF]">
        {number}
      </span>
    </div>
  );
}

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
        <NeuralBackground />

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
                  className="lg:col-span-5 flex justify-center lg:justify-end"
                >
                  <div className="relative w-64 sm:w-72 lg:w-[320px]">
                    <div
                      aria-hidden="true"
                      className="absolute -inset-3 rounded-3xl bg-[#176BFF]/20 blur-2xl"
                    />
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#176BFF]/30 bg-[#111C32]">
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
                      {EDUCATION.institution} · {EDUCATION.location}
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
                      idx === 0 ? "md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center" : ""
                    }`}
                  >
                    <div className={idx === 0 ? "lg:col-span-5 mb-5 lg:mb-0" : "mb-5"}>
                      <ProjectVisual pattern={project.pattern} number={project.number} />
                    </div>

                    <div className={idx === 0 ? "lg:col-span-7" : ""}>
                      <span className="font-mono text-xs text-[#55B7FF]">{project.category}</span>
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
                <div className="inline-flex items-center gap-1.5 text-xs text-[#A9B8CF] mt-2">
                  <MapPin className="w-3.5 h-3.5 text-[#55B7FF]" />
                  {EDUCATION.location}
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

                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFilename}
                  className="rounded-2xl bg-[#111C32] border border-white/[0.08] hover:border-[#176BFF]/40 p-5 flex flex-col justify-between gap-4 transition-colors"
                >
                  <Download className="w-5 h-5 text-[#55B7FF]" />
                  <div>
                    <p className="font-mono text-xs text-[#A9B8CF]">Resume</p>
                    <p className="text-sm font-medium text-[#F5F7FF]">Download PDF</p>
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
