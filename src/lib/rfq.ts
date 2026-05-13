import { products } from "@/data/products";
import { applicationLabel, familyLabel, loadTierLabel } from "@/lib/utils";
import type { DocumentFile, Product } from "@/types/product";
import type {
  PacketDocumentRef,
  RFQFormInput,
  RFQRequestRecord,
  RFQResolvedItem,
  RFQSalesPreview,
  SubmittalPacket,
  SubmittalPacketModule,
} from "@/types/rfq";

const REQUEST_PREFIX = "RFQ";
const PACKET_PREFIX = "SUB";

function compactId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().split("-")[0].toUpperCase()}`;
}

function cleanString(value: string | undefined): string {
  return value?.trim() ?? "";
}

function parseQuantity(value: string): number | null {
  const trimmed = cleanString(value);
  if (!trimmed) return null;

  const parsed = Number.parseInt(trimmed, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

function uniqueByUrl(documents: PacketDocumentRef[]): PacketDocumentRef[] {
  const seen = new Set<string>();
  const deduped: PacketDocumentRef[] = [];

  for (const document of documents) {
    if (seen.has(document.url)) continue;
    seen.add(document.url);
    deduped.push(document);
  }

  return deduped;
}

function resolveProduct(partNumber: string, requestedName: string): Product | undefined {
  const normalizedPart = cleanString(partNumber).toLowerCase();
  const normalizedName = cleanString(requestedName).toLowerCase();

  if (normalizedPart) {
    const exactPart = products.find(
      (product) => product.partNumber.toLowerCase() === normalizedPart
    );
    if (exactPart) return exactPart;

    const crossReferenceMatch = products.find((product) =>
      product.crossReferences.some(
        (reference) => reference.partNumber.toLowerCase() === normalizedPart
      )
    );
    if (crossReferenceMatch) return crossReferenceMatch;
  }

  if (!normalizedName) return undefined;

  return products.find((product) => {
    const haystack = [
      product.name,
      product.partNumber,
      ...product.crossReferences.flatMap((reference) => [
        reference.partNumber,
        reference.manufacturer,
      ]),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedName);
  });
}

function resolveItems(input: RFQFormInput): RFQResolvedItem[] {
  return input.lineItems
    .map((item, index) => {
      const matchedProduct = resolveProduct(item.partNumber, item.name);

      return {
        lineId: `LI-${index + 1}`,
        partNumber: cleanString(item.partNumber),
        requestedName: cleanString(item.name),
        quantity: parseQuantity(item.quantity),
        coverMarking: cleanString(item.coverMarking),
        boltOption: cleanString(item.boltOption),
        notes: cleanString(item.notes),
        matchedProductId: matchedProduct?.id,
        matchedProductSlug: matchedProduct?.slug,
        matchedProductName: matchedProduct?.name,
        matchedFamily: matchedProduct?.family,
        matchedLoadTiers: matchedProduct?.loadTiers.map(loadTierLabel) ?? [],
        matchedApplications:
          matchedProduct?.applications.map((application) =>
            applicationLabel(application)
          ) ?? [],
      };
    })
    .filter(
      (item) =>
        item.partNumber ||
        item.requestedName ||
        item.quantity !== null ||
        item.coverMarking ||
        item.boltOption ||
        item.notes
    );
}

function getApplicationLabel(value: string): string {
  return cleanString(value) || "Not specified";
}

function toDocumentRefs(
  product: Product,
  types: DocumentFile["type"][]
): PacketDocumentRef[] {
  return product.documents
    .filter((document) => types.includes(document.type))
    .map((document) => ({
      label: document.label,
      url: document.url,
      source: "document" as const,
      productPartNumber: product.partNumber,
      documentType: document.type,
    }));
}

function toDrawingRefs(product: Product): PacketDocumentRef[] {
  return product.drawings.map((drawing) => ({
    label: drawing.label,
    url: drawing.url,
    source: "drawing" as const,
    productPartNumber: product.partNumber,
    format: drawing.format,
  }));
}

function buildPacketModules(
  requestId: string,
  packetId: string,
  input: RFQFormInput,
  items: RFQResolvedItem[]
): SubmittalPacketModule[] {
  const modules: SubmittalPacketModule[] = [
    {
      id: `${packetId}-cover`,
      title: "Project Cover Sheet",
      kind: "cover-sheet",
      description:
        "Project name, request metadata, contact information, and the requested enclosure scope.",
      includedBecause: "Every packet starts with a dated cover sheet for traceability.",
      documents: [],
    },
    {
      id: `${packetId}-summary`,
      title: "RFQ Summary",
      kind: "quote-summary",
      description:
        "Structured intake summary covering application, requested load tier, compliance flags, quantities, and project notes.",
      includedBecause: "Sales and engineering need the same intake summary the customer sees.",
      documents: [],
    },
  ];

  for (const item of items) {
    const matchedProduct = item.matchedProductId
      ? products.find((product) => product.id === item.matchedProductId)
      : undefined;

    if (!matchedProduct) {
      modules.push({
        id: `${requestId}-${item.lineId}-manual`,
        title: `Manual Review Required for ${item.partNumber || item.requestedName || item.lineId}`,
        kind: "manual-review",
        description:
          "This requested item does not map cleanly to a single catalog product and needs application review.",
        includedBecause:
          "Cross-reference or custom configuration requests should be checked before issuing a final submittal.",
        documents: [],
      });
      continue;
    }

    modules.push({
      id: `${requestId}-${item.lineId}-product`,
      title: `${matchedProduct.name} Product Summary`,
      kind: "product-summary",
      description: `${matchedProduct.partNumber} • ${familyLabel(
        matchedProduct.family
      )} • ${matchedProduct.loadTiers.map(loadTierLabel).join(", ")}`,
      includedBecause:
        "Each selected enclosure gets a product summary before supporting documents.",
      documents: [],
    });

    const cutsheetDocuments = toDocumentRefs(matchedProduct, ["cutsheet"]);
    if (cutsheetDocuments.length > 0) {
      modules.push({
        id: `${requestId}-${item.lineId}-cutsheet`,
        title: `${matchedProduct.partNumber} Cut Sheet`,
        kind: "cutsheet",
        description:
          "Dimensional and configuration reference for the selected enclosure assembly.",
        includedBecause:
          "Cut sheets are the minimum specifier artifact expected in a submittal packet.",
        documents: cutsheetDocuments,
      });
    }

    if (input.cadRequired || input.submittalsRequired) {
      const drawingDocuments = toDrawingRefs(matchedProduct);
      if (drawingDocuments.length > 0) {
        modules.push({
          id: `${requestId}-${item.lineId}-drawings`,
          title: `${matchedProduct.partNumber} Drawings`,
          kind: "drawing",
          description:
            "Dimensional drawing files and install details for coordination and layout review.",
          includedBecause:
            input.cadRequired
              ? "The RFQ requested drawings/CAD support."
              : "Formal submittals were requested for engineer review.",
          documents: drawingDocuments,
        });
      }
    }

    const complianceDocuments = uniqueByUrl([
      ...toDocumentRefs(matchedProduct, ["test-report"]),
      ...(input.babaRequired || input.buyAmericaRequired
        ? toDocumentRefs(matchedProduct, ["compliance"])
        : []),
    ]);
    if (
      complianceDocuments.length > 0 ||
      input.loadTierRequirement ||
      matchedProduct.compliance.standards.length > 0
    ) {
      modules.push({
        id: `${requestId}-${item.lineId}-compliance`,
        title: `${matchedProduct.partNumber} Load & Compliance`,
        kind: "load-compliance",
        description:
          "Load tier support, test report links, and compliance references tied to the selected assembly.",
        includedBecause:
          input.babaRequired || input.buyAmericaRequired
            ? "Compliance flags were requested on this RFQ."
            : "Load rating support helps spec reviewers approve the enclosure faster.",
        documents: complianceDocuments,
      });
    }

    if (input.submittalsRequired || Boolean(item.notes) || input.application) {
      const installationDocuments = toDocumentRefs(matchedProduct, ["installation"]);
      if (installationDocuments.length > 0) {
        modules.push({
          id: `${requestId}-${item.lineId}-installation`,
          title: `${matchedProduct.partNumber} Installation Guidance`,
          kind: "installation",
          description:
            "Installation detail and field notes intended to reduce jobsite ambiguity.",
          includedBecause:
            "Installation documentation lowers the risk of field issues and rejected substitutions.",
          documents: installationDocuments,
        });
      }
    }
  }

  return modules;
}

function buildWarnings(input: RFQFormInput, items: RFQResolvedItem[]): string[] {
  const warnings: string[] = [];

  if (items.length === 0) {
    warnings.push(
      "No line items were fully specified. Sales will need to confirm product scope before quoting."
    );
  }

  if (items.some((item) => !item.matchedProductId)) {
    warnings.push(
      "At least one requested item needs manual cross-reference or engineering review."
    );
  }

  if (items.some((item) => item.quantity === null)) {
    warnings.push("One or more requested items are missing quantity and will need follow-up.");
  }

  if (items.some((item) => item.coverMarking.toLowerCase().startsWith("custom"))) {
    warnings.push("Custom lid markings usually add lead time and should be confirmed before bid close.");
  }

  if (!cleanString(input.loadTierRequirement)) {
    warnings.push("No explicit load tier was captured. Verify traffic exposure before release.");
  }

  return warnings;
}

function buildNotes(input: RFQFormInput, items: RFQResolvedItem[]): string[] {
  const notes = [
    "This packet is generated from structured RFQ data and can be saved as PDF from the browser.",
    "Packet IDs and generated dates are included so stale bid documents can be identified later.",
  ];

  if (input.babaRequired || input.buyAmericaRequired) {
    notes.push("Compliance documentation modules were included because federal sourcing flags were requested.");
  }

  if (items.some((item) => item.matchedProductId)) {
    notes.push("Matched catalog products retain direct links to cut sheets, drawings, and installation references.");
  }

  return notes;
}

function buildSalesPreview(
  input: RFQFormInput,
  requestId: string,
  packet: SubmittalPacket,
  items: RFQResolvedItem[]
): RFQSalesPreview {
  const projectName = cleanString(input.projectName) || "Untitled Project";
  const projectLabel = getApplicationLabel(input.application);
  const itemLines = items.length
    ? items
        .map((item) => {
          const productLabel =
            item.partNumber ||
            item.matchedProductName ||
            item.requestedName ||
            "TBD product";

          const detailParts = [
            item.quantity ? `Qty ${item.quantity}` : "Qty TBD",
            item.coverMarking ? `Marking: ${item.coverMarking}` : null,
            item.boltOption ? `Bolt: ${item.boltOption}` : null,
          ].filter(Boolean);

          return `- ${productLabel}${detailParts.length ? ` (${detailParts.join(" • ")})` : ""}`;
        })
        .join("\n")
    : "- Manual product review required";

  const subject = `New RFQ: ${projectName} — ${projectLabel}`;
  const body = [
    `Request ID: ${requestId}`,
    `Submittal Packet: ${packet.id}`,
    `Project: ${projectName}`,
    `Customer: ${cleanString(input.firstName)} ${cleanString(input.lastName)}`.trim(),
    `Company: ${cleanString(input.company) || "—"}`,
    `Role: ${cleanString(input.role) || "—"}`,
    `Email: ${cleanString(input.email)}`,
    `Phone: ${cleanString(input.phone) || "—"}`,
    `Application: ${projectLabel}`,
    `Load Tier: ${cleanString(input.loadTierRequirement) || "Not specified"}`,
    `Ship-to ZIP: ${cleanString(input.shipToZip)}`,
    `Bid Due: ${cleanString(input.bidDueDate) || "—"}`,
    `Needed By: ${cleanString(input.neededByDate) || "—"}`,
    `Compliance: ${[
      input.babaRequired ? "BABA" : null,
      input.buyAmericaRequired ? "Buy America" : null,
      input.publicBid ? "Public Bid" : null,
      input.approvedMfr ? "Approved Mfr" : null,
    ]
      .filter(Boolean)
      .join(", ") || "None flagged"}`,
    "Items:",
    itemLines,
    `Packet URL: ${packet.viewUrl}`,
    `Notes: ${cleanString(input.projectNotes) || "—"}`,
  ].join("\n");

  return { subject, body };
}

function validateInput(input: RFQFormInput): void {
  if (!cleanString(input.firstName)) throw new Error("First name is required.");
  if (!cleanString(input.lastName)) throw new Error("Last name is required.");
  if (!cleanString(input.email)) throw new Error("Email is required.");
  if (!cleanString(input.company)) throw new Error("Company is required.");
  if (!cleanString(input.shipToZip)) throw new Error("Ship-to ZIP is required.");
}

export function formatDateLabel(value: string): string {
  const cleaned = cleanString(value);
  if (!cleaned) return "—";

  const date = new Date(`${cleaned}T00:00:00`);
  if (Number.isNaN(date.getTime())) return cleaned;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function createRFQRecord(input: RFQFormInput): RFQRequestRecord {
  validateInput(input);

  const requestId = compactId(REQUEST_PREFIX);
  const packetId = compactId(PACKET_PREFIX);
  const createdAt = new Date().toISOString();
  const resolvedItems = resolveItems(input);
  const modules = buildPacketModules(requestId, packetId, input, resolvedItems);
  const packetWarnings = buildWarnings(input, resolvedItems);
  const packetNotes = buildNotes(input, resolvedItems);
  const uniqueDocuments = uniqueByUrl(modules.flatMap((module) => module.documents));
  const packet: SubmittalPacket = {
    id: packetId,
    generatedAt: createdAt,
    viewUrl: `/submittals/${packetId}`,
    includesPdfExport: false,
    projectName: cleanString(input.projectName) || "Untitled Project",
    application: getApplicationLabel(input.application),
    loadTierRequirement: cleanString(input.loadTierRequirement) || "Not specified",
    moduleCount: modules.length,
    documentCount: uniqueDocuments.length,
    notes: packetNotes,
    warnings: packetWarnings,
    modules,
  };

  return {
    id: requestId,
    createdAt,
    status: "new",
    crmSyncStatus: "not-configured",
    contact: {
      firstName: cleanString(input.firstName),
      lastName: cleanString(input.lastName),
      email: cleanString(input.email),
      phone: cleanString(input.phone),
      company: cleanString(input.company),
      role: cleanString(input.role),
    },
    project: {
      projectName: cleanString(input.projectName),
      projectCity: cleanString(input.projectCity),
      projectState: cleanString(input.projectState),
      shipToZip: cleanString(input.shipToZip),
      neededByDate: cleanString(input.neededByDate),
      bidDueDate: cleanString(input.bidDueDate),
      application: getApplicationLabel(input.application),
      loadTierRequirement: cleanString(input.loadTierRequirement),
      distributorPreference: cleanString(input.distributorPreference),
      projectNotes: cleanString(input.projectNotes),
    },
    requirements: {
      babaRequired: Boolean(input.babaRequired),
      buyAmericaRequired: Boolean(input.buyAmericaRequired),
      approvedMfr: Boolean(input.approvedMfr),
      substitutionAllowed: Boolean(input.substitutionAllowed),
      publicBid: Boolean(input.publicBid),
      cadRequired: Boolean(input.cadRequired),
      submittalsRequired: Boolean(input.submittalsRequired),
    },
    items: resolvedItems,
    packet,
    salesPreview: buildSalesPreview(input, requestId, packet, resolvedItems),
  };
}
