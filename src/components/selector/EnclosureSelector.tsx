"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import { applicationLabel, loadTierLabel, loadTierDescription, formatDimensions, trafficExposureToLoadTier } from "@/lib/utils";
import type { Application, LoadTier, Product } from "@/types/product";

type Step =
  | "application"
  | "traffic"
  | "dimensions"
  | "bottom"
  | "marking"
  | "bolt"
  | "compliance"
  | "urgency"
  | "result";

interface Answers {
  application?: Application;
  traffic?: "none" | "pedestrian" | "driveway" | "roadway";
  insideLength?: number;
  insideWidth?: number;
  insideDepth?: number;
  bottomType?: "open" | "solid";
  marking?: string;
  boltRequired?: boolean;
  babaRequired?: boolean;
  buyAmericaRequired?: boolean;
  urgency?: "stock" | "standard" | "project";
}

const STEPS: Step[] = [
  "application",
  "traffic",
  "dimensions",
  "bottom",
  "marking",
  "bolt",
  "compliance",
  "urgency",
  "result",
];

const STEP_LABELS: Record<Step, string> = {
  application: "Application",
  traffic: "Traffic Exposure",
  dimensions: "Dimensions",
  bottom: "Bottom Type",
  marking: "Cover Marking",
  bolt: "Bolt / Security",
  compliance: "Compliance",
  urgency: "Lead Time Need",
  result: "Recommendation",
};

function stepIndex(step: Step): number {
  return STEPS.indexOf(step);
}

export default function EnclosureSelector() {
  const [step, setStep] = useState<Step>("application");
  const [answers, setAnswers] = useState<Answers>({});

  function next(updates: Partial<Answers>) {
    const newAnswers = { ...answers, ...updates };
    setAnswers(newAnswers);
    const currentIdx = stepIndex(step);
    setStep(STEPS[currentIdx + 1]);
  }

  function back() {
    const currentIdx = stepIndex(step);
    if (currentIdx > 0) setStep(STEPS[currentIdx - 1]);
  }

  function reset() {
    setStep("application");
    setAnswers({});
  }

  const progress = ((stepIndex(step)) / (STEPS.length - 1)) * 100;

  return (
    <div>
      {/* Progress */}
      {step !== "result" && (
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>
              Step {stepIndex(step) + 1} of {STEPS.length - 1} &mdash; {STEP_LABELS[step]}
            </span>
            <button
              onClick={reset}
              style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", background: "none", border: "none", cursor: "pointer" }}
            >
              Start over
            </button>
          </div>
          <div style={{ height: "4px", background: "var(--color-surface-2)", borderRadius: "2px", overflow: "hidden" }}>
            <div
              style={{
                height: "100%",
                background: "var(--color-accent)",
                borderRadius: "2px",
                width: `${progress}%`,
                transition: "width 0.3s ease",
              }}
            />
          </div>
        </div>
      )}

      {/* Steps */}
      {step === "application" && <ApplicationStep onNext={next} />}
      {step === "traffic" && <TrafficStep onNext={next} onBack={back} />}
      {step === "dimensions" && <DimensionsStep onNext={next} onBack={back} />}
      {step === "bottom" && <BottomStep onNext={next} onBack={back} answers={answers} />}
      {step === "marking" && <MarkingStep onNext={next} onBack={back} />}
      {step === "bolt" && <BoltStep onNext={next} onBack={back} />}
      {step === "compliance" && <ComplianceStep onNext={next} onBack={back} />}
      {step === "urgency" && <UrgencyStep onNext={next} onBack={back} />}
      {step === "result" && <ResultStep answers={answers} onReset={reset} />}
    </div>
  );
}

/* ─── Step components ─── */

function StepCard({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ border: "1px solid var(--color-border)", borderRadius: "8px", padding: "2rem", background: "var(--color-white)" }}>
      {children}
    </div>
  );
}

