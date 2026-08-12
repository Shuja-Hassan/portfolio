"use client";

import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;

      ticking = true;

      window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40);
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 motion-reduce:transition-none ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav
        className={`relative mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-500 motion-reduce:transition-none lg:px-6 ${
          scrolled
            ? "border border-white/10 bg-black/60 shadow-lg shadow-black/20 backdrop-blur-xl"
            : "border border-transparent bg-transparent"
        }`}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#"
          onClick={closeMenu}
          className="group flex items-center gap-2 py-2 text-sm font-semibold tracking-tight"
        >
          <span className="text-white">Shuja</span>

          <span className="text-cyan-400 transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-0.5">
            .
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm text-zinc-400 transition-all duration-300 motion-reduce:transition-none hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop Let's talk */}
        <a
          href="#contact"
          className="group hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-zinc-300 transition-all duration-300 motion-reduce:transition-none hover:border-cyan-400/30 hover:bg-cyan-400/[0.08] hover:text-white sm:flex"
        >
          Let&apos;s talk

          <span className="transition-transform duration-300 motion-reduce:transition-none group-hover:translate-x-1">
            →
          </span>
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="relative z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 motion-reduce:transition-none hover:border-cyan-400/30 hover:bg-cyan-400/[0.06] md:hidden"
        >
          <span className="relative block h-4 w-4">
            <span
              className={`absolute left-0 top-[3px] h-px w-4 bg-white transition-all duration-300 motion-reduce:transition-none ${
                menuOpen ? "top-[8px] rotate-45" : ""
              }`}
            />

            <span
              className={`absolute left-0 top-[8px] h-px w-4 bg-white transition-all duration-300 motion-reduce:transition-none ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />

            <span
              className={`absolute left-0 top-[13px] h-px w-4 bg-white transition-all duration-300 motion-reduce:transition-none ${
                menuOpen ? "top-[8px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        {/* Mobile menu */}
        <div
          id="mobile-navigation"
          aria-hidden={!menuOpen}
          className={`absolute left-0 right-0 top-[calc(100%+10px)] overflow-hidden rounded-3xl border border-white/10 bg-[#080808]/95 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 motion-reduce:transition-none md:hidden ${
            menuOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-2 opacity-0"
          }`}
        >
          <div className="p-3">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
                className="flex items-center justify-between rounded-2xl px-4 py-4 text-base text-zinc-400 transition-colors duration-300 motion-reduce:transition-none hover:bg-white/[0.05] hover:text-white"
              >
                <span>{item.label}</span>

                <span className="text-zinc-600">0{index + 1}</span>
              </a>
            ))}

            <div className="my-2 border-t border-white/10" />

            <a
              href="#contact"
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className="flex items-center justify-between rounded-2xl bg-white px-4 py-4 text-sm font-medium text-black transition-colors duration-300 motion-reduce:transition-none hover:bg-cyan-50"
            >
              <span>Let&apos;s talk</span>

              <span>→</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}