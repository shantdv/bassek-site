import type { ProductFamily } from "@/types/product";

export interface RFQLineItemInput {
  partNumber: string;
  name: string;
  quantity: string;
  coverMarking: string;
  boltOption: string;
  notes: string;
}

export interface RFQFormInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
  projectName: string;
  projectCity: string;
  projectState: string;
  shipToZip: string;
  neededByDate: string;
  bidDueDate: string;
  lineItems: RFQLineItemInput[];
  babaRequired: boolean;
  buyAmericaRequired: boolean;
  approvedMfr: boolean;
  substitutionAllowed: boolean;
  publicBid: boolean;
  application: string;
  loadTierRequirement: string;
  distributorPreference: string;
  projectNotes: string;
  cadRequired: boolean;
  submittalsRequired: boolean;
}

export interface RFQContact {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  role: string;
}

export interface RFQProject {
  projectName: string;
  projectCity: string;
  projectState: string;
  shipToZip: string;
  neededByDate: string;
  bidDueDate: string;
  application: string;
  loadTierRequirement: string;
  distributorPreference: string;
  projectNotes: string;
}

export interface RFQRequirements {
  babaRequired: boolean;
  buyAmericaRequired: boolean;
  approvedMfr: boolean;
  substitutionAllowed: boolean;
  publicBid: boolean;
  cadRequired: boolean;
  submittalsRequired: boolean;
}

export interface RFQResolvedItem {
  lineId: string;
  partNumber: string;
  requestedName: string;
  quantity: number | null;
  coverMarking: string;
  boltOption: string;
  notes: string;
  matchedProductId?: string;
  matchedProductSlug?: string;
  matchedProductName?: string;
  matchedFamily?: ProductFamily;
  matchedLoadTiers: string[];
  matchedApplications: string[];
}

export interface PacketDocumentRef {
  label: string;
  url: string;
  source: "drawing" | "document";
  productPartNumber?: string;
  format?: string;
  documentType?: string;
}

export interface SubmittalPacketModule {
  id: string;
  title: string;
  kind:
    | "cover-sheet"
    | "quote-summary"
    | "product-summary"
    | "cutsheet"
    | "drawing"
    | "load-compliance"
    | "installation"
    | "manual-review";
  description: string;
  includedBecause: string;
  documents: PacketDocumentRef[];
}

export interface SubmittalPacket {
  id: string;
  generatedAt: string;
  viewUrl: string;
  includesPdfExport: boolean;
  projectName: string;
  application: string;
  loadTierRequirement: string;
  moduleCount: number;
  documentCount: number;
  notes: string[];
  warnings: string[];
  modules: SubmittalPacketModule[];
}

export interface RFQSalesPreview {
  subject: string;
  body: string;
}

export interface RFQRequestRecord {
  id: string;
  createdAt: string;
  status: "new";
  crmSyncStatus: "not-configured" | "pending" | "synced" | "failed";
  contact: RFQContact;
  project: RFQProject;
  requirements: RFQRequirements;
  items: RFQResolvedItem[];
  packet: SubmittalPacket;
  salesPreview: RFQSalesPreview;
}

export interface RFQSubmissionResponse {
  request: RFQRequestRecord;
  packet: SubmittalPacket;
  salesPreview: RFQSalesPreview;
}
