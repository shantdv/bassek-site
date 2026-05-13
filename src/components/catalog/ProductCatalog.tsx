"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import { applicationLabel, familyLabel, loadTierLabel, formatDimensions } from "@/lib/utils";
import type { Application, ProductFamily, LoadTier } from "@/types/product";

const ALL_APPLICATIONS: Application[] = [
  "fiber-telecom",
  "electric-utility",
  "water-metering",
  "traffic-signal",
  "municipal-dot",
  "industrial",
  "broadband",
  "campus-commercial",
];

const ALL_FAMILIES: ProductFamily[] = [
  "pull-box",
  "handhole",
  "vault",
  "meter-box",
  "splice-box",
  "cover",
];

const ALL_TIERS: LoadTier[] = ["tier-5", "tier-8", "tier-15", "tier-22", "h20"];

export default function ProductCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [selectedApp, setSelectedApp] = useState<string>(searchParams.get("app") || "");
  const [selectedFamily, setSelectedFamily] = useState<string>(searchParams.get("family") || "");
  const [selectedTier, setSelectedTier] = useState<string>("");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (selectedApp && !p.applications.includes(selectedApp as Application)) return false;
      if (selectedFamily && p.family !== selectedFamily) return false;
      if (selectedTier && !p.loadTiers.includes(selectedTier as LoadTier)) return false;
      if (search) {
        const q = search.toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !p.partNumber.toLowerCase().includes(q) &&
          !p.description.toLowerCase().includes(q) &&
          !p.crossReferences.some(
            (cr) =>
              cr.partNumber.toLowerCase().includes(q) ||
              cr.manufacturer.toLowerCase().includes(q)
          )
        )
          return false;
      }
      return true;
    });
  }, [selectedApp, selectedFamily, selectedTier, search]);

  function resetFilters() {
    setSelectedApp("");
    setSelectedFamily("");
    setSelectedTier("");
    setSearch("");
    router.push("/products");
  }

  const hasFilters = selectedApp || selectedFamily || selectedTier || search;

  return (
    <div>
      {/* Filters bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "0.75rem",
          alignItems: "flex-end",
          marginBottom: "1.5rem",
          padding: "1.25rem 1.5rem",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "6px",
        }}
      >
        {/* Search */}
        <div style={{ flex: "1 1 200px" }}>
          <label className="label">Search</label>
          <input
            type="text"
            className="input"
            placeholder="Part number, size, keyword, or competitor SKU…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Application */}
        <div style={{ flex: "1 1 180px" }}>
          <label className="label">Application</label>
          <select
            className="input select"
            value={selectedApp}
            onChange={(e) => setSelectedApp(e.target.value)}
          >
            <option value="">All Applications</option>
            {ALL_APPLICATIONS.map((a) => (
              <option key={a} value={a}>
                {applicationLabel(a)}
              </option>
            ))}
          </select>
        </div>

        {/* Family */}
        <div style={{ flex: "1 1 160px" }}>
          <label className="label">Product Type</label>
          <select
            className="input select"
            value={selectedFamily}
            onChange={(e) => setSelectedFamily(e.target.value)}
          >
            <option value="">All Types</option>
            {ALL_FAMILIES.map((f) => (
              <option key={f} value={f}>
                {familyLabel(f)}
              </option>
            ))}
          </select>
        </div>

        {/* Load tier */}
        <div style={{ flex: "1 1 150px" }}>
          <label className="label">Load Rating</label>
          <select
            className="input select"
            value={selectedTier}
            onChange={(e) => setSelectedTier(e.target.value)}
          >
            <option value="">All Tiers</option>
            {ALL_TIERS.map((t) => (
              <option key={t} value={t}>
                {loadTierLabel(t)}
              </option>
            ))}
          </select>
        </div>

        {hasFilters && (
          <div style={{ paddingBottom: "1px" }}>
            <button className="btn btn-ghost btn-sm" onClick={resetFilters}>
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Results header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <div style={{ fontSize: "0.875rem", color: "var(--color-ink-3)" }}>
          {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          {hasFilters ? " matching filters" : ""}
        </div>
        <Link href="/specify" className="btn btn-primary btn-sm">
          Not sure? Use selector →
        </Link>
      </div>

      {/* Active filter tags */}
      {hasFilters && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.25rem" }}>
          {selectedApp && (
            <span className="tag tag-blue">
              {applicationLabel(selectedApp as Application)}
              <button
                onClick={() => setSelectedApp("")}
                style={{ marginLeft: "0.375rem", background: "none", border: "none", cursor: "pointer", lineHeight: 1, color: "inherit" }}
              >
                ×
              </button>
            </span>
          )}
          {selectedFamily && (
            <span className="tag tag-blue">
              {familyLabel(selectedFamily as ProductFamily)}
              <button
                onClick={() => setSelectedFamily("")}
                style={{ marginLeft: "0.375rem", background: "none", border: "none", cursor: "pointer", lineHeight: 1, color: "inherit" }}
              >
                ×
              </button>
            </span>
          )}
          {selectedTier && (
            <span className="tag tag-blue">
              {loadTierLabel(selectedTier as LoadTier)}
              <button
                onClick={() => setSelectedTier("")}
                style={{ marginLeft: "0.375rem", background: "none", border: "none", cursor: "pointer", lineHeight: 1, color: "inherit" }}
              >
                ×
              </button>
            </span>
          )}
          {search && (
            <span className="tag tag-gray">
              &ldquo;{search}&rdquo;
              <button
                onClick={() => setSearch("")}
                style={{ marginLeft: "0.375rem", background: "none", border: "none", cursor: "pointer", lineHeight: 1, color: "inherit" }}
              >
                ×
              </button>
            </span>
          )}
        </div>
      )}

      {/* Product grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "4rem 0", color: "var(--color-ink-3)" }}>
          <p style={{ fontSize: "1rem", marginBottom: "0.75rem" }}>No products match these filters.</p>
          <button className="btn btn-secondary" onClick={resetFilters}>
            Clear filters
          </button>
          <p style={{ marginTop: "1.25rem", fontSize: "0.875rem" }}>
            Or{" "}
            <Link href="/quote" style={{ color: "var(--color-accent)" }}>
              submit a quote request
            </Link>{" "}
            describing what you need — we may have a custom or unlisted option.
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }}>
          {filtered.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`} style={{ textDecoration: "none" }}>
              <div className="card card-hover" style={{ padding: "1.5rem", height: "100%", display: "flex", flexDirection: "column" }}>
                {/* Header */}
                <div style={{ marginBottom: "0.875rem" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.25rem" }}>
                    <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--color-ink)", lineHeight: 1.3 }}>
                      {product.name}
                    </div>
                    <LeadTimeBadge lc={product.leadTimeClass} />
                  </div>
                  <div style={{ fontFamily: "monospace", fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>
                    {product.partNumber}
                  </div>
                </div>

                {/* Dimensions + weight */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.5rem 1rem",
                    padding: "0.875rem",
                    background: "var(--color-surface)",
                    borderRadius: "4px",
                    marginBottom: "0.875rem",
                    fontSize: "0.8125rem",
                  }}
                >
                  <div>
                    <div style={{ color: "var(--color-ink-3)", marginBottom: "0.125rem" }}>Inside dims</div>
                    <div style={{ fontWeight: 600, fontFamily: "monospace" }}>
                      {formatDimensions(
                        product.dimensions.insideLength,
                        product.dimensions.insideWidth,
                        product.dimensions.insideDepth
                      )}
                    </div>
                  </div>
                  <div>
                    <div style={{ color: "var(--color-ink-3)", marginBottom: "0.125rem" }}>Weight</div>
                    <div style={{ fontWeight: 600 }}>{product.weight} lbs</div>
                  </div>
                  <div>
                    <div style={{ color: "var(--color-ink-3)", marginBottom: "0.125rem" }}>Load rating</div>
                    <div style={{ fontWeight: 600 }}>
                      {product.loadTiers.map(loadTierLabel).join(", ")}
                    </div>
                  </div>
                  <div>
                    <div style={{ color: "var(--color-ink-3)", marginBottom: "0.125rem" }}>Bottom</div>
                    <div style={{ fontWeight: 600, textTransform: "capitalize" }}>{product.bottomType}</div>
                  </div>
                </div>

                {/* Application tags */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.375rem", marginBottom: "auto" }}>
                  {product.applications.slice(0, 4).map((app) => (
                    <span key={app} className="tag tag-gray">
                      {applicationLabel(app)}
                    </span>
                  ))}
                </div>

                {/* Compliance + CTA */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "1.125rem", paddingTop: "0.875rem", borderTop: "1px solid var(--color-border-2)" }}>
                  <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
                    {product.compliance.madeInUSA && <span className="tag tag-green">USA</span>}
                    {product.compliance.baba && <span className="tag tag-green">BABA</span>}
                    {product.compliance.ansiScte77 && <span className="tag tag-blue">SCTE 77</span>}
                  </div>
                  <span style={{ fontSize: "0.8125rem", color: "var(--color-accent)", fontWeight: 500 }}>
                    View specs →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Bottom CTA */}
      {filtered.length > 0 && (
        <div
          style={{
            marginTop: "2.5rem",
            padding: "1.5rem",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "6px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div>
            <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>Need a custom size, special marking, or bulk pricing?</div>
            <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)" }}>
              Submit a quote request with project details. We respond with a clean, structured quote — not a generic form confirmation.
            </p>
          </div>
          <Link href="/quote" className="btn btn-primary">
            Request Quote
          </Link>
        </div>
      )}
    </div>
  );
}

function LeadTimeBadge({ lc }: { lc: string }) {
  const map: Record<string, { label: string; className: string }> = {
    stock: { label: "In Stock", className: "tag tag-green" },
    "1-2-weeks": { label: "1–2 Weeks", className: "tag tag-amber" },
    "3-4-weeks": { label: "3–4 Weeks", className: "tag tag-amber" },
    custom: { label: "Custom Lead Time", className: "tag tag-gray" },
  };
  const badge = map[lc] ?? { label: lc, className: "tag tag-gray" };
  return <span className={badge.className}>{badge.label}</span>;
}
