import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { GitHubIcon } from "./BrandIcons";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[#176BFF]/25 bg-[#111C32] p-6 sm:p-8 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="font-mono text-xs text-[#55B7FF]">
                  {project.number} / {project.category}
                </span>
                <h3
                  id="modal-title"
                  className="font-display text-2xl font-bold text-[#F5F7FF] mt-1"
                >
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-lg text-[#A9B8CF] hover:text-[#F5F7FF] hover:bg-white/[0.06] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 text-sm text-[#A9B8CF] leading-relaxed">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#55B7FF] mb-1.5">
                  Problem Statement
                </h4>
                <p>{project.details.problem}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#55B7FF] mb-1.5">
                  Solution
                </h4>
                <p>{project.details.solution}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#55B7FF] mb-1.5">
                  Workflow
                </h4>
                <p className="font-mono text-xs text-[#F5F7FF] bg-[#080D1A] p-3 rounded-lg border border-white/[0.08]">
                  {project.details.workflow}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#55B7FF] mb-2">
                  Highlights
                </h4>
                <ul className="space-y-1.5">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2 text-[#F5F7FF]/90">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#176BFF] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 mt-6 border-t border-white/[0.08]">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#080D1A] border border-white/[0.08] text-[#A9B8CF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F7FF] hover:text-[#55B7FF]"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55B7FF] hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
