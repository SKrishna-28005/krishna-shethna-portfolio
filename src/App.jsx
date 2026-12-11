import { useState } from "react";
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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      <Navbar />

      <main className="max-w-5xl mx-auto px-6">
        {/* HERO SECTION */}
        <section
          id="home"
          className="pt-14 pb-20 md:pt-20 md:pb-24 border-b border-[#E5E5E0]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#57534E]">
                <span className="font-medium text-[#0F4C5C]">
                  {PERSONAL_INFO.designation}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-[#141413]">
                Building intelligent solutions through Artificial Intelligence and Data.
              </h1>

              <div className="space-y-3.5 text-base sm:text-[1.05rem] leading-relaxed text-[#292524] max-w-2xl">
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

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-[#57534E]">
                <span>
                  CGPA: <strong className="font-semibold text-[#141413]">{PERSONAL_INFO.cgpa}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.availability}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141413] text-[#FAF9F6] text-sm font-medium hover:bg-[#0F4C5C] transition-colors"
                >
                  Explore My Projects
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFilename}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#141413] text-[#141413] text-sm font-medium hover:bg-[#141413]/5 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center px-3 py-2.5 text-sm font-medium text-[#57534E] hover:text-[#141413] transition-colors"
                >
                  Contact Me
                </a>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#57534E] hover:text-[#0F4C5C] transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#57534E] hover:text-[#0F4C5C] transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Original Professional Photograph */}
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div className="w-64 sm:w-72 lg:w-full max-w-[300px] border border-[#E5E5E0] bg-white p-2">
                <div className="aspect-[4/5] w-full overflow-hidden bg-white">
                  {!photoError ? (
                    <img
                      src={PERSONAL_INFO.photoPath}
                      alt="Krishna Shethna"
                      onError={() => setPhotoError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#57534E]">
                      Place portrait at public/profile.jpg
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT ME */}
        <section id="about" className="py-16 md:py-20 border-b border-[#E5E5E0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#141413]">
                About Me
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[#292524]">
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
        <section id="experience" className="py-16 md:py-20 border-b border-[#E5E5E0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#141413]">
                Experience
              </h2>
            </div>

            <div className="lg:col-span-8">
              <div className="border-l border-[#D6D3CD] pl-6 sm:pl-8 space-y-12">
                {EXPERIENCES.map((exp, idx) => (
                  <article key={idx} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] sm:-left-[37px] top-2 w-2 h-2 bg-[#0F4C5C]"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                      <h3 className="text-lg font-semibold text-[#141413]">
                        {exp.role}
                      </h3>
                      <span className="font-mono text-xs text-[#57534E]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-[#0F4C5C] mt-0.5">
                      {exp.organization}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm sm:text-[0.95rem] leading-relaxed text-[#292524]">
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
        <section id="projects" className="py-16 md:py-20 border-b border-[#E5E5E0]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="font-display text-3xl sm:text-4xl text-[#141413]">
              Featured Projects
            </h2>
            <p className="text-sm text-[#57534E]">
              Selected academic, internship, and independent AI engineering work
            </p>
          </div>

          <div className="divide-y divide-[#E5E5E0] border-t border-b border-[#E5E5E0]">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-5 space-y-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#0F4C5C]">
                    {project.category}
                  </p>
                  <h3 className="font-display text-2xl sm:text-[1.85rem] leading-tight text-[#141413]">
                    {project.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 pt-2 text-xs font-mono uppercase tracking-wider text-[#141413] hover:text-[#0F4C5C] transition-colors cursor-pointer"
                  >
                    View Project Details
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <p className="text-sm sm:text-base leading-relaxed text-[#292524]">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 bg-white border border-[#E5E5E0] text-[#44403C]"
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
        <section id="skills" className="py-16 md:py-20 border-b border-[#E5E5E0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#141413]">
                Technical Skills
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.title}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 pb-5 border-b border-[#E5E5E0] last:border-b-0 last:pb-0"
                >
                  <h3 className="sm:col-span-4 font-mono text-xs uppercase tracking-wider text-[#57534E] pt-1">
                    {category.title}
                  </h3>
                  <p className="sm:col-span-8 text-sm sm:text-base text-[#141413] leading-relaxed">
                    {category.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="py-16 md:py-20 border-b border-[#E5E5E0]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-display text-3xl sm:text-4xl text-[#141413]">
                Education
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                <h3 className="text-lg font-semibold text-[#141413]">
                  {EDUCATION.degree}
                </h3>
                <span className="font-mono text-xs text-[#57534E] whitespace-nowrap shrink-0">
                  {EDUCATION.duration}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#57534E]">
                {EDUCATION.institution}
              </p>

              <p className="text-sm font-mono">
                <span className="text-[#57534E]">CGPA: </span>
                <span className="font-semibold text-[#0F4C5C]">
                  {EDUCATION.cgpa}
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & ACHIEVEMENTS */}
        <section
          id="certifications"
          className="py-16 md:py-20 border-b border-[#E5E5E0]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-4xl text-[#141413] mb-6">
                Certifications
              </h2>

              <ul className="divide-y divide-[#E5E5E0] border-t border-b border-[#E5E5E0]">
                {CERTIFICATIONS.map((cert, idx) => (
                  <li
                    key={idx}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"
                  >
                    <span className="text-sm sm:text-base font-medium text-[#141413]">
                      {cert.name}
                    </span>
                    <span className="font-mono text-xs text-[#57534E] shrink-0">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl text-[#141413] mb-6">
                Achievements
              </h2>

              <ul className="space-y-3.5 text-sm sm:text-base text-[#292524] leading-relaxed">
                {ACHIEVEMENTS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 w-1.5 h-1.5 bg-[#0F4C5C] shrink-0"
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
              <h2 className="font-display text-4xl sm:text-5xl text-[#141413]">
                Let&apos;s Connect
              </h2>
              <p className="text-base leading-relaxed text-[#292524]">
                I am interested in opportunities where I can apply my knowledge of
                artificial intelligence, machine learning, and data science to solve
                meaningful problems.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-b border-[#E5E5E0] divide-y divide-[#E5E5E0]">
                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
                    Email
                  </span>
                  <a
                    href={PERSONAL_INFO.emailHref}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#141413] hover:text-[#0F4C5C] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                    {PERSONAL_INFO.email}
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
                    Phone
                  </span>
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#141413] hover:text-[#0F4C5C] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                    {PERSONAL_INFO.phone}
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
                    LinkedIn
                  </span>
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#141413] hover:text-[#0F4C5C] transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                    linkedin.com/in/krishna-shethna
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#57534E]">
                    GitHub
                  </span>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#141413] hover:text-[#0F4C5C] transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                    github.com/SKrishna-28005
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E5E5E0] py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#57534E]">
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}</span>
          <span>{PERSONAL_INFO.location}</span>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