function OptionButton({
  label,
  sublabel,
  onClick,
  recommended,
}: {
  label: string;
  sublabel?: string;
  onClick: () => void;
  recommended?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "0.25rem",
        padding: "1rem 1.25rem",
        border: `1px solid ${recommended ? "var(--color-accent)" : "var(--color-border)"}`,
        borderRadius: "6px",
        background: recommended ? "var(--color-accent-light)" : "var(--color-white)",
        cursor: "pointer",
        textAlign: "left",
        width: "100%",
        transition: "border-color 0.12s, background 0.12s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--color-accent)";
        e.currentTarget.style.background = "var(--color-accent-light)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = recommended ? "var(--color-accent)" : "var(--color-border)";
        e.currentTarget.style.background = recommended ? "var(--color-accent-light)" : "var(--color-white)";
      }}
    >
      <span style={{ fontWeight: 600, fontSize: "0.9375rem", color: "var(--color-ink)" }}>{label}</span>
      {sublabel && <span style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)" }}>{sublabel}</span>}
    </button>
  );
}

function ApplicationStep({ onNext }: { onNext: (a: Partial<Answers>) => void }) {
  const apps: Array<{ app: Application; label: string; sublabel: string }> = [
    { app: "fiber-telecom", label: "Fiber / Telecom", sublabel: "Fiber runs, splice handholes, telecom distribution" },
    { app: "electric-utility", label: "Electric Utility", sublabel: "Underground distribution, secondary conduit" },
    { app: "water-metering", label: "Water / Metering", sublabel: "Water service, irrigation, meter boxes" },
    { app: "traffic-signal", label: "Traffic Signal", sublabel: "DOT intersection pull boxes, signal conduit" },
    { app: "municipal-dot", label: "Municipal / DOT", sublabel: "Street lighting, ITS, stormwater, right-of-way" },
    { app: "broadband", label: "Broadband Deployment", sublabel: "RDOF, BEAD, municipal fiber buildout" },
    { app: "industrial", label: "Industrial / C&I", sublabel: "Campus, industrial park, data center outdoor" },
    { app: "campus-commercial", label: "Campus / Commercial", sublabel: "University, hospital, commercial real estate" },
  ];

  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>What is the primary application?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        This determines the relevant standards, typical load requirements, and preferred product families.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
        {apps.map((a) => (
          <OptionButton
            key={a.app}
            label={a.label}
            sublabel={a.sublabel}
            onClick={() => onNext({ application: a.app })}
          />
        ))}
      </div>
    </StepCard>
  );
}

function TrafficStep({ onNext, onBack }: { onNext: (a: Partial<Answers>) => void; onBack: () => void }) {
  const options = [
    { value: "none" as const, label: "No vehicle traffic", sublabel: "Interior, off-pavement, landscaped area — Tier 5" },
    { value: "pedestrian" as const, label: "Pedestrian only", sublabel: "Sidewalk, bike path, parking lot foot traffic — Tier 8" },
    { value: "driveway" as const, label: "Driveway / slow vehicle", sublabel: "Private driveway, alley, parking structure — Tier 15" },
    { value: "roadway" as const, label: "Roadway / in street", sublabel: "Public road, DOT right-of-way, intersection — Tier 22 / H-20" },
  ];

  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>What is the traffic exposure?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        This determines the required ANSI/SCTE 77 load tier. Specifying too low creates a safety liability.
        If you are unsure, default to the next tier up.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.5rem" }}>
        {options.map((o) => (
          <OptionButton key={o.value} label={o.label} sublabel={o.sublabel} onClick={() => onNext({ traffic: o.value })} />
        ))}
      </div>
      <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
    </StepCard>
  );
}

