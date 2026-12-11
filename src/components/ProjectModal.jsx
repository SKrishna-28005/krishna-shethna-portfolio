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
        className="w-full max-w-2xl bg-[#E8DAB2] border border-[rgba(107,66,38,0.22)] p-6 sm:p-8 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(107,66,38,0.22)] pb-4">
          <div>
            <p className="font-sans text-xs uppercase tracking-wider text-[#A45A3D]">
              {project.category}
            </p>
            <h3
              id="project-modal-title"
              className="font-display text-3xl text-[#6B4226] mt-1"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="p-1.5 text-[#8A6A52] hover:text-[#6B4226] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <p className="text-sm sm:text-base leading-relaxed text-[#6B4226]">
            {project.details}
          </p>

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h4 className="font-sans text-xs uppercase tracking-wider text-[#8A6A52] mb-2">
                Scope &amp; Implementation
              </h4>
              <ul className="space-y-1.5 text-sm text-[#6B4226]">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1 h-1 bg-[#A45A3D] hover:bg-[#8C4930] text-white shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-2 border-t border-[rgba(107,66,38,0.22)]">
            <h4 className="font-sans text-xs uppercase tracking-wider text-[#8A6A52] mb-2.5">
              Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-sans text-xs px-2.5 py-1 border border-[rgba(107,66,38,0.22)] bg-[#D9BF77] text-[#6B4226]"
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
