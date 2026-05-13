"use client";

import { startTransition, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { formatDateLabel } from "@/lib/rfq";
import { products } from "@/data/products";
import type {
  RFQFormInput,
  RFQLineItemInput,
  RFQSubmissionResponse,
} from "@/types/rfq";

type LineItem = RFQLineItemInput;
type FormData = RFQFormInput;

const ROLES = [
  "Contractor",
  "Electrical Contractor",
  "Telecom Contractor",
  "Civil Engineer",
  "Electrical Engineer",
  "Telecom Engineer",
  "Utility Company",
  "Municipality / DOT",
  "Distributor",
  "Purchasing / Procurement",
  "Other",
];

const US_STATES = [
  "AL","AK","AZ","AR","CA","CO","CT","DE","FL","GA","HI","ID","IL","IN","IA",
  "KS","KY","LA","ME","MD","MA","MI","MN","MS","MO","MT","NE","NV","NH","NJ",
  "NM","NY","NC","ND","OH","OK","OR","PA","RI","SC","SD","TN","TX","UT","VT",
  "VA","WA","WV","WI","WY","DC",
];

const COVER_MARKINGS = [
  "FIBER OPTIC","COMMUNICATIONS","TELEPHONE","ELECTRIC","WATER","WATER METER",
  "TRAFFIC SIGNAL","IRRIGATION","BLANK","Custom logo","TBD / not sure",
];

const BOLT_OPTIONS = [
  "No bolts","Standard hex","Penta bolt","Security penta","TBD / not sure",
];

function emptyLineItem(partNumber = "", name = ""): LineItem {
  return { partNumber, name, quantity: "", coverMarking: "", boltOption: "", notes: "" };
}

export default function QuoteForm() {
  const searchParams = useSearchParams();

  const [result, setResult] = useState<RFQSubmissionResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [form, setForm] = useState<FormData>(() => {
    const partNumber = searchParams.get("product");
    const productName = searchParams.get("name") || "";
    const app = searchParams.get("app") || "";
    const baba = searchParams.get("baba") === "1";
    const buyAmerica = searchParams.get("buyamerica") === "1";
    const marking = searchParams.get("marking") || "";
    const tier = searchParams.get("tier") || "";
    const matchedProduct = partNumber
      ? products.find((product) => product.partNumber === partNumber)
      : undefined;
    const initialLineItem = emptyLineItem(
      partNumber || "",
      productName || matchedProduct?.name || ""
    );

    if (marking) initialLineItem.coverMarking = marking;

    return {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      role: "",
      projectName: "",
      projectCity: "",
      projectState: "",
      shipToZip: "",
      neededByDate: "",
      bidDueDate: "",
      lineItems: [initialLineItem],
      babaRequired: baba,
      buyAmericaRequired: buyAmerica,
      approvedMfr: false,
      substitutionAllowed: true,
      publicBid: false,
      application: app,
      loadTierRequirement: tier,
      distributorPreference: "",
      projectNotes: tier ? `Load tier required: ${tier}` : "",
      cadRequired: false,
      submittalsRequired: false,
    };
  });

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function updateLineItem(index: number, key: keyof LineItem, value: string) {
    setForm((prev) => {
      const items = [...prev.lineItems];
      items[index] = { ...items[index], [key]: value };
      return { ...prev, lineItems: items };
    });
  }

  function addLineItem() {
    setForm((prev) => ({ ...prev, lineItems: [...prev.lineItems, emptyLineItem()] }));
  }

  function removeLineItem(index: number) {
    setForm((prev) => ({
      ...prev,
      lineItems: prev.lineItems.filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/rfq/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof payload?.error === "string"
            ? payload.error
            : "Unable to submit your RFQ right now."
        );
      }

      startTransition(() => {
        setResult(payload as RFQSubmissionResponse);
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to submit your RFQ right now."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return <SubmittedState result={result} />;
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Section 1: Contact */}
      <Section title="1. Contact Information">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <Field label="First Name *">
            <input
              className="input"
              required
              value={form.firstName}
              onChange={(e) => update("firstName", e.target.value)}
              placeholder="Jane"
            />
          </Field>
          <Field label="Last Name *">
            <input
              className="input"
              required
              value={form.lastName}
              onChange={(e) => update("lastName", e.target.value)}
              placeholder="Smith"
            />
          </Field>
        </div>
        <Field label="Email *">
          <input
            className="input"
            type="email"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="jane.smith@contractor.com"
          />
        </Field>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <Field label="Phone">
            <input
              className="input"
              type="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="(555) 000-0000"
            />
          </Field>
          <Field label="Company / Organization *">
            <input
              className="input"
              required
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              placeholder="ABC Telecom Contractors"
            />
          </Field>
        </div>
        <Field label="Your Role">
          <select
            className="input select"
            value={form.role}
            onChange={(e) => update("role", e.target.value)}
          >
            <option value="">Select role…</option>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </Field>
      </Section>

      {/* Section 2: Project */}
      <Section title="2. Project Details">
        <Field label="Project Name / Description">
          <input
            className="input"
            value={form.projectName}
            onChange={(e) => update("projectName", e.target.value)}
            placeholder="e.g. City of Springfield Fiber Expansion Phase 2"
          />
        </Field>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 120px", gap: "1rem" }}>
          <Field label="Project City">
            <input
              className="input"
              value={form.projectCity}
              onChange={(e) => update("projectCity", e.target.value)}
              placeholder="Springfield"
            />
          </Field>
          <Field label="Ship-to ZIP *">
            <input
              className="input"
              required
              value={form.shipToZip}
              onChange={(e) => update("shipToZip", e.target.value)}
              placeholder="93721"
              maxLength={10}
            />
          </Field>
          <Field label="State">
            <select
              className="input select"
              value={form.projectState}
              onChange={(e) => update("projectState", e.target.value)}
            >
              <option value="">—</option>
              {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <Field label="Needed By (ship date)">
            <input
              className="input"
              type="date"
              value={form.neededByDate}
              onChange={(e) => update("neededByDate", e.target.value)}
            />
          </Field>
          <Field label="Bid Due Date (if applicable)">
            <input
              className="input"
              type="date"
              value={form.bidDueDate}
              onChange={(e) => update("bidDueDate", e.target.value)}
            />
          </Field>
        </div>
        <Field label="Application">
          <select
            className="input select"
            value={form.application}
            onChange={(e) => update("application", e.target.value)}
          >
            <option value="">Select application…</option>
            {[
              "Fiber / Telecom",
              "Electric Utility",
              "Water / Metering",
              "Traffic Signal",
              "Municipal / DOT",
              "Industrial",
              "Broadband Deployment",
              "Campus / Commercial",
              "Other / Multiple",
            ].map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </Field>
        <Field label="Required Load Tier / Spec Note">
          <select
            className="input select"
            value={form.loadTierRequirement}
            onChange={(e) => update("loadTierRequirement", e.target.value)}
          >
            <option value="">Select load tier…</option>
            {[
              "Tier 5",
              "Tier 8",
              "Tier 15",
              "Tier 22",
              "H-20 Equivalent",
              "Per engineer / not yet confirmed",
            ].map((tier) => <option key={tier} value={tier}>{tier}</option>)}
          </select>
        </Field>
      </Section>

      {/* Section 3: Products */}
      <Section title="3. Products Requested">
        <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.25rem" }}>
          Enter part numbers if known. Or describe what you need in the notes column and we will confirm.
          Use our{" "}
          <Link href="/specify" style={{ color: "var(--color-accent)" }}>Product Selector</Link>
          {" "}to find the right part number.
        </p>

        {/* Product lookup helper */}
        <div style={{ marginBottom: "1.25rem" }}>
          <ProductLookup onSelect={(p) => {
            setForm((prev) => {
              const items = [...prev.lineItems];
              const emptyIdx = items.findIndex((i) => !i.partNumber);
              if (emptyIdx >= 0) {
                items[emptyIdx] = { ...items[emptyIdx], partNumber: p.partNumber, name: p.name };
              } else {
                items.push(emptyLineItem(p.partNumber, p.name));
              }
              return { ...prev, lineItems: items };
            });
          }} />
        </div>

        {form.lineItems.map((item, idx) => (
          <div
            key={idx}
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "6px",
              padding: "1.25rem",
              marginBottom: "0.875rem",
              background: "var(--color-surface)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.875rem" }}>
              <span style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--color-ink-3)" }}>
                Item {idx + 1}
              </span>
              {form.lineItems.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLineItem(idx)}
                  style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-ink-3)", fontSize: "0.8125rem" }}
                >
                  Remove
                </button>
              )}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "180px 1fr 80px", gap: "0.875rem", marginBottom: "0.875rem" }}>
              <Field label="Part Number">
                <input
                  className="input"
                  value={item.partNumber}
                  onChange={(e) => updateLineItem(idx, "partNumber", e.target.value)}
                  placeholder="AP2436BA24"
                  style={{ fontFamily: "monospace" }}
                />
              </Field>
              <Field label="Product Name / Description">
                <input
                  className="input"
                  value={item.name}
                  onChange={(e) => updateLineItem(idx, "name", e.target.value)}
                  placeholder="24×36 pull box or describe if unsure"
                />
              </Field>
              <Field label="Quantity *">
                <input
                  className="input"
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(e) => updateLineItem(idx, "quantity", e.target.value)}
                  placeholder="10"
                />
              </Field>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
              <Field label="Cover Marking">
                <select
                  className="input select"
                  value={item.coverMarking}
                  onChange={(e) => updateLineItem(idx, "coverMarking", e.target.value)}
                >
                  <option value="">Select marking…</option>
                  {COVER_MARKINGS.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </Field>
              <Field label="Bolt Option">
                <select
                  className="input select"
                  value={item.boltOption}
                  onChange={(e) => updateLineItem(idx, "boltOption", e.target.value)}
                >
                  <option value="">Select bolt option…</option>
                  {BOLT_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </Field>
            </div>
            <Field label="Item Notes">
              <input
                className="input"
                value={item.notes}
                onChange={(e) => updateLineItem(idx, "notes", e.target.value)}
                placeholder="e.g. Extension collar needed, confirm wall style, EMS marker required…"
              />
            </Field>
          </div>
        ))}

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={addLineItem}
          style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}
        >
          + Add Another Item
        </button>
      </Section>

      {/* Section 4: Compliance */}
      <Section title="4. Compliance &amp; Procurement">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          {[
            { key: "babaRequired" as const, label: "BABA Required", sublabel: "Build America, Buy America Act (IIJA/BIL)" },
            { key: "buyAmericaRequired" as const, label: "Buy America Required", sublabel: "Federal Highway / FHWA projects" },
            { key: "approvedMfr" as const, label: "Approved Manufacturer Required", sublabel: "Pre-approved list or spec approval needed" },
            { key: "substitutionAllowed" as const, label: "Substitution Acceptable", sublabel: "Equivalent product OK if spec is met" },
            { key: "publicBid" as const, label: "Public Bid / Government Contract", sublabel: "Formal bid process — pricing may need bid form" },
            { key: "cadRequired" as const, label: "CAD / Drawing Files Needed", sublabel: "DWG, DXF, PDF dimensional drawings" },
            { key: "submittalsRequired" as const, label: "Formal Submittals Required", sublabel: "Engineer stamp, cut sheet, load cert package" },
          ].map((item) => (
            <label
              key={item.key}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "0.75rem",
                padding: "0.875rem 1rem",
                border: `1px solid ${form[item.key] ? "var(--color-accent)" : "var(--color-border-2)"}`,
                borderRadius: "6px",
                background: form[item.key] ? "var(--color-accent-light)" : "var(--color-white)",
                cursor: "pointer",
                transition: "all 0.12s",
              }}
            >
              <input
                type="checkbox"
                checked={form[item.key] as boolean}
                onChange={(e) => update(item.key, e.target.checked)}
                style={{ marginTop: "0.2rem", width: "16px", height: "16px", accentColor: "var(--color-accent)", cursor: "pointer" }}
              />
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{item.label}</div>
                <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", marginTop: "0.125rem" }}>{item.sublabel}</div>
              </div>
            </label>
          ))}
        </div>

        <Field label="Preferred Distributor (if any)" style={{ marginTop: "1rem" }}>
          <input
            className="input"
            value={form.distributorPreference}
            onChange={(e) => update("distributorPreference", e.target.value)}
            placeholder="e.g. Ferguson, Graybar, Wesco, local electrical supply house, or no preference"
          />
        </Field>
      </Section>

      {/* Section 5: Notes */}
      <Section title="5. Additional Notes">
        <Field label="Project Notes / Special Requirements">
          <textarea
            className="input"
            rows={5}
            value={form.projectNotes}
            onChange={(e) => update("projectNotes", e.target.value)}
            placeholder="Describe any special requirements: load conditions, site constraints, existing spec language, conduit schedule, concurrent conduit sizes, installation method, or anything else we should know."
            style={{ resize: "vertical" }}
          />
        </Field>
        <div
          style={{
            padding: "0.875rem 1.125rem",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border-2)",
            borderRadius: "6px",
            fontSize: "0.875rem",
            color: "var(--color-ink-3)",
          }}
        >
          You can also email plans, specifications, or drawings directly to{" "}
          <a href="mailto:quotes@bassek.com" style={{ color: "var(--color-accent)" }}>quotes@bassek.com</a>.
          Reference your project name in the subject line.
        </div>
      </Section>

      {/* Submit */}
      {submitError && (
        <div
          style={{
            marginBottom: "1rem",
            padding: "0.875rem 1rem",
            border: "1px solid #fecaca",
            borderRadius: "6px",
            background: "var(--color-danger-bg)",
            color: "var(--color-danger)",
            fontSize: "0.875rem",
          }}
        >
          {submitError}
        </div>
      )}
      <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
        <button
          type="submit"
          className="btn btn-primary btn-lg"
          disabled={submitting || !form.email || !form.firstName || !form.lastName || !form.company || !form.shipToZip}
        >
          {submitting ? "Submitting…" : "Submit Quote Request →"}
        </button>
        <p style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>
          We will respond within one business day with a structured quote summary.
        </p>
      </div>
    </form>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "2.5rem" }}>
      <h2 style={{ fontSize: "1.0625rem", fontWeight: 700, marginBottom: "1.25rem", paddingBottom: "0.5rem", borderBottom: "2px solid var(--color-border)" }}>
        {title}
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, children, style }: { label: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={style}>
      <label className="label" dangerouslySetInnerHTML={{ __html: label }} />
      {children}
    </div>
  );
}

