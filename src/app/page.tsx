import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bassek Enclosures — Polymer Concrete Underground Enclosures",
  description:
    "Find, specify, and quote the right polymer concrete pull box or enclosure for your project. Fiber, telecom, electric, water metering, and traffic signal applications.",
};

const applications = [
  {
    href: "/products?app=fiber-telecom",
    label: "Fiber / Telecom",
    description: "Handholes and pull boxes for fiber runs, splice points, and telecom distribution.",
    sizes: "10×12, 17×30, 24×36",
  },
  {
    href: "/products?app=electric-utility",
    label: "Electric Utility",
    description: "Splice boxes and pull boxes for underground distribution and secondary conduit systems.",
    sizes: "17×30, 24×36, 36×48",
  },
  {
    href: "/products?app=water-metering",
    label: "Water / Metering",
    description: "Solid-bottom meter boxes for water service connections and irrigation metering.",
    sizes: "10×12, 12×20",
  },
  {
    href: "/products?app=traffic-signal",
    label: "Traffic Signal",
    description: "DOT-grade Tier 22 pull boxes for traffic signal conduit systems and intersections.",
    sizes: "17×30, 24×36",
  },
  {
    href: "/products?app=municipal-dot",
    label: "Municipal / DOT",
    description: "Standard enclosures for street lighting, ITS, and DOT right-of-way projects.",
    sizes: "Buy America / BABA",
  },
  {
    href: "/products?app=broadband",
    label: "Broadband Deployment",
    description: "High-volume pull boxes for RDOF, BEAD, and municipal fiber buildouts.",
    sizes: "Project pricing available",
  },
];

const loadTiers = [
  { tier: "Tier 5", condition: "Non-traffic / interior", equiv: "—", example: "Vaults, landscaped areas, building floors" },
  { tier: "Tier 8", condition: "Pedestrian / light vehicle", equiv: "—", example: "Sidewalks, bike paths, parking lots" },
  { tier: "Tier 15", condition: "Driveway / slow traffic", equiv: "—", example: "Driveways, parking structures, alleys" },
  { tier: "Tier 22", condition: "Roadway / highway", equiv: "H-20 equiv.", example: "Roads, DOT right-of-way, intersections" },
];

