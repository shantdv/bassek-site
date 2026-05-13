import type { LoadTier, Application, ProductFamily } from "@/types/product";

export function loadTierLabel(tier: LoadTier): string {
  const labels: Record<LoadTier, string> = {
    "tier-5": "Tier 5",
    "tier-8": "Tier 8",
    "tier-15": "Tier 15",
    "tier-22": "Tier 22",
    "h20": "H-20",
  };
  return labels[tier];
}

export function loadTierDescription(tier: LoadTier): string {
  const descriptions: Record<LoadTier, string> = {
    "tier-5": "Non-traffic (interior, off-pavement)",
    "tier-8": "Pedestrian / light vehicle",
    "tier-15": "Driveway / slow traffic",
    "tier-22": "Roadway / H-20 equivalent",
    "h20": "AASHTO H-20 highway load",
  };
  return descriptions[tier];
}

export function applicationLabel(app: Application): string {
  const labels: Record<Application, string> = {
    "fiber-telecom": "Fiber / Telecom",
    "electric-utility": "Electric Utility",
    "water-metering": "Water / Metering",
    "traffic-signal": "Traffic Signal",
    "municipal-dot": "Municipal / DOT",
    "industrial": "Industrial",
    "broadband": "Broadband Deployment",
    "campus-commercial": "Campus / Commercial",
  };
  return labels[app];
}

export function familyLabel(family: ProductFamily): string {
  const labels: Record<ProductFamily, string> = {
    "pull-box": "Pull Box",
    "handhole": "Handhole",
    "vault": "Vault",
    "meter-box": "Meter Box",
    "splice-box": "Splice Box",
    "cover": "Cover / Lid",
  };
  return labels[family];
}

export function trafficExposureToLoadTier(
  exposure: "pedestrian" | "driveway" | "roadway" | "none"
): LoadTier {
  const map: Record<string, LoadTier> = {
    none: "tier-5",
    pedestrian: "tier-8",
    driveway: "tier-15",
    roadway: "tier-22",
  };
  return map[exposure];
}

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatDimensions(l: number, w: number, d: number): string {
  return `${l}" × ${w}" × ${d}"`;
}
