import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Specifier Resources — Load Rating, Installation, Cross-Reference",
  description:
    "Load rating guide, polymer concrete vs. concrete comparison, installation instructions, and cross-reference finder for underground enclosures.",
};

const loadTiers = [
  {
    tier: "Tier 5",
    load: "1,500 lbs (0.75 ton)",
    condition: "Non-traffic area",
    examples: "Vaults, interior floors, below-grade rooms, landscaped areas, equipment pads far from traffic",
    ansi: "ANSI/SCTE 77 Tier 5",
    warning: null,
  },
  {
    tier: "Tier 8",
    load: "5,000 lbs (2.5 tons)",
    condition: "Pedestrian and light vehicle",
    examples: "Sidewalks, bike paths, parking lot pedestrian areas, landscaped strips",
    ansi: "ANSI/SCTE 77 Tier 8",
    warning: null,
  },
  {
    tier: "Tier 15",
    load: "22,500 lbs (11.25 tons)",
    condition: "Driveway and slow-moving vehicle",
    examples: "Private driveways, parking structures, alleys, airport aprons, residential streets with low speed",
    ansi: "ANSI/SCTE 77 Tier 15",
    warning: "Do not use in public roadways or DOT right-of-way without confirming Tier 15 is acceptable.",
  },
  {
    tier: "Tier 22",
    load: "33,750 lbs (16.9 tons) — H-20 equiv.",
    condition: "Roadway and highway",
    examples: "Public roads, state highways, DOT right-of-way, intersections, bus lanes, industrial drives",
    ansi: "ANSI/SCTE 77 Tier 22",
    warning: "Most DOT projects require Tier 22. Confirm with state DOT spec or engineer of record.",
  },
];

const comparisonData = [
  ["Property", "Polymer Concrete", "Gray Iron", "Precast Concrete"],
  ["Corrosion resistance", "Excellent — no rust, no oxidation", "Poor — rusts in wet or salty environments", "Fair — carbonation over time"],
  ["Weight vs. precast", "30–50% lighter", "Lighter (but corrodes)", "Baseline"],
  ["Electrical conductivity", "Non-conductive", "Conductive — galvanic risk", "Non-conductive"],
  ["Frost resistance", "Excellent — does not absorb water", "Fair", "Fair — susceptible to spalling"],
  ["Dimensional precision", "Tight — molded to tolerance", "Good", "Variable — casting tolerance"],
  ["Cover markings", "Permanent molded — any logo", "Molded or painted", "Limited — typically stamped"],
  ["Custom sizes", "Yes — tooling required", "Yes — expensive tooling", "Yes — form required"],
  ["Made in USA", "Yes (our products)", "Varies — much imported", "Varies by supplier"],
  ["BABA/Buy America", "Yes (our products)", "Verify by source", "Verify by source"],
  ["Typical service life", "50+ years in normal service", "20–30 years (corrosion)", "40–60 years"],
];

const crossRefs = [
  { our: "AP1012BA12", quazite: "PX1012BA12", armorcast: "—", christy: "G05-B612", notes: "10×12×12 open bottom" },
  { our: "AP1730BA24", quazite: "PX1730BA24", armorcast: "AG1730BA24J", christy: "—", notes: "17×30×24 open bottom" },
  { our: "AP2436BA24", quazite: "PX2436BA24", armorcast: "AG2436BA24J", christy: "—", notes: "24×36×24 open bottom" },
  { our: "AP2436BA36", quazite: "PX2436BA36", armorcast: "AG2436BA36J", christy: "—", notes: "24×36×36 deep" },
  { our: "AP3648BA24", quazite: "PX3648BA24", armorcast: "—", christy: "—", notes: "36×48×24 open bottom" },
  { our: "WB1012BA12", quazite: "PX1012BB12", armorcast: "—", christy: "W10-12", notes: "10×12×12 solid bottom" },
];

