import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { products, getProductBySlug } from "@/data/products";
import {
  applicationLabel,
  familyLabel,
  loadTierLabel,
  loadTierDescription,
  formatDimensions,
} from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return {
    title: `${product.name} | ${product.partNumber}`,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = products.filter(
    (p) => product.relatedProducts.includes(p.slug) && p.slug !== slug
  );

  return (
    <div style={{ padding: "2rem 0 4rem" }}>
      <div className="container-page">
        {/* Breadcrumb */}
        <nav style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", marginBottom: "1.75rem", display: "flex", gap: "0.375rem", alignItems: "center" }}>
          <Link href="/" style={{ color: "var(--color-ink-3)" }}>Home</Link>
          <span>/</span>
          <Link href="/products" style={{ color: "var(--color-ink-3)" }}>Products</Link>
          <span>/</span>
          <span style={{ color: "var(--color-ink)" }}>{product.name}</span>
        </nav>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "3rem", alignItems: "start" }}>
          {/* Main content */}
          <div>
            {/* Header */}
            <div style={{ marginBottom: "2rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.875rem" }}>
                <span className="tag tag-gray">{familyLabel(product.family)}</span>
                {product.compliance.madeInUSA && <span className="tag tag-green">Made in USA</span>}
                {product.compliance.baba && <span className="tag tag-green">BABA Compliant</span>}
                {product.compliance.buyAmerica && <span className="tag tag-green">Buy America</span>}
                {product.compliance.ansiScte77 && <span className="tag tag-blue">ANSI/SCTE 77</span>}
              </div>
              <h1 style={{ fontSize: "1.875rem", marginBottom: "0.375rem" }}>{product.name}</h1>
              <div style={{ fontFamily: "monospace", fontSize: "0.9375rem", color: "var(--color-ink-3)", marginBottom: "1rem" }}>
                Part Number: {product.partNumber}
              </div>
              <p style={{ fontSize: "1rem", color: "var(--color-ink-2)", lineHeight: "1.7", maxWidth: "600px" }}>
                {product.description}
              </p>
            </div>

            {/* Specs table */}
            <div style={{ marginBottom: "2.5rem" }}>
              <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                Specifications
              </h2>
              <table style={{ fontSize: "0.9rem" }}>
                <tbody>
                  {[
                    ["Part Number", <span key="pn" style={{ fontFamily: "monospace" }}>{product.partNumber}</span>],
                    ["Inside Dimensions", formatDimensions(product.dimensions.insideLength, product.dimensions.insideWidth, product.dimensions.insideDepth)],
                    ...(product.dimensions.outsideLength ? [["Outside Dimensions", formatDimensions(product.dimensions.outsideLength!, product.dimensions.outsideWidth!, product.dimensions.outsideDepth!)]] : []),
                    ["Material", product.material],
                    ["Color", product.color],
                    ["Weight", `${product.weight} lbs`],
                    ["Bottom Type", product.bottomType.charAt(0).toUpperCase() + product.bottomType.slice(1)],
                    ["Load Ratings Available", product.loadTiers.map(loadTierLabel).join(", ")],
                    ["Standards", product.compliance.standards.join(", ")],
                    ["Lead Time", leadTimeLabel(product.leadTimeClass)],
                    ["Freight Class", product.freightClass],
                    ["Pallet Quantity", `${product.palletQuantity} units`],
                  ].map(([label, value], i) => (
                    <tr key={i} style={{ borderBottom: "1px solid var(--color-border-2)" }}>
                      <td style={{ padding: "0.625rem 1.5rem 0.625rem 0", fontWeight: 500, color: "var(--color-ink-3)", whiteSpace: "nowrap", width: "200px" }}>
                        {label}
                      </td>
                      <td style={{ padding: "0.625rem 0", color: "var(--color-ink)" }}>
                        {value as React.ReactNode}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Load tiers detail */}
            <div style={{ marginBottom: "2.5rem" }}>
              <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                Load Ratings
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {product.loadTiers.map((tier) => (
                  <div
                    key={tier}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "1rem",
                      padding: "0.875rem 1rem",
                      background: "var(--color-surface)",
                      borderRadius: "4px",
                      border: "1px solid var(--color-border-2)",
                    }}
                  >
                    <span style={{ fontWeight: 700, fontFamily: "monospace", color: "var(--color-accent)", whiteSpace: "nowrap", minWidth: "60px" }}>
                      {loadTierLabel(tier)}
                    </span>
                    <span style={{ fontSize: "0.875rem", color: "var(--color-ink-2)" }}>
                      {loadTierDescription(tier)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cover options */}
            {product.coverOptions.length > 0 && (
              <div style={{ marginBottom: "2.5rem" }}>
                <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                  Cover Options
                </h2>
                {product.coverOptions.map((cov) => (
                  <div
                    key={cov.id}
                    style={{
                      padding: "1.125rem 1.25rem",
                      border: "1px solid var(--color-border)",
                      borderRadius: "6px",
                      marginBottom: "0.875rem",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.75rem" }}>
                      <div style={{ fontWeight: 600 }}>
                        {loadTierLabel(cov.loadTier)} Cover &mdash; {cov.coverType.replace(/-/g, " ")}
                      </div>
                      <span style={{ fontFamily: "monospace", fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>
                        Suffix: -{cov.partSuffix}
                      </span>
                    </div>
                    <div style={{ marginBottom: "0.625rem" }}>
                      <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-ink-3)", marginRight: "0.5rem" }}>Markings:</span>
                      <span style={{ fontSize: "0.875rem" }}>{cov.markings.join(", ")}</span>
                    </div>
                    <div>
                      <span style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-ink-3)", marginRight: "0.5rem" }}>Bolt options:</span>
                      <span style={{ fontSize: "0.875rem" }}>{cov.boltOptions.map(boltLabel).join(", ")}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Accessories */}
            {product.accessories.length > 0 && (
              <div style={{ marginBottom: "2.5rem" }}>
                <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                  Compatible Accessories
                </h2>
                <table style={{ fontSize: "0.875rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
                      <th style={{ padding: "0.5rem 1rem 0.5rem 0" }}>Item</th>
                      <th style={{ padding: "0.5rem 1rem" }}>Part Number</th>
                      <th style={{ padding: "0.5rem 0" }}>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.accessories.map((acc) => (
                      <tr key={acc.id} style={{ borderBottom: "1px solid var(--color-border-2)" }}>
                        <td style={{ padding: "0.5rem 1rem 0.5rem 0", fontWeight: 500 }}>{acc.name}</td>
                        <td style={{ padding: "0.5rem 1rem", fontFamily: "monospace", fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>{acc.partNumber}</td>
                        <td style={{ padding: "0.5rem 0", color: "var(--color-ink-2)" }}>{acc.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Key features */}
            <div style={{ marginBottom: "2.5rem" }}>
              <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                Key Features
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {product.keyFeatures.map((f, i) => (
                  <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", fontSize: "0.9375rem" }}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: "0.25rem", flexShrink: 0 }}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Installation notes */}
            <div style={{ marginBottom: "2.5rem" }}>
              <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                Installation Notes
              </h2>
              <div style={{ background: "var(--color-warning-bg)", border: "1px solid #fde68a", borderRadius: "6px", padding: "1.25rem" }}>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  {product.installationNotes.map((note, i) => (
                    <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", fontSize: "0.875rem", color: "var(--color-ink-2)" }}>
                      <span style={{ color: "var(--color-warning)", marginTop: "0.1rem", flexShrink: 0 }}>▸</span>
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Cross references */}
            {product.crossReferences.length > 0 && (
              <div style={{ marginBottom: "2.5rem" }}>
                <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                  Cross-Reference / Replacements
                </h2>
                <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1rem" }}>
                  This product is a direct replacement or equivalent for the following:
                </p>
                <table style={{ fontSize: "0.875rem" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--color-border)" }}>
                      <th style={{ padding: "0.5rem 1rem 0.5rem 0" }}>Manufacturer</th>
                      <th style={{ padding: "0.5rem 1rem" }}>Part Number</th>
                      <th style={{ padding: "0.5rem 0" }}>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.crossReferences.map((cr, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid var(--color-border-2)" }}>
                        <td style={{ padding: "0.5rem 1rem 0.5rem 0", fontWeight: 500 }}>{cr.manufacturer}</td>
                        <td style={{ padding: "0.5rem 1rem", fontFamily: "monospace", fontSize: "0.8125rem" }}>{cr.partNumber}</td>
                        <td style={{ padding: "0.5rem 0", color: "var(--color-ink-3)", fontSize: "0.8125rem" }}>{cr.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Downloads */}
            <div style={{ marginBottom: "2.5rem" }}>
              <h2 style={{ fontSize: "1.125rem", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
                Downloads
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {[...product.drawings, ...product.documents].map((file, i) => (
                  <a
                    key={i}
                    href={file.url}
                    download
                    className="download-link"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      padding: "0.75rem 1rem",
                      border: "1px solid var(--color-border)",
                      borderRadius: "4px",
                      background: "var(--color-white)",
                      textDecoration: "none",
                      color: "var(--color-ink)",
                      fontSize: "0.9rem",
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    <span style={{ flex: 1 }}>{file.label}</span>
                    {"format" in file && (
                      <span className="tag tag-gray">{file.format}</span>
                    )}
                    {"type" in file && (
                      <span className="tag tag-gray" style={{ textTransform: "capitalize" }}>
                        {(file as { type: string }).type.replace(/-/g, " ")}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside style={{ position: "sticky", top: "80px" }}>
            {/* Quote CTA */}
            <div style={{ padding: "1.5rem", border: "1px solid var(--color-border)", borderRadius: "8px", marginBottom: "1rem" }}>
              <div style={{ fontWeight: 700, fontSize: "1.0625rem", marginBottom: "0.5rem" }}>
                Ready to quote?
              </div>
              <p style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", lineHeight: "1.6", marginBottom: "1.25rem" }}>
                Submit a quote request with quantity, ship-to ZIP, and any project details. We respond with a structured quote — not a generic acknowledgment.
              </p>
              <Link
                href={`/quote?product=${product.partNumber}&name=${encodeURIComponent(product.name)}`}
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center", display: "flex" }}
              >
                Request Quote for {product.partNumber}
              </Link>
              <div style={{ marginTop: "1rem", fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>
                Or email:{" "}
                <a href={`mailto:quotes@bassek.com?subject=Quote: ${product.partNumber}`} style={{ color: "var(--color-accent)" }}>
                  quotes@bassek.com
                </a>
              </div>
            </div>

            {/* Quick facts */}
            <div style={{ padding: "1.25rem", background: "var(--color-surface)", border: "1px solid var(--color-border-2)", borderRadius: "6px", marginBottom: "1rem" }}>
              <div style={{ fontWeight: 600, marginBottom: "0.875rem", fontSize: "0.875rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-ink-3)" }}>
                Quick Facts
              </div>
              {[
                ["Part Number", product.partNumber],
                ["Inside Dims", formatDimensions(product.dimensions.insideLength, product.dimensions.insideWidth, product.dimensions.insideDepth)],
                ["Weight", `${product.weight} lbs`],
                ["Max Load", product.loadTiers.map(loadTierLabel).join(", ")],
                ["Lead Time", leadTimeLabel(product.leadTimeClass)],
                ["Pallet Qty", `${product.palletQuantity}`],
              ].map(([label, value]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", padding: "0.375rem 0", borderBottom: "1px solid var(--color-border-2)", fontSize: "0.875rem" }}>
                  <span style={{ color: "var(--color-ink-3)" }}>{label}</span>
                  <span style={{ fontWeight: 500, fontFamily: label === "Part Number" || label === "Inside Dims" ? "monospace" : "inherit", textAlign: "right" }}>
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {/* Compliance */}
            <div style={{ padding: "1.25rem", background: "var(--color-success-bg)", border: "1px solid #bbf7d0", borderRadius: "6px", marginBottom: "1rem" }}>
              <div style={{ fontWeight: 600, marginBottom: "0.75rem", fontSize: "0.875rem", color: "var(--color-success)" }}>
                Compliance &amp; Certifications
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                {product.compliance.standards.map((s) => (
                  <div key={s} style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {s}
                  </div>
                ))}
                {product.compliance.madeInUSA && (
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Made in USA
                  </div>
                )}
                {product.compliance.baba && (
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Build America, Buy America (BABA)
                  </div>
                )}
                {product.compliance.buyAmerica && (
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.8125rem" }}>
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-success)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Buy America (Federal Highway)
                  </div>
                )}
              </div>
            </div>

            {/* Applications */}
            <div style={{ padding: "1.25rem", border: "1px solid var(--color-border-2)", borderRadius: "6px" }}>
              <div style={{ fontWeight: 600, marginBottom: "0.75rem", fontSize: "0.875rem", color: "var(--color-ink-3)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                Applications
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem" }}>
                {product.applications.map((app) => (
                  <Link key={app} href={`/products?app=${app}`} style={{ textDecoration: "none" }}>
                    <span className="tag tag-gray" style={{ cursor: "pointer" }}>
                      {applicationLabel(app)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: "3.5rem", paddingTop: "2.5rem", borderTop: "1px solid var(--color-border-2)" }}>
            <h2 style={{ fontSize: "1.25rem", marginBottom: "1.25rem" }}>Related Products</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
              {relatedProducts.map((rp) => (
                <Link key={rp.id} href={`/products/${rp.slug}`} style={{ textDecoration: "none" }}>
                  <div className="card card-hover" style={{ padding: "1.25rem" }}>
                    <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>{rp.name}</div>
                    <div style={{ fontFamily: "monospace", fontSize: "0.8125rem", color: "var(--color-ink-3)", marginBottom: "0.625rem" }}>
                      {rp.partNumber}
                    </div>
                    <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-2)" }}>
                      {formatDimensions(rp.dimensions.insideLength, rp.dimensions.insideWidth, rp.dimensions.insideDepth)}
                      {" · "}
                      {rp.weight} lbs
                      {" · "}
                      {rp.loadTiers.map(loadTierLabel).join(", ")}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function leadTimeLabel(lc: string): string {
  const map: Record<string, string> = {
    stock: "In Stock",
    "1-2-weeks": "1–2 Weeks",
    "3-4-weeks": "3–4 Weeks",
    custom: "Custom",
  };
  return map[lc] ?? lc;
}

function boltLabel(bolt: string): string {
  const map: Record<string, string> = {
    none: "No bolt",
    "standard-hex": "Standard hex",
    penta: "Penta bolt",
    "security-penta": "Security penta",
    "tamper-resistant": "Tamper-resistant",
  };
  return map[bolt] ?? bolt;
}
