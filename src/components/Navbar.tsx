"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const leftNavItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Service", href: "#service" },
];

const rightNavItems = [
  { label: "Resume", href: "#resume" },
  { label: "Project", href: "#project" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = ["home", "about", "service", "resume", "project", "contact"];
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          const label =
            sections[i].charAt(0).toUpperCase() + sections[i].slice(1);
          setActive(label);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (label: string, href: string) => {
    setActive(label);
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const renderLink = (item: { label: string; href: string }) => {
    const isActive = active === item.label;
    return (
      <a
        key={item.label}
        href={item.href}
        onClick={(e) => {
          e.preventDefault();
          handleClick(item.label, item.href);
        }}
        className={`px-4 lg:px-6 xl:px-8 py-2.5 lg:py-3 rounded-full text-sm lg:text-base xl:text-[18px] tracking-[-0.015em] transition-all duration-200 whitespace-nowrap ${
          isActive
            ? "bg-[#fd853a] text-white font-bold"
            : "text-white font-normal hover:text-[#fd853a]"
        }`}
      >
        {item.label}
      </a>
    );
  };

  return (
    <header className="sticky top-4 lg:top-6 z-50 w-full px-4 sm:px-8 lg:px-12">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-[1290px] bg-[#171717] border border-white/90 rounded-full px-2.5 py-2 flex items-center justify-between shadow-lg"
      >
        {/* Desktop Left Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {leftNavItems.map(renderLink)}
        </div>

        {/* Center Figma Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleClick("Home", "#home");
          }}
          className="flex items-center justify-center px-3 lg:px-6 py-1 shrink-0"
        >
          <img
            src="/assets/5d3e8f83b92b95ae.svg"
            alt="Erin Logo"
            className="h-8 lg:h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop Right Links */}
        <div className="hidden md:flex items-center gap-1 lg:gap-2">
          {rightNavItems.map(renderLink)}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="md:hidden p-2.5 rounded-full text-white hover:bg-white/10 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-md bg-[#171717] border border-white/20 rounded-3xl p-4 flex flex-col gap-2 shadow-2xl">
          {[...leftNavItems, ...rightNavItems].map((item) => {
            const isActive = active === item.label;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick(item.label, item.href);
                }}
                className={`px-5 py-3 rounded-full text-base transition-colors ${
                  isActive
                    ? "bg-[#fd853a] text-white font-bold"
                    : "text-white hover:bg-white/10"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
