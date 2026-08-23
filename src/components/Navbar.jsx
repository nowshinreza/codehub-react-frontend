import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Navbar({ scrolled }) {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  const closeMobileMenu = () => {
    setMobileMenuIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/85 backdrop-blur-xl border-b border-slate-800"
          : "bg-slate-950/20 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            onClick={closeMobileMenu}
          >
            <img
              src="/pic.jpg"
              alt="CodeHub"
              className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-105"
            />

            <span className="text-xl sm:text-2xl font-semibold tracking-tight">
              <span className="text-white">Code</span>
              <span className="text-blue-400">Hub</span>
            </span>

            <span className="hidden sm:flex items-center gap-1 ml-1 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-medium">
              <Sparkles className="w-3 h-3" />
              AI
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-white text-sm lg:text-base transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <a
              href="#pricing"
              className="inline-flex items-center px-4 lg:px-5 py-2
              rounded-lg bg-blue-500 hover:bg-blue-400
              text-white text-sm font-semibold
              transition-all duration-200 hover:scale-[1.02]"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuIsOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuIsOpen}
            className="md:hidden p-2 text-gray-300 hover:text-white
            rounded-lg hover:bg-white/5 transition-colors"
            onClick={() => setMobileMenuIsOpen((prev) => !prev)}
          >
            {mobileMenuIsOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800">
          <div className="px-4 sm:px-6 py-5 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMobileMenu}
                className="block px-3 py-2.5 rounded-lg
                text-gray-300 hover:text-white hover:bg-white/5
                text-sm transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#pricing"
              onClick={closeMobileMenu}
              className="block mt-3 px-3 py-2.5 rounded-lg
              bg-blue-500 hover:bg-blue-400 text-white
              text-sm font-semibold text-center transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}