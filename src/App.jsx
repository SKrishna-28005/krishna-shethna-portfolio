import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import Navbar from "./components/Navbar";
import ProjectModal from "./components/ProjectModal";
import { LinkedInIcon, GitHubIcon } from "./components/BrandIcons";
import {
  PERSONAL_INFO,
  PROJECTS,
  EXPERIENCES,
  SKILL_CATEGORIES,
  EDUCATION,
  CERTIFICATIONS,
  ACHIEVEMENTS,
} from "./data/portfolioData";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [photoError, setPhotoError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 50, y: 30 });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  return (
    <div className="relative min-h-screen bg-[#0F172A] text-[#F8FAFC] overflow-x-hidden">
      {/* Loading Animation */}
      {isLoading && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] bg-[#0F172A] flex flex-col items-center justify-center gap-4 transition-opacity duration-500"
        >
          <span className="text-xl font-semibold tracking-tight text-[#F8FAFC] animate-pulse">
            Krishna Shethna
          </span>
          <div className="w-32 h-1 rounded-full bg-[#1E293B]/50 overflow-hidden">
            <div className="h-full w-full bg-[#3B82F6] origin-left animate-pulse" />
          </div>
        </div>
      )}

      {/* Subtle Warm Earth Geometric Background Shapes */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#1E293B]/45 blur-3xl" />
        <div className="absolute top-[38%] -left-28 w-80 h-80 rounded-[3rem] rotate-12 bg-[#1E293B]/35 blur-2xl" />
        <div className="absolute bottom-12 right-[10%] w-72 h-72 rounded-full border border-[#3B82F6]/20 bg-[#3B82F6]/10 blur-2xl" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <main className="max-w-5xl mx-auto px-6">
        {/* HERO SECTION */}
        <section
          id="home"
          onMouseMove={handleHeroMouseMove}
          className="relative pt-14 pb-20 md:pt-20 md:pb-24 border-b border-[rgba(59,130,246,0.2)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-300"
            style={{
              background: `radial-gradient(520px circle at ${mousePos.x}% ${mousePos.y}%, rgba(59,130,246,0.16), transparent 70%)`,
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#94A3B8]">
                <span className="font-medium text-[#3B82F6]">
                  {PERSONAL_INFO.designation}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-[#F8FAFC]">
                Building intelligent solutions through Artificial Intelligence and Data.
              </h1>

              <div className="space-y-3.5 text-base sm:text-[1.05rem] leading-relaxed text-[#F8FAFC] max-w-2xl">
                <p>
                  Hello, I&apos;m Krishna Shethna, an Artificial Intelligence and Data Science
                  undergraduate from Surat, India. I am passionate about developing practical
                  applications using machine learning, computer vision, generative AI, and
                  intelligent automation.
                </p>
                <p>
                  I enjoy transforming technical concepts into useful solutions through
                  experimentation, problem-solving, and hands-on development.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-[#94A3B8]">
                <span>
                  CGPA: <strong className="font-semibold text-[#F8FAFC]">{PERSONAL_INFO.cgpa}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.availability}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3B82F6] text-white text-sm font-medium hover:bg-[#2563EB] shadow-[0_0_20px_rgba(59,130,246,0.25)] transition-colors"
                >
                  Explore My Projects
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFilename}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#F8FAFC] text-[#F8FAFC] text-sm font-medium hover:bg-[#F8FAFC]/5 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC] transition-colors"
                >
                  Contact Me
                </a>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#3B82F6] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#94A3B8] hover:text-[#3B82F6] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Original Professional Photograph */}
            <div className="lg:col-span-4 order-first flex justify-center">
              <div className="w-64 sm:w-72 lg:w-full max-w-[300px] p-[2px] rounded-2xl bg-gradient-to-br from-[#3B82F6] via-[#22C55E] to-[#3B82F6] shadow-[0_0_32px_rgba(59,130,246,0.22)]">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-[14px] bg-[#0F172A]">
                  {!photoError ? (
                    <img
                      src={PERSONAL_INFO.photoPath}
                      alt="Krishna Shethna"
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#94A3B8]">
                      Place portrait at public/profile.jpg
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="py-16 md:py-20 border-b border-[rgba(59,130,246,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8FAFC]">
                About Me
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[#F8FAFC]">
              <p>
                I am pursuing a Bachelor of Engineering in Artificial Intelligence and Data
                Science at Sarvajanik College of Engineering and Technology, Surat.
              </p>
              <p>
                My technical interests include machine learning, deep learning, computer
                vision, generative AI, natural language processing, and data-driven
                applications.
              </p>
              <p>
                I believe in learning through practical implementation. I have worked on
                multiple academic and independent projects and gained industry exposure
                through internships involving AI engineering, automation, and intelligent
                solutions.
              </p>
              <p>
                My goal is to contribute to meaningful technology projects while
                continuously developing my engineering and problem-solving abilities.
              </p>
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-16 md:py-20 border-b border-[rgba(59,130,246,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8FAFC]">
                Experience
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="border-l border-[rgba(59,130,246,0.2)] pl-6 sm:pl-8 space-y-12">
                {EXPERIENCES.map((exp, idx) => (
                  <article key={idx} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] sm:-left-[37px] top-2 w-2 h-2 bg-[#3B82F6] hover:bg-[#2563EB] text-white"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="text-lg font-semibold text-[#F8FAFC]">
                        {exp.role}
                      </h3>
                      <span className="font-sans text-xs text-[#94A3B8]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#3B82F6] mt-0.5">
                      {exp.organization}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm sm:text-[0.95rem] leading-relaxed text-[#F8FAFC]">
                      {exp.points.map((point, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 w-1 h-1 bg-[#78716C] shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" className="py-16 md:py-20 border-b border-[rgba(59,130,246,0.2)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="font-display text-3xl sm:text-4xl text-[#F8FAFC]">
              Featured Projects
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Selected academic, internship, and independent AI engineering work
            </p>
          </div>

          <div className="divide-y divide-[#1E293B] border-t border-b border-[rgba(59,130,246,0.2)]">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-5 space-y-2">
                  <p className="font-sans text-xs uppercase tracking-wider text-[#3B82F6]">
                    {project.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[1.85rem] leading-tight text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 pt-2 text-xs font-sans uppercase tracking-wider text-[#F8FAFC] hover:text-[#3B82F6] transition-colors cursor-pointer"
                  >
                    View Project Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-base leading-relaxed text-[#F8FAFC]">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-sans text-xs px-2.5 py-1 bg-[#1E293B] border border-[rgba(59,130,246,0.2)] text-[#F8FAFC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section id="skills" className="py-16 md:py-20 border-b border-[rgba(59,130,246,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8FAFC]">
                Technical Skills
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 pb-5 border-b border-[rgba(59,130,246,0.2)] last:border-b-0 last:pb-0"
                >
                  <h3 className="sm:col-span-4 font-sans text-xs uppercase tracking-wider text-[#94A3B8] pt-1">
                    {category.title}
                  </h3>
                  <p className="sm:col-span-8 text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
                    {category.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="py-16 md:py-20 border-b border-[rgba(59,130,246,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8FAFC]">
                Education
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                <h3 className="text-lg font-semibold text-[#F8FAFC]">
                  {EDUCATION.degree}
                </h3>
                <span className="font-sans text-xs text-[#94A3B8] whitespace-nowrap shrink-0">
                  {EDUCATION.duration}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#94A3B8]">
                {EDUCATION.institution}
              </p>

              <p className="text-sm font-sans">
                <span className="text-[#94A3B8]">CGPA: </span>
                <span className="font-semibold text-[#3B82F6]">
                  {EDUCATION.cgpa}
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & ACHIEVEMENTS */}
        <section
          id="certifications"
          className="py-16 md:py-20 border-b border-[rgba(59,130,246,0.2)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8FAFC] mb-6">
                Certifications
              </h2>

              <ul className="divide-y divide-[#1E293B] border-t border-b border-[rgba(59,130,246,0.2)]">
                {CERTIFICATIONS.map((cert, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#F8FAFC]">
                      {cert.name}
                    </span>
                    <span className="font-sans text-xs text-[#94A3B8] shrink-0">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl text-[#F8FAFC] mb-6">
                Achievements
              </h2>

              <ul className="space-y-3.5 text-sm sm:text-base text-[#F8FAFC] leading-relaxed">
                {ACHIEVEMENTS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-1.5 h-1.5 bg-[#3B82F6] hover:bg-[#2563EB] text-white shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-display text-4xl sm:text-5xl text-[#F8FAFC]">
                Let&apos;s Connect
              </h2>
              <p className="text-base leading-relaxed text-[#F8FAFC]">
                I am interested in opportunities where I can apply my knowledge of
                artificial intelligence, machine learning, and data science to solve
                meaningful problems.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-b border-[rgba(59,130,246,0.2)] divide-y divide-[#1E293B]">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-sans text-xs uppercase tracking-wider text-[#94A3B8]">
                    Email
                  </span>
                  <a
                    href={PERSONAL_INFO.emailHref}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-sans text-xs uppercase tracking-wider text-[#94A3B8]">
                    Phone
                  </span>
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    {PERSONAL_INFO.phone}
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-sans text-xs uppercase tracking-wider text-[#94A3B8]">
                    LinkedIn
                  </span>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    linkedin.com/in/krishna-shethna
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-sans text-xs uppercase tracking-wider text-[#94A3B8]">
                    GitHub
                  </span>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#F8FAFC] hover:text-[#3B82F6] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-[#3B82F6] shrink-0" />
                    github.com/SKrishna-28005
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[rgba(59,130,246,0.2)] py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-[#94A3B8]">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}</span>
          <span>{PERSONAL_INFO.location}</span>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      </div>
    </div>
  );
}