const trustItems = [
  "Made in USA",
  "BABA Compliant",
  "Buy America",
  "ANSI/SCTE 77",
  "Tier 22 / H-20 Rated",
  "RoHS Compliant",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section style={{ padding: "4rem 0 3.5rem", background: "var(--color-surface)", borderBottom: "1px solid var(--color-border)" }}>
        <div className="container-page">
          <div style={{ maxWidth: "640px" }}>
            <div className="tag tag-blue" style={{ marginBottom: "1rem" }}>
              Polymer Concrete Underground Enclosures
            </div>
            <h1 style={{ fontSize: "clamp(1.875rem, 4vw, 2.625rem)", marginBottom: "1.125rem" }}>
              Find, specify, and quote the right enclosure — without calling a rep
            </h1>
            <p style={{ fontSize: "1.0625rem", color: "var(--color-ink-2)", lineHeight: "1.7", marginBottom: "2rem", maxWidth: "540px" }}>
              Fiber, telecom, electric utility, traffic signal, water metering, and municipal applications.
              Tier 5 through Tier 22. Made in USA. BABA and Buy America compliant.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href="/specify" className="btn btn-primary btn-lg">
                Find My Product →
              </Link>
              <Link href="/products" className="btn btn-secondary btn-lg">
                Browse Catalog
              </Link>
            </div>
          </div>

          {/* Compliance strip */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "2.5rem", paddingTop: "2rem", borderTop: "1px solid var(--color-border-2)" }}>
            {trustItems.map((item) => (
              <div
                key={item}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  padding: "0.3125rem 0.75rem",
                  background: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "4px",
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                  color: "var(--color-ink-2)",
                }}
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application grid */}
      <section style={{ padding: "3.5rem 0" }}>
        <div className="container-page">
          <h2 style={{ fontSize: "1.375rem", marginBottom: "0.375rem" }}>Shop by Application</h2>
          <p style={{ color: "var(--color-ink-3)", marginBottom: "2rem", fontSize: "0.9375rem" }}>
            Load rating, dimensions, and compliance requirements vary by application. Start here.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))", gap: "1rem" }}>
            {applications.map((app) => (
              <Link key={app.href} href={app.href} style={{ textDecoration: "none" }}>
                <div className="card card-hover" style={{ padding: "1.375rem 1.5rem", height: "100%", cursor: "pointer" }}>
                  <div style={{ fontWeight: 600, fontSize: "1rem", marginBottom: "0.375rem", color: "var(--color-ink)" }}>
                    {app.label}
                  </div>
                  <p style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", lineHeight: "1.6", marginBottom: "0.875rem" }}>
                    {app.description}
                  </p>
                  <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", fontFamily: "monospace" }}>
                    {app.sizes}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Specifier tools */}
      <section style={{ padding: "3.5rem 0", background: "var(--color-surface)", borderTop: "1px solid var(--color-border-2)", borderBottom: "1px solid var(--color-border-2)" }}>
        <div className="container-page">
          <h2 style={{ fontSize: "1.375rem", marginBottom: "0.375rem" }}>Specifier Tools</h2>
          <p style={{ color: "var(--color-ink-3)", marginBottom: "2rem", fontSize: "0.9375rem" }}>
            Turn project conditions into a complete, submittable enclosure package.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1.25rem" }}>
            {[
              {
                label: "Guided Product Selector",
                description: "Answer 8 questions. Get a recommended assembly, part number, load tier, accessories, and spec sheet. No experience with polymer concrete required.",
                href: "/specify",
                cta: "Start Selector",
              },
              {
                label: "Submittal Package Builder",
                description: "Select products and generate a complete submittal packet: cut sheets, drawings, load certification, compliance letters, and installation detail.",
                href: "/quote",
                cta: "Build Submittal",
              },
              {
                label: "Cross-Reference Finder",
                description: "Have a Quazite, Armorcast, Christy, or utility-standard part number? Find the equivalent product and compare dimensions side-by-side.",
                href: "/resources#cross-reference",
                cta: "Find Replacement",
              },
            ].map((f) => (
              <div key={f.label} className="card" style={{ padding: "1.75rem" }}>
                <div style={{ fontWeight: 600, fontSize: "1.0625rem", marginBottom: "0.5rem" }}>{f.label}</div>
                <p style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", lineHeight: "1.65", marginBottom: "1.125rem" }}>
                  {f.description}
                </p>
                <Link href={f.href} className="btn btn-primary btn-sm">
                  {f.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Load rating + selector CTA */}
      <section style={{ padding: "3.5rem 0" }}>
        <div className="container-page">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "3rem", alignItems: "start" }}>
            <div>
              <h2 style={{ fontSize: "1.375rem", marginBottom: "0.375rem" }}>Not sure which load tier?</h2>
              <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem", marginBottom: "1.5rem" }}>
                ANSI/SCTE 77 defines four tiers by traffic exposure. Under-specifying creates a safety liability; over-specifying wastes budget.
              </p>
              <div style={{ overflowX: "auto" }}>
                <table style={{ fontSize: "0.875rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
                      <th style={{ padding: "0.5rem 1rem 0.5rem 0" }}>Tier</th>
                      <th style={{ padding: "0.5rem 1rem" }}>Condition</th>
                      <th style={{ padding: "0.5rem 0" }}>Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loadTiers.map((row) => (
                      <tr key={row.tier} style={{ borderBottom: "1px solid var(--color-border-2)" }}>
                        <td style={{ padding: "0.5rem 1rem 0.5rem 0", fontWeight: 600, fontFamily: "monospace", whiteSpace: "nowrap", color: "var(--color-accent)" }}>
                          {row.tier}
                          {row.equiv !== "—" && (
                            <span style={{ fontWeight: 400, fontFamily: "inherit", fontSize: "0.75rem", color: "var(--color-ink-3)", marginLeft: "0.375rem" }}>
                              {row.equiv}
                            </span>
                          )}
                        </td>
                        <td style={{ padding: "0.5rem 1rem", color: "var(--color-ink-2)" }}>{row.condition}</td>
                        <td style={{ padding: "0.5rem 0", color: "var(--color-ink-3)", fontSize: "0.8125rem" }}>{row.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Link href="/resources#load-rating" className="btn btn-ghost btn-sm" style={{ marginTop: "1rem", paddingLeft: 0 }}>
                Full load rating guide →
              </Link>
            </div>

            <div style={{ background: "var(--color-accent-light)", border: "1px solid #bfdbfe", borderRadius: "8px", padding: "2rem" }}>
              <div style={{ fontWeight: 700, fontSize: "1.125rem", marginBottom: "0.5rem", color: "var(--color-accent)" }}>
                Not sure what you need?
              </div>
              <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", lineHeight: "1.65", marginBottom: "1.5rem" }}>
                Our guided selector asks 8 questions about your project — application, traffic exposure, dimensions, cover marking, and compliance needs — then outputs a recommended assembly with part number, spec sheet, and an RFQ-ready package.
              </p>
              <Link href="/specify" className="btn btn-primary">
                Start Product Selector →
              </Link>
              <p style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", marginTop: "1rem" }}>
                2 minutes. No login required. Print or save the generated packet as PDF.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Polymer concrete why */}
      <section style={{ padding: "3.5rem 0", background: "var(--color-surface)", borderTop: "1px solid var(--color-border-2)" }}>
        <div className="container-page">
          <h2 style={{ fontSize: "1.375rem", marginBottom: "1.75rem" }}>Why Polymer Concrete?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1.5rem" }}>
            {[
              { label: "Corrosion-proof", body: "Resists salt, chemicals, and stray current. Outlasts gray iron and galvanized steel by decades in corrosive environments." },
              { label: "Non-conductive", body: "No electrical conductivity — eliminates galvanic corrosion and ground-fault risk from adjacent conductors." },
              { label: "Lightweight", body: "30–50% lighter than precast concrete, reducing crew size, equipment requirements, and installation cost." },
              { label: "Frost resistant", body: "Does not absorb water, so freeze-thaw cycles do not crack the enclosure — critical in northern climates." },
              { label: "Dimensionally precise", body: "Tighter manufacturing tolerances than poured concrete — covers seat properly, lids don't rattle, conduit entries align." },
              { label: "Custom markings", body: "Molded cover markings in any logo, utility name, or identifier — permanent, no paint to fade or wear off." },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ fontWeight: 600, fontSize: "0.9375rem", marginBottom: "0.375rem" }}>{item.label}</div>
                <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", lineHeight: "1.6" }}>{item.body}</p>
              </div>
            ))}
          </div>
          <Link href="/resources#polymer-comparison" className="btn btn-secondary" style={{ marginTop: "2rem" }}>
            Polymer vs. Gray Iron vs. Concrete — Full Comparison
          </Link>
        </div>
      </section>

      {/* CTA strip */}
      <section style={{ padding: "3.5rem 0", borderTop: "1px solid var(--color-border-2)" }}>
        <div className="container-page" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1.5rem" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: "1.25rem", marginBottom: "0.375rem" }}>
              Ready to specify or quote?
            </div>
            <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem" }}>
              Upload plans, paste a spec, or describe your project. We return a clean, actionable quote package — not a form confirmation.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap" }}>
            <Link href="/specify" className="btn btn-primary btn-lg">
              Find My Product
            </Link>
            <Link href="/quote" className="btn btn-secondary btn-lg">
              Request Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
