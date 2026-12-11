import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "../data/portfolioData";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 110) };
      });

      const closest = offsets.reduce((prev, curr) =>
        curr.top < prev.top ? curr : prev
      );
      if (closest && closest.top < 500) {
        setActiveSection(closest.id);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-[#0F172A]/95 backdrop-blur-sm border-b border-[rgba(59,130,246,0.2)]"
          : "bg-[#0F172A] border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between"
      >
        <a
          href="#home"
          className="font-mono text-xs tracking-[0.18em] font-medium text-[#F8FAFC] hover:text-[#22C55E] transition-colors"
        >
          {PERSONAL_INFO.wordmark}
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative py-1 text-sm transition-colors ${
                    isActive
                      ? "text-[#F8FAFC] font-medium"
                      : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#3B82F6] hover:bg-[#2563EB] shadow-[0_0_20px_rgba(59,130,246,0.25)]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 -mr-2 text-[#F8FAFC] hover:text-[#22C55E] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[rgba(59,130,246,0.2)] bg-[#0F172A] px-6 py-4">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-1.5 text-sm ${
                      isActive
                        ? "text-[#22C55E] font-medium"
                        : "text-[#CBD5E1] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
