export type Application =
  | "fiber-telecom"
  | "electric-utility"
  | "water-metering"
  | "traffic-signal"
  | "municipal-dot"
  | "industrial"
  | "broadband"
  | "campus-commercial";

export type ProductFamily =
  | "pull-box"
  | "handhole"
  | "vault"
  | "meter-box"
  | "splice-box"
  | "cover";

export type LoadTier = "tier-5" | "tier-8" | "tier-15" | "tier-22" | "h20";

export type BottomType = "open" | "solid" | "knockouts";

export type CoverType =
  | "single-piece"
  | "two-piece"
  | "hinged"
  | "recessed";

export type BoltOption =
  | "none"
  | "standard-hex"
  | "penta"
  | "security-penta"
  | "tamper-resistant";

export interface Dimensions {
  insideLength: number;  // inches
  insideWidth: number;   // inches
  insideDepth: number;   // inches
  outsideLength?: number;
  outsideWidth?: number;
  outsideDepth?: number;
}

export interface CoverOption {
  id: string;
  markings: string[];   // e.g. ["FIBER OPTIC", "COMMUNICATIONS", "BLANK"]
  coverType: CoverType;
  boltOptions: BoltOption[];
  loadTier: LoadTier;
  partSuffix: string;
}

export interface Accessory {
  id: string;
  name: string;
  description: string;
  partNumber: string;
}

export interface ComplianceInfo {
  ansiScte77?: boolean;
  roscompliant?: boolean;
  buyAmerica?: boolean;
  baba?: boolean;   // Build America, Buy America Act
  madeInUSA?: boolean;
  standards: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  partNumber: string;
  family: ProductFamily;
  applications: Application[];
  dimensions: Dimensions;
  loadTiers: LoadTier[];
  weight: number;   // lbs
  material: string;
  color: string;
  bottomType: BottomType;
  coverOptions: CoverOption[];
  accessories: Accessory[];
  compliance: ComplianceInfo;
  description: string;
  keyFeatures: string[];
  installationNotes: string[];
  crossReferences: CrossReference[];
  leadTimeClass: "stock" | "1-2-weeks" | "3-4-weeks" | "custom";
  freightClass: string;
  palletQuantity: number;
  drawings: DrawingFile[];
  documents: DocumentFile[];
  relatedProducts: string[];  // product slugs
  metaTitle?: string;
  metaDescription?: string;
}

export interface CrossReference {
  manufacturer: string;
  partNumber: string;
  notes?: string;
}

export interface DrawingFile {
  label: string;
  format: "DWG" | "DXF" | "PDF" | "STEP" | "Revit";
  url: string;
}

export interface DocumentFile {
  label: string;
  type: "cutsheet" | "installation" | "compliance" | "warranty" | "test-report" | "submittal";
  url: string;
}

export type SelectorApplication = Application;

export interface SelectorAnswers {
  application?: Application;
  trafficExposure?: "pedestrian" | "driveway" | "roadway" | "none";
  insideLengthMin?: number;
  insideWidthMin?: number;
  insideDepthMin?: number;
  bottomType?: BottomType;
  coverMarking?: string;
  boltRequired?: boolean;
  quantity?: number;
  shipToZip?: string;
  cadRequired?: boolean;
  babaRequired?: boolean;
  urgency?: "stock" | "standard" | "project";
}

export interface SelectorResult {
  recommendedProducts: Product[];
  recommendedCovers: CoverOption[];
  loadTier: LoadTier;
  notes: string[];
  warnings: string[];
  submittalReady: boolean;
}