function ProductLookup({ onSelect }: { onSelect: (p: { partNumber: string; name: string }) => void }) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const matches = search.length >= 2
    ? products.filter(
        (p) =>
          p.partNumber.toLowerCase().includes(search.toLowerCase()) ||
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.crossReferences.some((cr) => cr.partNumber.toLowerCase().includes(search.toLowerCase()))
      ).slice(0, 6)
    : [];

  return (
    <div style={{ position: "relative" }}>
      <label className="label">Quick Product Lookup</label>
      <input
        className="input"
        placeholder="Type part number, size, or competitor SKU to find products…"
        value={search}
        onChange={(e) => { setSearch(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 200)}
      />
      {open && matches.length > 0 && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "var(--color-white)",
            border: "1px solid var(--color-border)",
            borderRadius: "6px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
            zIndex: 100,
            marginTop: "0.25rem",
          }}
        >
          {matches.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => { onSelect({ partNumber: p.partNumber, name: p.name }); setSearch(""); setOpen(false); }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "0.75rem 1rem",
                width: "100%",
                background: "none",
                border: "none",
                borderBottom: "1px solid var(--color-border-2)",
                cursor: "pointer",
                textAlign: "left",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-surface)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
            >
              <span style={{ fontFamily: "monospace", fontSize: "0.8125rem", color: "var(--color-accent)", minWidth: "120px" }}>
                {p.partNumber}
              </span>
              <span style={{ fontSize: "0.875rem" }}>{p.name}</span>
              <span style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", marginLeft: "auto" }}>
                Add →
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SubmittedState({ result }: { result: RFQSubmissionResponse }) {
  const { request, packet, salesPreview } = result;

  return (
    <div style={{ border: "1px solid var(--color-border)", borderRadius: "8px", padding: "2.5rem", textAlign: "center" }}>
      <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>✓</div>
      <h2 style={{ fontSize: "1.375rem", marginBottom: "0.5rem" }}>RFQ Saved and Packet Generated</h2>
      <p style={{ color: "var(--color-ink-2)", marginBottom: "2rem", fontSize: "0.9375rem", maxWidth: "560px", margin: "0 auto 2rem" }}>
        Your RFQ is now stored as <strong>{request.id}</strong>. We captured the request for{" "}
        <strong>{request.contact.email}</strong> and generated a printable submittal packet you can review right away.
      </p>

      <div
        style={{
          display: "flex",
          gap: "0.875rem",
          justifyContent: "center",
          flexWrap: "wrap",
          marginBottom: "2rem",
        }}
      >
        <Link href={packet.viewUrl} className="btn btn-primary">
          View Printable Packet →
        </Link>
        <Link href="/products" className="btn btn-secondary">
          Browse Products
        </Link>
      </div>

      {/* Structured summary — mirrors what sales receives */}
      <div
        style={{
          textAlign: "left",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "6px",
          padding: "1.5rem",
          marginBottom: "2rem",
          fontSize: "0.875rem",
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: "1rem", fontSize: "0.9375rem" }}>Saved RFQ Summary</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem 2rem" }}>
          {[
            ["Request ID", request.id],
            ["Packet ID", packet.id],
            ["Generated", formatDateLabel(packet.generatedAt.slice(0, 10))],
            ["Contact", `${request.contact.firstName} ${request.contact.lastName}`],
            ["Company", request.contact.company],
            ["Email", request.contact.email],
            ["Phone", request.contact.phone || "—"],
            ["Role", request.contact.role || "—"],
            ["Project", request.project.projectName || "—"],
            ["Ship-to ZIP", request.project.shipToZip],
            ["State", request.project.projectState || "—"],
            ["Needed By", formatDateLabel(request.project.neededByDate)],
            ["Bid Due", formatDateLabel(request.project.bidDueDate)],
            ["Application", request.project.application || "—"],
            ["Load Tier", request.project.loadTierRequirement || "—"],
            ["BABA", request.requirements.babaRequired ? "Required" : "No"],
            ["Buy America", request.requirements.buyAmericaRequired ? "Required" : "No"],
            ["Public Bid", request.requirements.publicBid ? "Yes" : "No"],
            ["CAD Files", request.requirements.cadRequired ? "Requested" : "No"],
            ["Submittals", request.requirements.submittalsRequired ? "Required" : "No"],
            ["CRM Sync", request.crmSyncStatus],
          ].map(([label, value]) => (
            <div key={label} style={{ display: "flex", gap: "0.5rem" }}>
              <span style={{ color: "var(--color-ink-3)", minWidth: "110px" }}>{label}:</span>
              <span style={{ fontWeight: 500, color: "var(--color-ink)" }}>{value}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "1.25rem", paddingTop: "1rem", borderTop: "1px solid var(--color-border-2)" }}>
          <div style={{ fontWeight: 600, marginBottom: "0.625rem" }}>Items Requested:</div>
          {request.items.map((item, idx) => (
            <div key={idx} style={{ padding: "0.5rem 0", borderBottom: "1px solid var(--color-border-2)", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <span style={{ fontFamily: "monospace", color: "var(--color-accent)" }}>{item.partNumber || "TBD"}</span>
              <span>{item.matchedProductName || item.requestedName || "—"}</span>
              <span>Qty: <strong>{item.quantity || "—"}</strong></span>
              {item.coverMarking && <span>Marking: {item.coverMarking}</span>}
              {item.boltOption && <span>Bolt: {item.boltOption}</span>}
              {item.notes && <span style={{ color: "var(--color-ink-3)" }}>Notes: {item.notes}</span>}
            </div>
          ))}
        </div>
        {request.project.projectNotes && (
          <div style={{ marginTop: "1rem" }}>
            <span style={{ color: "var(--color-ink-3)" }}>Notes: </span>
            <span>{request.project.projectNotes}</span>
          </div>
        )}
      </div>

      <div
        style={{
          textAlign: "left",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "6px",
          padding: "1.5rem",
          marginBottom: "2rem",
          fontSize: "0.875rem",
        }}
      >
        <div style={{ fontWeight: 700, marginBottom: "0.75rem", fontSize: "0.9375rem" }}>
          Packet Modules ({packet.moduleCount}) and Sales Intake Preview
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1rem" }}>
          {packet.modules.map((module) => (
            <div key={module.id} style={{ display: "flex", justifyContent: "space-between", gap: "1rem", borderBottom: "1px solid var(--color-border-2)", paddingBottom: "0.5rem" }}>
              <div>
                <div style={{ fontWeight: 600 }}>{module.title}</div>
                <div style={{ color: "var(--color-ink-3)", fontSize: "0.8125rem" }}>{module.includedBecause}</div>
              </div>
              <div style={{ color: "var(--color-ink-3)", fontSize: "0.8125rem", whiteSpace: "nowrap" }}>
                {module.documents.length} doc{module.documents.length !== 1 ? "s" : ""}
              </div>
            </div>
          ))}
        </div>
        <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>{salesPreview.subject}</div>
        <pre
          style={{
            whiteSpace: "pre-wrap",
            margin: 0,
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: "0.8125rem",
            color: "var(--color-ink-2)",
          }}
        >
          {salesPreview.body}
        </pre>
      </div>

      <div style={{ display: "flex", gap: "0.875rem", justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-ghost">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
