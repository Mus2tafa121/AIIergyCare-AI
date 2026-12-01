import { Menu, ShieldAlert, X } from "lucide-react";
import { useState } from "react";
import { UI_COPY } from "../data/allergyData";
import type { Language } from "../shared/safety";
import { Logo } from "./Logo";

export type AppSection = "assistant" | "allergens" | "symptoms" | "prevention";

interface HeaderProps {
  language: Language;
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  onOpenEmergency: () => void;
}

export function Header({
  language,
  activeSection,
  onSelectSection,
  onOpenEmergency,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const copy = UI_COPY[language];

  const navItems: { id: AppSection; label: string }[] = [
    { id: "assistant", label: copy.nav.assistant },
    { id: "allergens", label: copy.nav.allergens },
    { id: "symptoms", label: copy.nav.symptoms },
    { id: "prevention", label: copy.nav.prevention },
  ];

  const handleNavClick = (id: AppSection) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-[#DCE8F6]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick("assistant")}
          className="flex items-center gap-2.5 text-[#0B2545] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded-md cursor-pointer"
        >
          <Logo className="w-8 h-8 shrink-0" />
          <span className="text-[18px] font-bold tracking-tight whitespace-nowrap shrink-0">
            {copy.brand}
          </span>
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
                  isActive
                    ? "text-[#0B2545]"
                    : "text-[#4A6583] hover:text-[#0B2545]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-[2px] bg-[#1D4ED8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenEmergency}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#0B2545] hover:bg-[#133863] text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <ShieldAlert className="w-4 h-4 text-[#93C5FD] shrink-0" aria-hidden="true" />
            <span>{copy.emergencyCta}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE8F6] text-[#0B2545] hover:bg-[#F0F7FF] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#DCE8F6] bg-white px-4 py-3 space-y-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-start px-3 py-2.5 min-h-[44px] rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#EFF6FF] text-[#0B2545] font-semibold"
                    : "text-[#4A6583] hover:bg-[#F8FBFF] hover:text-[#0B2545]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
