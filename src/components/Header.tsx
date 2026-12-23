"use client";

import { useState } from "react";
import Link from "next/link";
import { clinic, navLinks } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="logo-wrap">
        <div className="logo-placeholder">
          <img src="/logo/clclogo.png" alt="Logo" width={90} height={60} />
        </div>
        <div>
          <h1 className="logo-title">{clinic.name}</h1>
          <h2 className="logo-subtitle">{clinic.subName}</h2>
          <p className="logo-tagline">{clinic.tagline}</p>
        </div>
      </div>

      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="menu-bar" />
        <span className="menu-bar" />
        <span className="menu-bar" />
      </button>

      <div id="site-menu" className="site-menu" data-open={open}>
        <nav>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="nav-link" onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link href="#contact" className="btn" onClick={closeMenu}>
          Book Appointment
        </Link>
      </div>
    </header>
  );
}
