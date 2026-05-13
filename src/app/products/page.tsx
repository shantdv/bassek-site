import type { Metadata } from "next";
import { Suspense } from "react";
import ProductCatalog from "@/components/catalog/ProductCatalog";

export const metadata: Metadata = {
  title: "Product Catalog — Polymer Concrete Enclosures",
  description:
    "Browse polymer concrete pull boxes, handholes, vaults, and meter boxes. Filter by application, load tier, size, and product family.",
};

export default function ProductsPage() {
  return (
    <div style={{ padding: "2.5rem 0" }}>
      <div className="container-page">
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.625rem", marginBottom: "0.375rem" }}>Product Catalog</h1>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem" }}>
            Polymer concrete pull boxes, handholes, vaults, and meter boxes. All sizes in stock or short lead time.
          </p>
        </div>
        <Suspense fallback={<div style={{ color: "var(--color-ink-3)", padding: "2rem 0" }}>Loading catalog…</div>}>
          <ProductCatalog />
        </Suspense>
      </div>
    </div>
  );
}