function DimensionsStep({ onNext, onBack }: { onNext: (a: Partial<Answers>) => void; onBack: () => void }) {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [depth, setDepth] = useState("");

  const commonSizes = [
    { l: 10, w: 12, d: 12, label: "10×12×12" },
    { l: 17, w: 30, d: 24, label: "17×30×24" },
    { l: 24, w: 36, d: 24, label: "24×36×24" },
    { l: 24, w: 36, d: 36, label: "24×36×36 (deep)" },
    { l: 36, w: 48, d: 24, label: "36×48×24" },
  ];

  function handleSubmit() {
    onNext({
      insideLength: length ? parseFloat(length) : undefined,
      insideWidth: width ? parseFloat(width) : undefined,
      insideDepth: depth ? parseFloat(depth) : undefined,
    });
  }

  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>What inside dimensions do you need?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        Enter minimum inside dimensions, or pick a common size below. If you are not sure, skip this step and we will show all sizes.
      </p>

      {/* Common size quick-picks */}
      <div style={{ marginBottom: "1.5rem" }}>
        <div style={{ fontSize: "0.8125rem", fontWeight: 500, color: "var(--color-ink-3)", marginBottom: "0.625rem" }}>
          Common sizes (click to pre-fill):
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {commonSizes.map((s) => (
            <button
              key={s.label}
              onClick={() => { setLength(String(s.l)); setWidth(String(s.w)); setDepth(String(s.d)); }}
              className="btn btn-secondary btn-sm"
              style={{ fontFamily: "monospace" }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
        {[
          { label: "Min Length (in)", value: length, setter: setLength, placeholder: 'e.g. 17' },
          { label: "Min Width (in)", value: width, setter: setWidth, placeholder: 'e.g. 30' },
          { label: "Min Depth (in)", value: depth, setter: setDepth, placeholder: 'e.g. 24' },
        ].map(({ label, value, setter, placeholder }) => (
          <div key={label}>
            <label className="label">{label}</label>
            <input
              type="number"
              className="input"
              placeholder={placeholder}
              value={value}
              onChange={(e) => setter(e.target.value)}
              min={0}
            />
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
        <button className="btn btn-primary" onClick={handleSubmit}>
          {length || width || depth ? "Continue with these dimensions →" : "Skip — show all sizes →"}
        </button>
      </div>
    </StepCard>
  );
}

function BottomStep({ onNext, onBack, answers }: { onNext: (a: Partial<Answers>) => void; onBack: () => void; answers: Answers }) {
  const isWater = answers.application === "water-metering";

  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Open bottom or solid bottom?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        Open bottom allows conduit entry from below and drainage. Solid bottom is required for meter boxes and applications where soil intrusion is not acceptable.
      </p>
      {isWater && (
        <div style={{ padding: "0.75rem 1rem", background: "var(--color-accent-light)", border: "1px solid #bfdbfe", borderRadius: "4px", marginBottom: "1.25rem", fontSize: "0.875rem" }}>
          For water metering, solid bottom is typical to prevent soil and debris entry.
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.5rem" }}>
        <OptionButton
          label="Open bottom"
          sublabel="Standard for telecom, electric, and traffic pull boxes. Conduit enters from below."
          onClick={() => onNext({ bottomType: "open" })}
          recommended={!isWater}
        />
        <OptionButton
          label="Solid bottom"
          sublabel="Required for meter boxes and applications where soil intrusion is unacceptable."
          onClick={() => onNext({ bottomType: "solid" })}
          recommended={isWater}
        />
        <OptionButton
          label="Not sure"
          sublabel="Show me options for both — I will confirm with my engineer."
          onClick={() => onNext({ bottomType: undefined })}
        />
      </div>
      <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
    </StepCard>
  );
}

function MarkingStep({ onNext, onBack }: { onNext: (a: Partial<Answers>) => void; onBack: () => void }) {
  const markings = [
    "FIBER OPTIC",
    "COMMUNICATIONS",
    "TELEPHONE",
    "ELECTRIC",
    "WATER",
    "WATER METER",
    "TRAFFIC SIGNAL",
    "IRRIGATION",
    "BLANK (no marking)",
    "Custom logo / utility name",
  ];
  const [custom, setCustom] = useState(false);
  const [customText, setCustomText] = useState("");

  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>What cover marking do you need?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        Markings are molded into the polymer concrete cover — permanent, not painted.
        Standard markings ship from stock. Custom logos typically add 2–4 weeks.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
        {markings.map((m) => (
          <OptionButton
            key={m}
            label={m}
            onClick={() => {
              if (m === "Custom logo / utility name") {
                setCustom(true);
              } else {
                onNext({ marking: m });
              }
            }}
          />
        ))}
      </div>
      {custom && (
        <div style={{ padding: "1.25rem", border: "1px solid var(--color-border)", borderRadius: "6px", marginBottom: "1rem" }}>
          <label className="label">Describe your custom marking or logo:</label>
          <input
            type="text"
            className="input"
            placeholder="e.g. City of Springfield logo, CITY FIBER, etc."
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            style={{ marginBottom: "0.875rem" }}
          />
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setCustom(false)}>Cancel</button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => onNext({ marking: `Custom: ${customText}` })}
              disabled={!customText.trim()}
            >
              Continue →
            </button>
          </div>
        </div>
      )}
      <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
    </StepCard>
  );
}

function BoltStep({ onNext, onBack }: { onNext: (a: Partial<Answers>) => void; onBack: () => void }) {
  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Do you need bolt-down or security bolts?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        Bolt-down covers prevent unauthorized access and lid displacement in traffic areas.
        Most DOT and municipal specs require penta bolts. Security penta requires a special tool.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.5rem" }}>
        <OptionButton label="No bolts needed" sublabel="Standard for non-traffic, non-secure applications" onClick={() => onNext({ boltRequired: false })} />
        <OptionButton label="Penta bolt" sublabel="Most common DOT and utility spec — standard 5-sided socket" onClick={() => onNext({ boltRequired: true })} />
        <OptionButton label="Security penta (tamper-resistant)" sublabel="Requires special tool — used where unauthorized access is a concern" onClick={() => onNext({ boltRequired: true })} />
        <OptionButton label="Not sure / no preference" sublabel="Show me options — I will confirm the spec" onClick={() => onNext({ boltRequired: undefined })} />
      </div>
      <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
    </StepCard>
  );
}

function ComplianceStep({ onNext, onBack }: { onNext: (a: Partial<Answers>) => void; onBack: () => void }) {
  const [baba, setBaba] = useState(false);
  const [buyAmerica, setBuyAmerica] = useState(false);

  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>Any compliance requirements?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        Check all that apply. All products are made in USA. BABA and Buy America documentation is available for any order.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", marginBottom: "1.75rem" }}>
        {[
          {
            id: "baba",
            label: "Build America, Buy America Act (BABA)",
            sublabel: "Federal infrastructure funding — IIJA / BIL requirements",
            checked: baba,
            setter: setBaba,
          },
          {
            id: "buyAmerica",
            label: "Buy America (Federal Highway / FHWA)",
            sublabel: "Federal-aid highway projects — FHWA requirements",
            checked: buyAmerica,
            setter: setBuyAmerica,
          },
        ].map((item) => (
          <label
            key={item.id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.875rem",
              padding: "1rem 1.25rem",
              border: `1px solid ${item.checked ? "var(--color-accent)" : "var(--color-border)"}`,
              borderRadius: "6px",
              background: item.checked ? "var(--color-accent-light)" : "var(--color-white)",
              cursor: "pointer",
              transition: "all 0.12s",
            }}
          >
            <input
              type="checkbox"
              checked={item.checked}
              onChange={(e) => item.setter(e.target.checked)}
              style={{ marginTop: "0.2rem", width: "16px", height: "16px", cursor: "pointer", accentColor: "var(--color-accent)" }}
            />
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.9375rem" }}>{item.label}</div>
              <div style={{ fontSize: "0.8125rem", color: "var(--color-ink-3)", marginTop: "0.125rem" }}>{item.sublabel}</div>
            </div>
          </label>
        ))}
        <div
          style={{
            padding: "0.875rem 1.25rem",
            border: "1px solid var(--color-border-2)",
            borderRadius: "6px",
            fontSize: "0.875rem",
            color: "var(--color-ink-3)",
          }}
        >
          <strong style={{ color: "var(--color-ink-2)" }}>None required / not sure</strong> — All products ship with a standard Made in USA statement.
          Compliance documentation can be added to any order.
        </div>
      </div>
      <div style={{ display: "flex", gap: "0.75rem" }}>
        <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
        <button
          className="btn btn-primary"
          onClick={() => onNext({ babaRequired: baba, buyAmericaRequired: buyAmerica })}
        >
          Continue →
        </button>
      </div>
    </StepCard>
  );
}

function UrgencyStep({ onNext, onBack }: { onNext: (a: Partial<Answers>) => void; onBack: () => void }) {
  return (
    <StepCard>
      <h2 style={{ fontSize: "1.25rem", marginBottom: "0.5rem" }}>What is your lead-time need?</h2>
      <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
        In-stock sizes typically ship same or next day. Custom sizes and markings add lead time.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem", marginBottom: "1.5rem" }}>
        <OptionButton
          label="Need it as fast as possible"
          sublabel="Show me stock items that ship immediately"
          onClick={() => onNext({ urgency: "stock" })}
        />
        <OptionButton
          label="Standard project schedule"
          sublabel="1–3 weeks is acceptable — show me the best fit regardless"
          onClick={() => onNext({ urgency: "standard" })}
        />
        <OptionButton
          label="Planning ahead — no urgency"
          sublabel="Project is weeks or months out. Custom options are fine."
          onClick={() => onNext({ urgency: "project" })}
        />
      </div>
      <button className="btn btn-secondary btn-sm" onClick={onBack}>← Back</button>
    </StepCard>
  );
}

function ResultStep({ answers, onReset }: { answers: Answers; onReset: () => void }) {
  const requiredTier: LoadTier | null = answers.traffic
    ? trafficExposureToLoadTier(answers.traffic)
    : null;

  // Filter products
  const recommendations = products.filter((p) => {
    // Application match
    if (answers.application && !p.applications.includes(answers.application)) return false;

    // Load tier
    if (requiredTier && !p.loadTiers.includes(requiredTier)) return false;

    // Dimensions (minimum inside)
    if (answers.insideLength && p.dimensions.insideLength < answers.insideLength) return false;
    if (answers.insideWidth && p.dimensions.insideWidth < answers.insideWidth) return false;
    if (answers.insideDepth && p.dimensions.insideDepth < answers.insideDepth) return false;

    // Bottom type
    if (answers.bottomType && p.bottomType !== answers.bottomType) return false;

    // Lead time if urgent
    if (answers.urgency === "stock" && p.leadTimeClass !== "stock") return false;

    return true;
  });

  const warnings: string[] = [];
  if (!answers.traffic) warnings.push("Traffic exposure was not specified — verify load tier before ordering.");
  if (answers.traffic === "roadway") warnings.push("Roadway installation requires a concrete collar. Plan excavation accordingly.");
  if (answers.babaRequired || answers.buyAmericaRequired) {
    warnings.push("BABA/Buy America compliance documentation will be included with your quote package.");
  }
  if (answers.marking?.startsWith("Custom:")) {
    warnings.push("Custom logo covers typically add 2–4 weeks lead time.");
  }

  const rfqParams = new URLSearchParams();
  if (answers.application) rfqParams.set("app", applicationLabel(answers.application));
  if (requiredTier) rfqParams.set("tier", loadTierLabel(requiredTier));
  if (answers.marking) rfqParams.set("marking", answers.marking);
  if (answers.babaRequired) rfqParams.set("baba", "1");
  if (answers.buyAmericaRequired) rfqParams.set("buyamerica", "1");
  if (recommendations.length > 0) rfqParams.set("product", recommendations[0].partNumber);

  return (
    <div>
      {/* Summary card */}
      <div
        style={{
          padding: "1.5rem",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "8px",
          marginBottom: "2rem",
        }}
      >
        <div style={{ fontWeight: 700, fontSize: "1.0625rem", marginBottom: "1rem" }}>Your Selection Summary</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.875rem" }}>
          {[
            ["Application", answers.application ? applicationLabel(answers.application) : "—"],
            ["Traffic Exposure", answers.traffic ? trafficLabel(answers.traffic) : "Not specified"],
            ["Required Load Tier", requiredTier ? `${loadTierLabel(requiredTier)} — ${loadTierDescription(requiredTier)}` : "Not specified"],
            ["Min Dimensions", answers.insideLength ? `${answers.insideLength}" × ${answers.insideWidth}" × ${answers.insideDepth}"` : "Any"],
            ["Bottom Type", answers.bottomType ? (answers.bottomType === "open" ? "Open bottom" : "Solid bottom") : "Any"],
            ["Cover Marking", answers.marking || "Any"],
            ["Bolt Required", answers.boltRequired === true ? "Yes" : answers.boltRequired === false ? "No" : "Any"],
            ["BABA Required", answers.babaRequired ? "Yes" : "No"],
            ["Buy America", answers.buyAmericaRequired ? "Yes" : "No"],
            ["Lead Time Need", urgencyLabel(answers.urgency)],
          ].map(([label, value]) => (
            <div key={label}>
              <div style={{ fontSize: "0.75rem", color: "var(--color-ink-3)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.2rem" }}>
                {label}
              </div>
              <div style={{ fontSize: "0.875rem", color: "var(--color-ink)", fontWeight: 500 }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Warnings */}
      {warnings.length > 0 && (
        <div
          style={{
            padding: "1rem 1.25rem",
            background: "var(--color-warning-bg)",
            border: "1px solid #fde68a",
            borderRadius: "6px",
            marginBottom: "1.5rem",
          }}
        >
          {warnings.map((w, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "0.625rem", fontSize: "0.875rem", color: "var(--color-ink-2)", marginBottom: i < warnings.length - 1 ? "0.5rem" : 0 }}>
              <span style={{ color: "var(--color-warning)", flexShrink: 0 }}>⚠</span>
              {w}
            </div>
          ))}
        </div>
      )}

      {/* Results */}
      {recommendations.length === 0 ? (
        <div style={{ padding: "2rem", textAlign: "center", border: "1px solid var(--color-border)", borderRadius: "8px" }}>
          <div style={{ fontWeight: 600, marginBottom: "0.5rem" }}>No exact matches found</div>
          <p style={{ fontSize: "0.875rem", color: "var(--color-ink-3)", marginBottom: "1.5rem" }}>
            Your combination of requirements may need a custom size or a non-standard configuration.
            Submit a quote request and our team will respond with options.
          </p>
          <div style={{ display: "flex", gap: "0.875rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href={`/quote?${rfqParams}`} className="btn btn-primary">
              Request Custom Quote →
            </Link>
            <button className="btn btn-secondary" onClick={onReset}>
              Adjust requirements
            </button>
          </div>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <h2 style={{ fontSize: "1.125rem" }}>
              {recommendations.length} Recommended Product{recommendations.length !== 1 ? "s" : ""}
            </h2>
            <button className="btn btn-ghost btn-sm" onClick={onReset}>
              Adjust requirements
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
            {recommendations.map((product, i) => (
              <RecommendedProductCard
                key={product.id}
                product={product}
                isPrimary={i === 0}
              />
            ))}
          </div>

          {/* RFQ action */}
          <div
            style={{
              padding: "1.5rem",
              border: "1px solid var(--color-border)",
              borderRadius: "8px",
              background: "var(--color-accent-light)",
            }}
          >
            <div style={{ fontWeight: 700, fontSize: "1.0625rem", marginBottom: "0.5rem" }}>
              Ready to quote and build a packet for this assembly?
            </div>
            <p style={{ fontSize: "0.875rem", color: "var(--color-ink-2)", marginBottom: "1.25rem", lineHeight: "1.6" }}>
              Your selection summary will be pre-filled in the quote form. Add quantity, project details, and ship-to ZIP.
              Submission now creates a saved RFQ record plus a printable submittal packet.
            </p>
            <div style={{ display: "flex", gap: "0.875rem", flexWrap: "wrap" }}>
              <Link href={`/quote?${rfqParams}`} className="btn btn-primary">
                Request Quote + Build Packet →
              </Link>
              <Link href="/products" className="btn btn-secondary">
                Browse Full Catalog
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function RecommendedProductCard({
  product,
  isPrimary,
}: {
  product: Product;
  isPrimary: boolean;
}) {
  return (
    <div
      style={{
        border: `1px solid ${isPrimary ? "var(--color-accent)" : "var(--color-border)"}`,
        borderRadius: "8px",
        padding: "1.5rem",
        background: isPrimary ? "var(--color-accent-light)" : "var(--color-white)",
        position: "relative",
      }}
    >
      {isPrimary && (
        <div
          style={{
            position: "absolute",
            top: "-10px",
            left: "1.25rem",
            background: "var(--color-accent)",
            color: "white",
            fontSize: "0.75rem",
            fontWeight: 600,
            padding: "0.125rem 0.75rem",
            borderRadius: "10px",
          }}
        >
          Best Match
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap", marginBottom: "1rem" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "1.0625rem", marginBottom: "0.25rem" }}>{product.name}</div>
          <div style={{ fontFamily: "monospace", fontSize: "0.875rem", color: "var(--color-ink-3)" }}>
            {product.partNumber}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.375rem" }}>
          {product.compliance.madeInUSA && <span className="tag tag-green">Made in USA</span>}
          {product.compliance.baba && <span className="tag tag-green">BABA</span>}
          {product.leadTimeClass === "stock" && <span className="tag tag-green">In Stock</span>}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: "0.875rem",
          padding: "0.875rem",
          background: "rgba(255,255,255,0.7)",
          borderRadius: "4px",
          marginBottom: "1rem",
          fontSize: "0.8125rem",
        }}
      >
        {[
          ["Inside dims", formatDimensions(product.dimensions.insideLength, product.dimensions.insideWidth, product.dimensions.insideDepth)],
          ["Weight", `${product.weight} lbs`],
          ["Load tiers", product.loadTiers.map(loadTierLabel).join(", ")],
          ["Bottom", product.bottomType],
          ["Material", product.material],
          ["Lead time", leadTimeText(product.leadTimeClass)],
        ].map(([label, value]) => (
          <div key={label}>
            <div style={{ color: "var(--color-ink-3)", marginBottom: "0.125rem" }}>{label}</div>
            <div style={{ fontWeight: 600, fontFamily: label === "Inside dims" ? "monospace" : "inherit" }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link href={`/products/${product.slug}`} className="btn btn-primary btn-sm">
          Full Specs & Downloads →
        </Link>
        <Link
          href={`/quote?product=${product.partNumber}&name=${encodeURIComponent(product.name)}`}
          className="btn btn-secondary btn-sm"
        >
          Request Quote
        </Link>
      </div>
    </div>
  );
}

function trafficLabel(t: string): string {
  const map: Record<string, string> = {
    none: "No vehicle traffic",
    pedestrian: "Pedestrian only",
    driveway: "Driveway / slow vehicle",
    roadway: "Roadway / in street",
  };
  return map[t] ?? t;
}

function urgencyLabel(u?: string): string {
  if (!u) return "—";
  const map: Record<string, string> = {
    stock: "Need it ASAP — stock only",
    standard: "Standard schedule (1–3 weeks OK)",
    project: "Planning ahead — no urgency",
  };
  return map[u] ?? u;
}

function leadTimeText(lc: string): string {
  const map: Record<string, string> = {
    stock: "In Stock",
    "1-2-weeks": "1–2 Weeks",
    "3-4-weeks": "3–4 Weeks",
    custom: "Custom",
  };
  return map[lc] ?? lc;
}
