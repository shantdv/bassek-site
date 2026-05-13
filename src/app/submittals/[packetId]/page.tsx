import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PrintPacketButton from "@/components/submittals/PrintPacketButton";
import { formatDateLabel } from "@/lib/rfq";
import { getRFQRecordByPacketId } from "@/lib/rfq-store";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ packetId: string }>;
}

function detailRow(label: string, value: string) {
  return (
    <div
      key={label}
      style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: "0.75rem" }}
    >
      <div
        style={{
          color: "var(--color-ink-3)",
          fontSize: "0.8125rem",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: "0.9375rem", color: "var(--color-ink)" }}>{value || "—"}</div>
    </div>
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { packetId } = await params;
  const record = await getRFQRecordByPacketId(packetId);

  if (!record) return {};

  return {
    title: `${record.packet.id} Submittal Packet`,
    description: `Printable submittal packet for ${record.project.projectName || "your RFQ"}.`,
  };
}

export default async function SubmittalPacketPage({ params }: Props) {
  const { packetId } = await params;
  const record = await getRFQRecordByPacketId(packetId);

  if (!record) notFound();

  return (
    <div style={{ padding: "2.5rem 0 4rem" }}>
      <div className="container-narrow">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "1rem",
            flexWrap: "wrap",
            marginBottom: "2rem",
          }}
        >
          <div>
            <div className="tag tag-blue" style={{ marginBottom: "0.75rem" }}>
              Printable Submittal Packet
            </div>
            <h1 style={{ fontSize: "1.75rem", marginBottom: "0.375rem" }}>
              {record.packet.id}
            </h1>
            <p
              style={{
                fontSize: "0.9375rem",
                color: "var(--color-ink-3)",
                maxWidth: "620px",
              }}
            >
              Generated from structured RFQ data for {record.project.projectName || "your project"}.
              This packet is designed to be printed or saved to PDF after review.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.625rem", flexWrap: "wrap" }}>
            <PrintPacketButton />
            <Link href="/quote" className="btn btn-ghost btn-sm">
              New RFQ
            </Link>
          </div>
        </div>

        <section className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
          <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "1rem" }}>Cover Sheet</div>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {[
              ["Request ID", record.id],
              ["Generated", formatDateLabel(record.packet.generatedAt.slice(0, 10))],
              ["Project", record.project.projectName || "—"],
              ["Customer", `${record.contact.firstName} ${record.contact.lastName}`.trim()],
              ["Company", record.contact.company],
              ["Application", record.packet.application],
              ["Requested Load Tier", record.packet.loadTierRequirement],
              ["Ship-to ZIP", record.project.shipToZip],
            ].map(([label, value]) => detailRow(label, value))}
          </div>
        </section>

        <section className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
          <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "1rem" }}>Requested Products</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
            {record.items.map((item) => (
              <div
                key={item.lineId}
                style={{
                  border: "1px solid var(--color-border-2)",
                  borderRadius: "6px",
                  padding: "1rem 1.125rem",
                  background: "var(--color-surface)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "1rem",
                    flexWrap: "wrap",
                    marginBottom: "0.5rem",
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.9375rem" }}>
                      {item.matchedProductName || item.requestedName || item.partNumber || item.lineId}
                    </div>
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: "0.8125rem",
                        color: "var(--color-ink-3)",
                      }}
                    >
                      {item.partNumber || item.matchedProductSlug || "Manual review"}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", fontSize: "0.875rem" }}>
                    <div>
                      Qty: <strong>{item.quantity ?? "TBD"}</strong>
                    </div>
                    <div style={{ color: "var(--color-ink-3)" }}>
                      {item.matchedFamily ? item.matchedFamily.replace(/-/g, " ") : "Custom review"}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: "grid",
                    gap: "0.375rem",
                    fontSize: "0.875rem",
                    color: "var(--color-ink-2)",
                  }}
                >
                  <div>Cover marking: {item.coverMarking || "Standard / not specified"}</div>
                  <div>Bolt option: {item.boltOption || "Standard / not specified"}</div>
                  {item.matchedLoadTiers.length > 0 && (
                    <div>Available load tiers: {item.matchedLoadTiers.join(", ")}</div>
                  )}
                  {item.notes && <div>Notes: {item.notes}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card" style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
          <div style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "1rem" }}>Included Packet Modules</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {record.packet.modules.map((module) => (
              <div
                key={module.id}
                style={{ borderBottom: "1px solid var(--color-border-2)", paddingBottom: "1rem" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "1rem",
                    flexWrap: "wrap",
                    marginBottom: "0.25rem",
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{module.title}</div>
                  <span className="tag tag-gray">{module.kind.replace(/-/g, " ")}</span>
                </div>
                <div
                  style={{
                    fontSize: "0.875rem",
                    color: "var(--color-ink-2)",
                    marginBottom: "0.5rem",
                  }}
                >
                  {module.description}
                </div>
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--color-ink-3)",
                    marginBottom: module.documents.length ? "0.625rem" : 0,
                  }}
                >
                  Included because: {module.includedBecause}
                </div>
                {module.documents.length > 0 && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
                    {module.documents.map((document) => (
                      <a
                        key={`${module.id}-${document.url}`}
                        href={document.url}
                        className="download-link"
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          gap: "1rem",
                          padding: "0.5rem 0.625rem",
                          border: "1px solid var(--color-border-2)",
                          borderRadius: "4px",
                        }}
                      >
                        <span>{document.label}</span>
                        <span style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>
                          {document.format || document.documentType || document.source}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {(record.packet.warnings.length > 0 || record.packet.notes.length > 0) && (
          <section style={{ display: "grid", gap: "1rem" }}>
            {record.packet.warnings.length > 0 && (
              <div
                style={{
                  padding: "1.125rem 1.25rem",
                  border: "1px solid #fde68a",
                  borderRadius: "6px",
                  background: "var(--color-warning-bg)",
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: "0.625rem" }}>Review Flags</div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.375rem",
                    fontSize: "0.875rem",
                    color: "var(--color-ink-2)",
                  }}
                >
                  {record.packet.warnings.map((warning) => (
                    <div key={warning}>{warning}</div>
                  ))}
                </div>
              </div>
            )}
            {record.packet.notes.length > 0 && (
              <div
                style={{
                  padding: "1.125rem 1.25rem",
                  border: "1px solid var(--color-border)",
                  borderRadius: "6px",
                  background: "var(--color-surface)",
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: "0.625rem" }}>Packet Notes</div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.375rem",
                    fontSize: "0.875rem",
                    color: "var(--color-ink-2)",
                  }}
                >
                  {record.packet.notes.map((note) => (
                    <div key={note}>{note}</div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