export default function ResourcesPage() {
  return (
    <div style={{ padding: "2.5rem 0 4rem" }}>
      <div className="container-page">
        <h1 style={{ fontSize: "1.625rem", marginBottom: "0.375rem" }}>Specifier Resources</h1>
        <p style={{ color: "var(--color-ink-3)", marginBottom: "3rem", fontSize: "0.9375rem" }}>
          Technical references for engineers, contractors, and procurement teams.
        </p>

        {/* Quick nav */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem", marginBottom: "3rem" }}>
          {[
            { href: "#load-rating", label: "Load Rating Guide" },
            { href: "#polymer-comparison", label: "Material Comparison" },
            { href: "#cross-reference", label: "Cross-Reference Table" },
            { href: "#installation", label: "Installation Guide" },
            { href: "#specification-language", label: "Spec Language" },
          ].map((l) => (
            <a key={l.href} href={l.href} className="btn btn-secondary btn-sm">
              {l.label}
            </a>
          ))}
        </div>

        {/* Load rating guide */}
        <section id="load-rating" style={{ marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Load Rating Guide</h2>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem", marginBottom: "1.5rem", maxWidth: "680px" }}>
            ANSI/SCTE 77 defines load tiers based on the traffic exposure of the installation site.
            Specifying too low is a safety liability. Specifying too high increases cost unnecessarily.
            When in doubt, specify the next tier up and consult the engineer of record.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
            {loadTiers.map((t) => (
              <div
                key={t.tier}
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "6px",
                  padding: "1.25rem 1.5rem",
                  background: "var(--color-white)",
                }}
              >
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                  <div style={{ fontWeight: 700, fontSize: "1.0625rem", color: "var(--color-accent)", minWidth: "70px" }}>
                    {t.tier}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: "0.125rem" }}>{t.condition}</div>
                    <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", fontFamily: "monospace" }}>{t.ansi} &mdash; {t.load}</div>
                  </div>
                </div>
                <div style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", marginBottom: t.warning ? "0.75rem" : 0 }}>
                  <strong>Typical use:</strong> {t.examples}
                </div>
                {t.warning && (
                  <div style={{ fontSize: "0.8125rem", color: "var(--color-warning)", background: "var(--color-warning-bg)", border: "1px solid #fde68a", borderRadius: "4px", padding: "0.5rem 0.75rem" }}>
                    ⚠ {t.warning}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div
            style={{
              padding: "1.25rem",
              background: "var(--color-surface)",
              border: "1px solid var(--color-border-2)",
              borderRadius: "6px",
              fontSize: "0.875rem",
              color: "var(--color-ink-2)",
              lineHeight: "1.65",
            }}
          >
            <strong>DOT Note:</strong> Most state DOT specifications default to Tier 22 for any installation in or adjacent to a public road,
            regardless of expected vehicle frequency. Always verify with the project specification and DOT-approved products list before specifying.
            All our Tier 22 products are H-20 equivalent and include test reports on request.
          </div>
        </section>

        {/* Material comparison */}
        <section id="polymer-comparison" style={{ marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Material Comparison: Polymer Concrete vs. Alternatives</h2>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem", marginBottom: "1.5rem", maxWidth: "680px" }}>
            Engineers and municipalities often evaluate polymer concrete against gray iron (ductile iron) and precast concrete.
            Each has legitimate use cases; the comparison below is intended to help with spec decisions, not to dismiss alternatives.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ fontSize: "0.875rem", minWidth: "680px" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
                  {comparisonData[0].map((h, i) => (
                    <th
                      key={i}
                      style={{
                        padding: "0.625rem 1rem 0.625rem 0",
                        background: i === 1 ? "var(--color-accent-light)" : "transparent",
                        paddingLeft: i === 1 ? "0.75rem" : 0,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonData.slice(1).map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--color-border-2)" }}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        style={{
                          padding: "0.5rem 1rem 0.5rem 0",
                          fontWeight: j === 0 ? 600 : 400,
                          color: j === 0 ? "var(--color-ink)" : "var(--color-ink-2)",
                          background: j === 1 ? "rgba(239,246,255,0.5)" : "transparent",
                          paddingLeft: j === 1 ? "0.75rem" : 0,
                          fontSize: j === 0 ? "0.875rem" : "0.8125rem",
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cross-reference */}
        <section id="cross-reference" style={{ marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Cross-Reference Table</h2>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem", marginBottom: "0.875rem", maxWidth: "680px" }}>
            Common equivalents for Quazite (Hubbell), Armorcast, and Christy Concrete products.
            Verify dimensions before ordering — slight wall thickness differences may affect fit.
          </p>
          <p style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
            Have a part number not listed here?{" "}
            <Link href="/quote" style={{ color: "var(--color-accent)" }}>Submit a quote request</Link>
            {" "}and we will identify the equivalent.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table style={{ fontSize: "0.875rem", minWidth: "640px" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
                  {["Our Part Number", "Quazite / Hubbell", "Armorcast / Hubbell", "Christy", "Notes"].map((h) => (
                    <th key={h} style={{ padding: "0.5rem 1rem 0.5rem 0" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {crossRefs.map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid var(--color-border-2)" }}>
                    <td style={{ padding: "0.5rem 1rem 0.5rem 0" }}>
                      <Link href={`/products/${row.our.toLowerCase()}`} style={{ fontFamily: "monospace", fontSize: "0.8125rem", color: "var(--color-accent)", fontWeight: 600 }}>
                        {row.our}
                      </Link>
                    </td>
                    <td style={{ padding: "0.5rem 1rem", fontFamily: "monospace", fontSize: "0.8125rem" }}>{row.quazite}</td>
                    <td style={{ padding: "0.5rem 1rem", fontFamily: "monospace", fontSize: "0.8125rem" }}>{row.armorcast}</td>
                    <td style={{ padding: "0.5rem 1rem", fontFamily: "monospace", fontSize: "0.8125rem" }}>{row.christy}</td>
                    <td style={{ padding: "0.5rem 0", color: "var(--color-ink-3)", fontSize: "0.8125rem" }}>{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Installation guide */}
        <section id="installation" style={{ marginBottom: "4rem" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Installation Guide (Summary)</h2>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem", marginBottom: "1.5rem", maxWidth: "680px" }}>
            Key field requirements for polymer concrete enclosures. Download the full installation instructions PDF from any product page.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.25rem" }}>
            {[
              {
                title: "Excavation",
                steps: [
                  "Excavate 12\" larger than outside box dimensions on all sides",
                  "Depth: outside box depth + 6\" minimum for stone base",
                  "Verify utility clearances before excavating",
                  "Slope excavation walls per soil conditions and OSHA requirements",
                ],
              },
              {
                title: "Base Preparation",
                steps: [
                  "Place minimum 6\" compacted crushed stone base (¾\" clean stone)",
                  "Level stone base before box placement",
                  "Do not place on unstable or organic soil without engineer review",
                  "Dewater excavation before placement",
                ],
              },
              {
                title: "Box Placement",
                steps: [
                  "Set box to final grade elevation — account for cover height",
                  "Boxes up to 100 lbs: 2-person lift",
                  "185–310 lb boxes: mini-excavator or vacuum excavation truck rigging",
                  "Verify plumb, level, and orientation before backfill",
                ],
              },
              {
                title: "Concrete Collar (when required)",
                steps: [
                  "Required for any roadway or DOT installation",
                  "Typically 6\" thick, flush with pavement surface",
                  "Use 3,000 PSI minimum concrete",
                  "Consult project civil drawings for collar dimensions",
                ],
              },
              {
                title: "Backfill",
                steps: [
                  "Backfill with compacted stone or select fill",
                  "Compact in 6\" lifts",
                  "Do not use expansive clay or organic material",
                  "Avoid heavy compaction equipment directly adjacent to box until collar is placed",
                ],
              },
              {
                title: "Conduit Entry",
                steps: [
                  "Pre-formed mouseholes or field-cut entries acceptable",
                  "Seal conduit entries with duct seal compound after wire installation",
                  "Avoid oversized openings that allow soil intrusion",
                  "Consult conduit manufacturer for sweep radius requirements inside box",
                ],
              },
            ].map((section) => (
              <div key={section.title} style={{ border: "1px solid var(--color-border)", borderRadius: "6px", padding: "1.25rem" }}>
                <div style={{ fontWeight: 700, marginBottom: "0.875rem", fontSize: "0.9375rem" }}>{section.title}</div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                  {section.steps.map((s, i) => (
                    <li key={i} style={{ fontSize: "0.8125rem", color: "var(--color-ink-2)", display: "flex", gap: "0.5rem" }}>
                      <span style={{ color: "var(--color-ink-3)", flexShrink: 0 }}>{i + 1}.</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <Link href="/quote?submittalsRequired=true" className="btn btn-secondary">
              Request Full Installation Instructions PDF
            </Link>
          </div>
        </section>

        {/* Spec language */}
        <section id="specification-language" style={{ marginBottom: "3rem" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Sample Specification Language</h2>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem", marginBottom: "1.5rem", maxWidth: "680px" }}>
            Ready-to-use language for project specifications and submittals. Modify as needed for your project.
            Not a substitute for engineering review.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[
              {
                title: "Standard Polymer Concrete Pull Box",
                language: `Underground enclosures shall be polymer concrete construction, conforming to ANSI/SCTE 77, [Tier 15 / Tier 22] minimum load rating. Enclosures shall be open bottom, inside dimensions [17"×30"×24" minimum / as shown on drawings], cover marking [FIBER OPTIC / COMMUNICATIONS / as specified], cover bolt type [penta / security penta]. Enclosures shall be manufactured in the United States. Acceptable product: Bassek Enclosures [AP1730BA24 / AP2436BA24] or approved equal.`,
              },
              {
                title: "BABA / Buy America Compliance Language",
                language: `All underground enclosures supplied under this contract shall be manufactured in the United States and shall comply with the Build America, Buy America Act (BABA) requirements as specified in the Infrastructure Investment and Jobs Act (P.L. 117-58). Manufacturer shall provide a written certification of domestic manufacture upon request. Bassek Enclosures products are manufactured in the United States and BABA-compliant documentation is available with order.`,
              },
              {
                title: "DOT Traffic Signal Pull Box",
                language: `Traffic signal pull boxes shall be polymer concrete construction, ANSI/SCTE 77 Tier 22 (H-20 equivalent) minimum load rating. Inside dimensions shall be [17"×30"×24" / 24"×36"×24"] minimum or as shown on drawings. Cover shall be marked "TRAFFIC SIGNAL" with security penta bolt, flush with surrounding pavement. Concrete collar required for all in-roadway installations. Enclosures shall be manufactured in the United States. Refer to manufacturer installation instructions. Acceptable product: Bassek Enclosures [TS1730BA24 / TS2436BA24] or approved equal.`,
              },
            ].map((item) => (
              <div key={item.title} style={{ border: "1px solid var(--color-border)", borderRadius: "6px", padding: "1.25rem 1.5rem" }}>
                <div style={{ fontWeight: 600, marginBottom: "0.75rem" }}>{item.title}</div>
                <pre
                  style={{
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border-2)",
                    borderRadius: "4px",
                    padding: "1rem",
                    fontSize: "0.8125rem",
                    color: "var(--color-ink-2)",
                    whiteSpace: "pre-wrap",
                    fontFamily: "inherit",
                    lineHeight: "1.65",
                    margin: 0,
                  }}
                >
                  {item.language}
                </pre>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div style={{ padding: "1.75rem", background: "var(--color-accent-light)", border: "1px solid #bfdbfe", borderRadius: "8px" }}>
          <div style={{ fontWeight: 700, fontSize: "1.0625rem", marginBottom: "0.375rem" }}>
            Need a complete submittal package?
          </div>
          <p style={{ fontSize: "0.9375rem", color: "var(--color-ink-2)", marginBottom: "1.25rem" }}>
            Request a quote and specify that you need submittals. We provide cut sheets, drawings, load test reports, compliance letters, and installation detail in one package.
          </p>
          <div style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap" }}>
            <Link href="/quote?submittalsRequired=true" className="btn btn-primary">
              Request Submittal Package →
            </Link>
            <Link href="/specify" className="btn btn-secondary">
              Use Product Selector
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
