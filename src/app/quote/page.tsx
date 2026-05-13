import type { Metadata } from "next";
import { Suspense } from "react";
import QuoteForm from "@/components/QuoteForm";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Submit a structured quote request for polymer concrete enclosures. We respond with a clean, actionable quote — not a generic form confirmation.",
};

export default function QuotePage() {
  return (
    <div style={{ padding: "2.5rem 0 4rem" }}>
      <div className="container-narrow">
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontSize: "1.625rem", marginBottom: "0.375rem" }}>Request a Quote</h1>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem", lineHeight: "1.65" }}>
            Fill out the form below. The more detail you provide, the faster we can turn around a clean quote.
            You&apos;ll also get a saved RFQ record and a printable submittal packet immediately after submission.
            <br />
            <strong style={{ color: "var(--color-ink-2)" }}>Typical response: same business day.</strong>
          </p>
        </div>

        {/* Fallback contact strip */}
        <div
          style={{
            padding: "0.875rem 1.25rem",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-2)",
            borderRadius: "6px",
            marginBottom: "2rem",
            fontSize: "0.875rem",
            color: "var(--color-ink-2)",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem 2rem",
            alignItems: "center",
          }}
        >
          <span>Prefer to email?</span>
          <a href="mailto:quotes@bassek.com" style={{ color: "var(--color-accent)", fontWeight: 500 }}>quotes@bassek.com</a>
          <span>Phone:</span>
          <a href="tel:+18005550100" style={{ color: "var(--color-accent)", fontWeight: 500 }}>1-800-555-0100</a>
        </div>

        <Suspense fallback={null}>
          <QuoteForm />
        </Suspense>
      </div>
    </div>
  );
}
