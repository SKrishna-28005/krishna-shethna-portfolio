import { useEffect } from "react";
import { X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#FAF9F6] border border-[#D6D3CD] p-6 sm:p-8 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E0] pb-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#0F4C5C]">
              {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-3xl text-[#141413] mt-1"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-1.5 text-[#57534E] hover:text-[#141413] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <p className="text-sm sm:text-base leading-relaxed text-[#292524]">
            {project.details}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2">
                Scope &amp; Implementation
              </h4>
              <ul className="space-y-1.5 text-sm text-[#44403C]">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1 h-1 bg-[#0F4C5C] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 border-t border-[#E5E5E0]">
            <h4 className="font-mono text-xs uppercase tracking-wider text-[#57534E] mb-2.5">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 border border-[#E5E5E0] bg-white text-[#141413]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
