"use client";

import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass =
    "px-3 py-2 transition-all duration-200 hover:bg-slate-100 hover:rounded-md";

  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="text-lg font-semibold text-slate-800">
            Dr. Maya
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-2 text-sm text-slate-600">
            <a href="#hero" className={linkClass}>Home</a>
            <a href="#about" className={linkClass}>About</a>
            <a href="#services" className={linkClass}>Services</a>
            <a href="#why" className={linkClass}>Why Choose Me</a>
            <a href="#faqs" className={linkClass}>FAQs</a>
            <a href="#office" className={linkClass}>Our Office</a>
          </nav>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden border px-3 py-2 text-sm rounded-md"
          >
            Menu
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <nav className="flex flex-col px-4 py-4 gap-2 text-sm text-slate-600">
            <a href="#hero" className={linkClass}>Home</a>
            <a href="#about" className={linkClass}>About</a>
            <a href="#services" className={linkClass}>Services</a>
            <a href="#why" className={linkClass}>Why Choose Me</a>
            <a href="#faqs" className={linkClass}>FAQs</a>
            <a href="#office" className={linkClass}>Our Office</a>
          </nav>
        </div>
      )}
    </header>
  );
}
