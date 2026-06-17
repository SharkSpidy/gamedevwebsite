import { useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/store", label: "Store" },
  { to: "/gallery", label: "Gallery" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClasses = (isActive: boolean) =>
    `font-display text-xs px-3 py-2 border-2 transition-colors ${
      isActive
        ? "bg-crt text-void border-crt"
        : "bg-transparent text-paper border-transparent hover:border-crt hover:text-crt"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-void border-b-4 border-crt">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <NavLink to="/" onClick={() => setOpen(false)}>
          <Logo />
        </NavLink>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-2">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) => linkClasses(isActive)}
                end={link.to === "/"}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden border-2 border-crt text-crt font-display text-xs px-3 py-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? "X" : "≡"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden flex flex-col gap-2 px-4 pb-4">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) => `block ${linkClasses(isActive)}`}
                end={link.to === "/"}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
