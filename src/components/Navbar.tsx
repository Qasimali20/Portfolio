"use client";

import { PROFILE_DATA } from "@/data/profile";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    "Home",
    "About",
    "Projects",
    "Experience",
    "Skills",
    "Achievements",
    "Research",
    // "Leadership",
    "Contact",
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#04040f]/70 backdrop-blur-md border-b border-indigo-500/10">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2 font-display font-bold text-lg text-white group"
        >
          {/* Add your logo or name here if needed */}
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-slate-300 hover:text-white tracking-wide transition-colors"
            >
              {link}
            </a>
          ))}

          <a
            href={PROFILE_DATA.resumePath}
            download
            className="px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition"
          >
            Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden text-slate-300 hover:text-white p-2"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#04040f]/95 backdrop-blur-md border-b border-indigo-500/10 px-6 py-8 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="text-base font-medium text-slate-300 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}

          <a
            href={PROFILE_DATA.resumePath}
            download
            className="mt-2 px-5 py-3 rounded-full text-center text-base font-semibold text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition"
          >
            Download Resume
          </a>
        </div>
      )}
    </nav>
  );
}