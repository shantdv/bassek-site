import Link from "next/link";

const productLinks = [
  { href: "/products?family=pull-box", label: "Pull Boxes" },
  { href: "/products?family=meter-box", label: "Meter Boxes" },
  { href: "/products?family=splice-box", label: "Splice Boxes" },
  { href: "/products?family=vault", label: "Vaults" },
  { href: "/products?family=cover", label: "Covers & Lids" },
];

const applicationLinks = [
  { href: "/products?app=fiber-telecom", label: "Fiber / Telecom" },
  { href: "/products?app=electric-utility", label: "Electric Utility" },
  { href: "/products?app=water-metering", label: "Water / Metering" },
  { href: "/products?app=traffic-signal", label: "Traffic Signal" },
  { href: "/products?app=municipal-dot", label: "Municipal / DOT" },
];

const toolLinks = [
  { href: "/specify", label: "Product Selector" },
  { href: "/resources", label: "Load Rating Guide" },
  { href: "/resources#installation", label: "Installation Guide" },
  { href: "/resources#polymer-comparison", label: "Polymer vs. Concrete" },
  { href: "/resources#cross-reference", label: "Cross-Reference" },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--color-border)",
        background: "var(--color-surface)",
        paddingTop: "3rem",
        paddingBottom: "2rem",
        marginTop: "5rem",
      }}
    >
      <div className="container-page">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "2.5rem",
            marginBottom: "2.5rem",
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ fontWeight: 700, fontSize: "1.0625rem", marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>
              Bassek<span style={{ color: "var(--color-accent)" }}>Enclosures</span>
            </div>
            <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", lineHeight: "1.65", maxWidth: "220px" }}>
              Polymer concrete underground enclosures. Engineered for fiber, telecom, electric, traffic, and municipal infrastructure.
            </p>
            <p style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", marginTop: "1rem" }}>
              Made in USA &middot; BABA/Buy America compliant
            </p>
          </div>

          {/* Products */}
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.8125rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-ink-3)", marginBottom: "0.875rem" }}>Products</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {productLinks.map((l) => (
                <li key={l.href} style={{ marginBottom: "0.4rem" }}>
                  <Link href={l.href} style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Applications */}
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.8125rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-ink-3)", marginBottom: "0.875rem" }}>Applications</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {applicationLinks.map((l) => (
                <li key={l.href} style={{ marginBottom: "0.4rem" }}>
                  <Link href={l.href} style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Tools */}
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.8125rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-ink-3)", marginBottom: "0.875rem" }}>Specifier Tools</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {toolLinks.map((l) => (
                <li key={l.href} style={{ marginBottom: "0.4rem" }}>
                  <Link href={l.href} style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", textDecoration: "none" }}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontWeight: 600, fontSize: "0.8125rem", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-ink-3)", marginBottom: "0.875rem" }}>Contact</div>
            <p style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", marginBottom: "0.375rem" }}>
              <a href="tel:+18005550100" style={{ color: "var(--color-ink-2)", textDecoration: "none" }}>1-800-555-0100</a>
            </p>
            <p style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", marginBottom: "1rem" }}>
              <a href="mailto:quotes@bassek.com" style={{ color: "var(--color-accent)" }}>quotes@bassek.com</a>
            </p>
            <Link href="/quote" className="btn btn-primary btn-sm" style={{ display: "inline-flex" }}>
              Request Quote
            </Link>
          </div>
        </div>

        <hr className="divider" />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "0.75rem" }}>
          <p style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>
            &copy; {new Date().getFullYear()} Bassek Enclosures. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link href="/quote" style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>Quote</Link>
            <Link href="/specify" style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>Product Selector</Link>
            <Link href="/resources" style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>Resources</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
