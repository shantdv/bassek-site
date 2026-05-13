import type { Metadata } from "next";
import { Suspense } from "react";
import EnclosureSelector from "@/components/selector/EnclosureSelector";

export const metadata: Metadata = {
  title: "Product Selector — Find the Right Enclosure",
  description:
    "Answer 8 questions about your project and get a recommended polymer concrete enclosure assembly — with part number, load tier, accessories, spec sheet, and RFQ package.",
};

export default function SpecifyPage() {
  return (
    <div style={{ padding: "2.5rem 0 4rem" }}>
      <div className="container-narrow">
        <div style={{ marginBottom: "2.5rem" }}>
          <h1 style={{ fontSize: "1.625rem", marginBottom: "0.375rem" }}>Product Selector</h1>
          <p style={{ color: "var(--color-ink-3)", fontSize: "0.9375rem" }}>
            Answer a few questions about your project. We&apos;ll recommend the right enclosure assembly — with part number, load tier, accessories, drawings, and a ready-to-send RFQ.
          </p>
        </div>
        <Suspense fallback={null}>
          <EnclosureSelector />
        </Suspense>
      </div>
    </div>
  );
}
