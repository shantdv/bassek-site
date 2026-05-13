"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/specify", label: "Select & Specify" },
  { href: "/resources", label: "Resources" },
  { href: "/quote", label: "Get a Quote" },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        borderBottom: "1px solid var(--color-border)",
        background: "var(--color-white)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div className="container-page" style={{ display: "flex", alignItems: "center", height: "60px", gap: "2rem" }}>
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontWeight: 700,
            fontSize: "1.125rem",
            letterSpacing: "-0.02em",
            color: "var(--color-ink)",
            textDecoration: "none",
            flexShrink: 0,
          }}
        >
          Bassek
          <span style={{ color: "var(--color-accent)", marginLeft: "0.1em" }}>Enclosures</span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "0.25rem", flex: 1 }} className="desktop-nav">
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: "0.375rem 0.75rem",
                  borderRadius: "4px",
                  fontSize: "0.9rem",
                  fontWeight: active ? 600 : 400,
                  color: active ? "var(--color-accent)" : "var(--color-ink-2)",
                  background: active ? "var(--color-accent-light)" : "transparent",
                  textDecoration: "none",
                  transition: "background 0.12s, color 0.12s",
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
          <Link
            href="/specify"
            className="btn btn-primary btn-sm"
            style={{ display: "none" }}
          >
            Find My Product
          </Link>
          <Link
            href="/quote"
            className="btn btn-primary btn-sm"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.375rem",
            display: "none",
            color: "var(--color-ink-2)",
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            borderTop: "1px solid var(--color-border-2)",
            background: "var(--color-white)",
            padding: "0.75rem 1.5rem 1rem",
          }}
          className="mobile-menu"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "0.625rem 0",
                fontSize: "1rem",
                color: "var(--color-ink)",
                borderBottom: "1px solid var(--color-border-2)",
                textDecoration: "none",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/quote"
            className="btn btn-primary"
            onClick={() => setMenuOpen(false)}
            style={{ marginTop: "0.875rem", width: "100%", justifyContent: "center" }}
          >
            Request Quote
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
