import type { Product } from "@/types/product";

export const products: Product[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // AP SERIES — ALL-PURPOSE PULL BOXES
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "ap-1012-12",
    slug: "ap-1012-12",
    name: "AP Series 10×12 Pull Box",
    partNumber: "AP1012BA12",
    family: "pull-box",
    applications: ["fiber-telecom", "electric-utility", "broadband", "campus-commercial"],
    dimensions: {
      insideLength: 10,
      insideWidth: 12,
      insideDepth: 12,
      outsideLength: 12.5,
      outsideWidth: 14.5,
      outsideDepth: 13.5,
    },
    loadTiers: ["tier-5", "tier-8"],
    weight: 28,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "open",
    coverOptions: [
      {
        id: "ap1012-cov-comm",
        markings: ["COMMUNICATIONS", "FIBER OPTIC", "TELEPHONE", "BLANK", "CUSTOM"],
        coverType: "single-piece",
        boltOptions: ["none", "penta", "security-penta"],
        loadTier: "tier-8",
        partSuffix: "T8",
      },
    ],
    accessories: [
      { id: "ems-1012", name: "EMS Marker", description: "Electronic marker system for locating", partNumber: "EMS-AP1012" },
      { id: "rack-1012", name: "Cable Rack Kit", description: "Polymer cable rack for wire management", partNumber: "CRK-1012" },
      { id: "collar-1012", name: "Extension Collar", description: "6\" depth extension collar", partNumber: "COL-1012-6" },
    ],
    compliance: {
      ansiScte77: true,
      roscompliant: true,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["ANSI/SCTE 77", "Tier 8 Load Tested"],
    },
    description:
      "The AP1012 is a compact all-purpose polymer concrete pull box suited for fiber, telecom, and low-voltage electric applications in pedestrian and light driveway exposure. Open bottom allows conduit entry from below; cover options include standard markings and bolt-down security.",
    keyFeatures: [
      "ANSI/SCTE 77 Tier 8 rated",
      "Polymer concrete — corrosion-proof, non-conductive",
      "Open bottom accepts standard conduit",
      "Penta and security bolt options",
      "Made in USA — BABA compliant",
      "Custom logo covers available",
    ],
    installationNotes: [
      "Minimum 6\" compacted stone base recommended",
      "Concrete collar required for Tier 8 roadway-adjacent installations",
      "Do not exceed rated cover load — verify traffic exposure before specifying Tier 5",
      "Conduit entries should be sealed after installation",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX1012BA12", notes: "Equivalent size" },
      { manufacturer: "Armorcast", partNumber: "A6001248", notes: "Verify dimensions" },
      { manufacturer: "Christy Concrete", partNumber: "G05-B612", notes: "Concrete alternative" },
    ],
    leadTimeClass: "stock",
    freightClass: "65",
    palletQuantity: 12,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/AP1012BA12.pdf" },
      { label: "AutoCAD (DWG)", format: "DWG", url: "/drawings/AP1012BA12.dwg" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/AP1012-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
      { label: "BABA Compliance Letter", type: "compliance", url: "/docs/baba-compliance.pdf" },
    ],
    relatedProducts: ["ap-1730-24", "ap-2436-24"],
  },

  {
    id: "ap-1730-24",
    slug: "ap-1730-24",
    name: "AP Series 17×30 Pull Box",
    partNumber: "AP1730BA24",
    family: "pull-box",
    applications: ["fiber-telecom", "electric-utility", "broadband", "municipal-dot"],
    dimensions: {
      insideLength: 17,
      insideWidth: 30,
      insideDepth: 24,
      outsideLength: 20,
      outsideWidth: 33,
      outsideDepth: 26,
    },
    loadTiers: ["tier-8", "tier-15"],
    weight: 118,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "open",
    coverOptions: [
      {
        id: "ap1730-cov-t15",
        markings: ["FIBER OPTIC", "COMMUNICATIONS", "ELECTRIC", "TELEPHONE", "BLANK", "CUSTOM"],
        coverType: "single-piece",
        boltOptions: ["none", "standard-hex", "penta", "security-penta"],
        loadTier: "tier-15",
        partSuffix: "T15",
      },
      {
        id: "ap1730-cov-t8",
        markings: ["FIBER OPTIC", "COMMUNICATIONS", "BLANK"],
        coverType: "single-piece",
        boltOptions: ["none", "penta"],
        loadTier: "tier-8",
        partSuffix: "T8",
      },
    ],
    accessories: [
      { id: "ems-1730", name: "EMS Marker", description: "Electronic marker system", partNumber: "EMS-AP1730" },
      { id: "rack-1730", name: "Cable Rack Kit", description: "2-tier polymer cable rack", partNumber: "CRK-1730" },
      { id: "collar-1730", name: "Extension Collar 6\"", description: "6\" depth extension", partNumber: "COL-1730-6" },
      { id: "collar-1730-12", name: "Extension Collar 12\"", description: "12\" depth extension", partNumber: "COL-1730-12" },
      { id: "pulling-eye", name: "Pulling Eye Insert", description: "Stainless pulling eye for wire pulling", partNumber: "PE-1730" },
    ],
    compliance: {
      ansiScte77: true,
      roscompliant: true,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["ANSI/SCTE 77", "Tier 15 Load Tested", "H-10 Equivalent"],
    },
    description:
      "The AP1730 is the most widely specified mid-size pull box for fiber, telecom, and electric utility work. Tier 15 cover rating suits driveway and lightly-trafficked installations. Two-bolt penta standard; security-penta available. Accepts collars for deeper installations.",
    keyFeatures: [
      "ANSI/SCTE 77 Tier 15 rated",
      "Most common municipal telecom standard size",
      "Extension collar system for variable depths",
      "Two-tier cable rack compatible",
      "Pulling eye inserts available",
      "Made in USA — BABA/Buy America compliant",
    ],
    installationNotes: [
      "Minimum 6\" compacted crushed stone base",
      "Concrete collar required if within wheel path",
      "Extension collars stack — verify total depth before ordering",
      "Tier 15 cover required for driveway exposure",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX1730BA24", notes: "Direct equivalent" },
      { manufacturer: "Armorcast", partNumber: "AG1730BA24J", notes: "Armorcast/Hubbell equivalent" },
      { manufacturer: "Oldcastle Precast", partNumber: "1730-24-PC", notes: "Verify wall thickness" },
    ],
    leadTimeClass: "stock",
    freightClass: "70",
    palletQuantity: 4,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/AP1730BA24.pdf" },
      { label: "AutoCAD (DWG)", format: "DWG", url: "/drawings/AP1730BA24.dwg" },
      { label: "Installation Detail (PDF)", format: "PDF", url: "/drawings/AP1730-install-detail.pdf" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/AP1730-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
      { label: "BABA Compliance Letter", type: "compliance", url: "/docs/baba-compliance.pdf" },
      { label: "Tier 15 Load Test Report", type: "test-report", url: "/docs/tier15-load-test.pdf" },
    ],
    relatedProducts: ["ap-1012-12", "ap-2436-24", "ap-2436-36"],
  },

  {
    id: "ap-2436-24",
    slug: "ap-2436-24",
    name: "AP Series 24×36 Pull Box",
    partNumber: "AP2436BA24",
    family: "pull-box",
    applications: ["fiber-telecom", "electric-utility", "municipal-dot", "traffic-signal"],
    dimensions: {
      insideLength: 24,
      insideWidth: 36,
      insideDepth: 24,
      outsideLength: 27.5,
      outsideWidth: 39.5,
      outsideDepth: 26.5,
    },
    loadTiers: ["tier-15", "tier-22"],
    weight: 185,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "open",
    coverOptions: [
      {
        id: "ap2436-cov-t22",
        markings: ["FIBER OPTIC", "COMMUNICATIONS", "ELECTRIC", "TRAFFIC SIGNAL", "IRRIGATION", "BLANK", "CUSTOM"],
        coverType: "two-piece",
        boltOptions: ["none", "standard-hex", "penta", "security-penta"],
        loadTier: "tier-22",
        partSuffix: "T22",
      },
      {
        id: "ap2436-cov-t15",
        markings: ["FIBER OPTIC", "COMMUNICATIONS", "ELECTRIC", "BLANK", "CUSTOM"],
        coverType: "single-piece",
        boltOptions: ["none", "penta"],
        loadTier: "tier-15",
        partSuffix: "T15",
      },
    ],
    accessories: [
      { id: "ems-2436", name: "EMS Marker", description: "Electronic marker system", partNumber: "EMS-AP2436" },
      { id: "rack-2436", name: "Cable Rack Kit 4-tier", description: "4-tier polymer cable rack system", partNumber: "CRK-2436-4T" },
      { id: "collar-2436-6", name: "Extension Collar 6\"", description: "6\" depth extension", partNumber: "COL-2436-6" },
      { id: "collar-2436-12", name: "Extension Collar 12\"", description: "12\" depth extension", partNumber: "COL-2436-12" },
      { id: "mousehole-2436", name: "Mousehole Kit", description: "Pre-formed conduit entry knockouts", partNumber: "MH-2436" },
    ],
    compliance: {
      ansiScte77: true,
      roscompliant: true,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["ANSI/SCTE 77", "Tier 22 Load Tested", "H-20 Equivalent"],
    },
    description:
      "The AP2436 is the go-to large-format pull box for municipal fiber, traffic signal, and electric utility applications requiring Tier 22 (H-20 equivalent) roadway-rated covers. Two-piece cover design enables single-person lid handling. Accepts full accessory line including cable racks, mouseholes, and EMS markers.",
    keyFeatures: [
      "ANSI/SCTE 77 Tier 22 (H-20 equivalent) rated",
      "Two-piece cover — no special lift equipment for lid",
      "Full mousehole/knockout options",
      "4-tier cable rack compatible",
      "Traffic signal, electric, fiber markings available",
      "Made in USA — BABA/Buy America compliant",
    ],
    installationNotes: [
      "Minimum 6\" compacted crushed stone base",
      "Concrete collar required for roadway/wheel-path installation",
      "Two-piece cover halves are individually manageable; specify locking configuration",
      "Verify conduit schedule before ordering mousehole size",
      "185 lb box — plan for two-person or mechanical installation",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX2436BA24", notes: "Direct equivalent" },
      { manufacturer: "Armorcast", partNumber: "AG2436BA24J", notes: "Armorcast/Hubbell equivalent" },
      { manufacturer: "Christy Concrete", partNumber: "G12-2436", notes: "Concrete alternative" },
    ],
    leadTimeClass: "stock",
    freightClass: "85",
    palletQuantity: 2,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/AP2436BA24.pdf" },
      { label: "AutoCAD (DWG)", format: "DWG", url: "/drawings/AP2436BA24.dwg" },
      { label: "Two-Piece Cover Detail (PDF)", format: "PDF", url: "/drawings/AP2436-cover-detail.pdf" },
      { label: "Installation Detail (PDF)", format: "PDF", url: "/drawings/AP2436-install-detail.pdf" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/AP2436-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
      { label: "BABA Compliance Letter", type: "compliance", url: "/docs/baba-compliance.pdf" },
      { label: "Tier 22 Load Test Report", type: "test-report", url: "/docs/tier22-load-test.pdf" },
    ],
    relatedProducts: ["ap-1730-24", "ap-2436-36", "ap-3648-24"],
  },

  {
    id: "ap-2436-36",
    slug: "ap-2436-36",
    name: "AP Series 24×36×36 Deep Pull Box",
    partNumber: "AP2436BA36",
    family: "pull-box",
    applications: ["fiber-telecom", "electric-utility", "municipal-dot", "traffic-signal", "broadband"],
    dimensions: {
      insideLength: 24,
      insideWidth: 36,
      insideDepth: 36,
      outsideLength: 27.5,
      outsideWidth: 39.5,
      outsideDepth: 39,
    },
    loadTiers: ["tier-15", "tier-22"],
    weight: 265,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "open",
    coverOptions: [
      {
        id: "ap2436-36-cov-t22",
        markings: ["FIBER OPTIC", "COMMUNICATIONS", "ELECTRIC", "TRAFFIC SIGNAL", "BLANK", "CUSTOM"],
        coverType: "two-piece",
        boltOptions: ["none", "standard-hex", "penta", "security-penta"],
        loadTier: "tier-22",
        partSuffix: "T22",
      },
    ],
    accessories: [
      { id: "ems-2436-36", name: "EMS Marker", description: "Electronic marker system", partNumber: "EMS-AP2436-36" },
      { id: "rack-2436-36", name: "Cable Rack Kit 6-tier", description: "6-tier polymer cable rack system", partNumber: "CRK-2436-6T" },
      { id: "mousehole-2436-36", name: "Mousehole Kit", description: "Pre-formed conduit knockouts", partNumber: "MH-2436-36" },
    ],
    compliance: {
      ansiScte77: true,
      roscompliant: true,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["ANSI/SCTE 77", "Tier 22 Load Tested"],
    },
    description:
      "Deep-body version of the AP2436 for installations requiring extra depth for cable management, splicing, or larger conduit sweeps. Same footprint as AP2436BA24 — covers are interchangeable. Preferred for fiber splice points and municipal intersections.",
    keyFeatures: [
      "36\" depth for splice and cable management",
      "Same cover as AP2436BA24 — interchangeable",
      "6-tier cable rack compatible",
      "ANSI/SCTE 77 Tier 22 rated",
      "Made in USA — BABA/Buy America compliant",
    ],
    installationNotes: [
      "Additional excavation depth required — confirm utility clearances",
      "265 lb — plan for mechanical installation (mini-excavator or vacuum truck)",
      "Concrete collar required for roadway installation",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX2436BA36", notes: "Direct equivalent" },
      { manufacturer: "Armorcast", partNumber: "AG2436BA36J", notes: "Verify availability" },
    ],
    leadTimeClass: "1-2-weeks",
    freightClass: "92.5",
    palletQuantity: 1,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/AP2436BA36.pdf" },
      { label: "AutoCAD (DWG)", format: "DWG", url: "/drawings/AP2436BA36.dwg" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/AP2436-36-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
      { label: "BABA Compliance Letter", type: "compliance", url: "/docs/baba-compliance.pdf" },
    ],
    relatedProducts: ["ap-2436-24", "ap-3648-24"],
  },

  {
    id: "ap-3648-24",
    slug: "ap-3648-24",
    name: "AP Series 36×48 Pull Box",
    partNumber: "AP3648BA24",
    family: "pull-box",
    applications: ["fiber-telecom", "electric-utility", "municipal-dot", "industrial"],
    dimensions: {
      insideLength: 36,
      insideWidth: 48,
      insideDepth: 24,
      outsideLength: 40,
      outsideWidth: 52,
      outsideDepth: 27,
    },
    loadTiers: ["tier-15", "tier-22"],
    weight: 310,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "open",
    coverOptions: [
      {
        id: "ap3648-cov-t22",
        markings: ["FIBER OPTIC", "COMMUNICATIONS", "ELECTRIC", "BLANK", "CUSTOM"],
        coverType: "two-piece",
        boltOptions: ["standard-hex", "penta", "security-penta"],
        loadTier: "tier-22",
        partSuffix: "T22",
      },
    ],
    accessories: [
      { id: "rack-3648", name: "Cable Rack Kit", description: "Heavy-duty 4-tier cable rack", partNumber: "CRK-3648-4T" },
      { id: "mousehole-3648", name: "Mousehole Kit", description: "Pre-formed conduit knockouts", partNumber: "MH-3648" },
    ],
    compliance: {
      ansiScte77: true,
      roscompliant: true,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["ANSI/SCTE 77", "Tier 22 Load Tested"],
    },
    description:
      "Large-format AP3648 is used for high-capacity fiber trunk routes, electric utility splice locations, and large municipal intersections where conduit count exceeds what a 2436 can accommodate. Two-piece cover is standard.",
    keyFeatures: [
      "Large format for high-conduit-count installations",
      "ANSI/SCTE 77 Tier 22 rated",
      "Two-piece cover standard",
      "Made in USA — BABA compliant",
    ],
    installationNotes: [
      "310 lb — mechanical installation required",
      "Concrete collar required for all vehicle-exposure installations",
      "Verify excavation dimensions with civil drawings before delivery",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX3648BA24", notes: "Direct equivalent" },
    ],
    leadTimeClass: "1-2-weeks",
    freightClass: "100",
    palletQuantity: 1,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/AP3648BA24.pdf" },
      { label: "AutoCAD (DWG)", format: "DWG", url: "/drawings/AP3648BA24.dwg" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/AP3648-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
      { label: "BABA Compliance Letter", type: "compliance", url: "/docs/baba-compliance.pdf" },
    ],
    relatedProducts: ["ap-2436-24", "ap-2436-36"],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // WB SERIES — WATER / METERING BOXES
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "wb-1012-12",
    slug: "wb-1012-12",
    name: "WB Series 10×12 Water Meter Box",
    partNumber: "WB1012BA12",
    family: "meter-box",
    applications: ["water-metering", "municipal-dot"],
    dimensions: {
      insideLength: 10,
      insideWidth: 12,
      insideDepth: 12,
      outsideLength: 12.5,
      outsideWidth: 14.5,
      outsideDepth: 13.5,
    },
    loadTiers: ["tier-5", "tier-8"],
    weight: 28,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "solid",
    coverOptions: [
      {
        id: "wb1012-cov",
        markings: ["WATER", "WATER METER", "IRRIGATION", "BLANK"],
        coverType: "single-piece",
        boltOptions: ["none", "penta"],
        loadTier: "tier-8",
        partSuffix: "T8",
      },
    ],
    accessories: [
      { id: "drain-wb1012", name: "Drain Plug", description: "1/2\" NPT drain plug for solid bottom", partNumber: "DP-WB1012" },
    ],
    compliance: {
      ansiScte77: false,
      roscompliant: true,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["AWWA M6 Compatible", "Tier 8 Load Tested"],
    },
    description:
      "Solid-bottom water meter box for residential and light commercial metering applications. Polymer concrete resists corrosion, chemical attack, and frost heave better than plastic or concrete alternatives. WATER and WATER METER cover markings standard.",
    keyFeatures: [
      "Solid bottom — no soil/groundwater intrusion",
      "Polymer concrete — frost resistant",
      "WATER / WATER METER cover markings",
      "Tier 8 for pedestrian and driveway exposure",
      "Made in USA",
    ],
    installationNotes: [
      "Solid bottom — ensure drain plug is installed or removed per local code",
      "Do not allow standing water if meter is frost-sensitive",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX1012BB12", notes: "Solid bottom equivalent" },
      { manufacturer: "Christy Concrete", partNumber: "W10-12", notes: "Concrete alternative" },
    ],
    leadTimeClass: "stock",
    freightClass: "65",
    palletQuantity: 12,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/WB1012BA12.pdf" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/WB1012-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
    ],
    relatedProducts: ["ap-1012-12"],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // TS SERIES — TRAFFIC SIGNAL / DOT PULL BOXES
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: "ts-1730-24",
    slug: "ts-1730-24",
    name: "TS Series 17×30 Traffic Signal Pull Box",
    partNumber: "TS1730BA24",
    family: "pull-box",
    applications: ["traffic-signal", "municipal-dot", "electric-utility"],
    dimensions: {
      insideLength: 17,
      insideWidth: 30,
      insideDepth: 24,
      outsideLength: 20,
      outsideWidth: 33,
      outsideDepth: 26,
    },
    loadTiers: ["tier-15", "tier-22"],
    weight: 118,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "open",
    coverOptions: [
      {
        id: "ts1730-cov-t22",
        markings: ["TRAFFIC SIGNAL", "TRAFFIC", "ELECTRIC", "BLANK", "CUSTOM"],
        coverType: "single-piece",
        boltOptions: ["penta", "security-penta"],
        loadTier: "tier-22",
        partSuffix: "T22",
      },
    ],
    accessories: [
      { id: "rack-ts1730", name: "Cable Rack Kit", description: "2-tier polymer cable rack", partNumber: "CRK-TS1730" },
      { id: "collar-ts1730", name: "Extension Collar 6\"", description: "6\" depth extension", partNumber: "COL-TS1730-6" },
    ],
    compliance: {
      ansiScte77: false,
      roscompliant: false,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["Tier 22 Load Tested", "H-20 Equivalent", "Caltrans Compatible", "MUTCD Compatible"],
    },
    description:
      "DOT-grade traffic signal pull box with Tier 22 / H-20 equivalent cover for in-roadway and intersection installations. TRAFFIC SIGNAL marking standard; security penta bolt standard for DOT applications. Accepted on most state DOT approved products lists.",
    keyFeatures: [
      "Tier 22 / H-20 equivalent cover",
      "DOT-grade security penta bolt standard",
      "TRAFFIC SIGNAL marking",
      "Caltrans / state DOT compatible",
      "Made in USA — Buy America compliant",
    ],
    installationNotes: [
      "Concrete collar required for all in-roadway installations",
      "Verify state DOT approved products list before specifying",
      "Security penta bolt required for most DOT specs — confirm local requirements",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX1730BA24", notes: "Verify DOT approval status" },
      { manufacturer: "Armorcast", partNumber: "AG1730BA24J", notes: "Hubbell equivalent" },
    ],
    leadTimeClass: "stock",
    freightClass: "70",
    palletQuantity: 4,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/TS1730BA24.pdf" },
      { label: "AutoCAD (DWG)", format: "DWG", url: "/drawings/TS1730BA24.dwg" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/TS1730-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
      { label: "Buy America Compliance Letter", type: "compliance", url: "/docs/buy-america-compliance.pdf" },
      { label: "Tier 22 Load Test Report", type: "test-report", url: "/docs/tier22-load-test.pdf" },
    ],
    relatedProducts: ["ap-1730-24", "ap-2436-24", "ts-2436-24"],
  },

  {
    id: "ts-2436-24",
    slug: "ts-2436-24",
    name: "TS Series 24×36 Traffic Signal Pull Box",
    partNumber: "TS2436BA24",
    family: "pull-box",
    applications: ["traffic-signal", "municipal-dot", "electric-utility"],
    dimensions: {
      insideLength: 24,
      insideWidth: 36,
      insideDepth: 24,
      outsideLength: 27.5,
      outsideWidth: 39.5,
      outsideDepth: 26.5,
    },
    loadTiers: ["tier-22"],
    weight: 185,
    material: "Polymer Concrete",
    color: "Gray",
    bottomType: "open",
    coverOptions: [
      {
        id: "ts2436-cov-t22",
        markings: ["TRAFFIC SIGNAL", "TRAFFIC", "ELECTRIC", "BLANK", "CUSTOM"],
        coverType: "two-piece",
        boltOptions: ["penta", "security-penta"],
        loadTier: "tier-22",
        partSuffix: "T22",
      },
    ],
    accessories: [
      { id: "rack-ts2436", name: "Cable Rack Kit 4-tier", description: "4-tier polymer cable rack", partNumber: "CRK-TS2436-4T" },
      { id: "mousehole-ts2436", name: "Mousehole Kit", description: "Pre-formed conduit knockouts", partNumber: "MH-TS2436" },
    ],
    compliance: {
      ansiScte77: false,
      roscompliant: false,
      buyAmerica: true,
      baba: true,
      madeInUSA: true,
      standards: ["Tier 22 Load Tested", "H-20 Equivalent", "Caltrans Compatible"],
    },
    description:
      "Large-format traffic signal pull box for high-conduit-count DOT intersections. Two-piece Tier 22 cover. Security penta standard.",
    keyFeatures: [
      "Two-piece Tier 22 cover",
      "Security penta standard",
      "High conduit count capacity",
      "Made in USA — Buy America compliant",
    ],
    installationNotes: [
      "Concrete collar required for roadway installation",
      "185 lb — plan two-person or mechanical installation",
    ],
    crossReferences: [
      { manufacturer: "Quazite", partNumber: "PX2436BA24", notes: "Equivalent" },
    ],
    leadTimeClass: "stock",
    freightClass: "85",
    palletQuantity: 2,
    drawings: [
      { label: "Dimensional Drawing (PDF)", format: "PDF", url: "/drawings/TS2436BA24.pdf" },
      { label: "AutoCAD (DWG)", format: "DWG", url: "/drawings/TS2436BA24.dwg" },
    ],
    documents: [
      { label: "Cut Sheet", type: "cutsheet", url: "/docs/TS2436-cutsheet.pdf" },
      { label: "Installation Instructions", type: "installation", url: "/docs/polymer-concrete-installation.pdf" },
      { label: "Buy America Compliance Letter", type: "compliance", url: "/docs/buy-america-compliance.pdf" },
    ],
    relatedProducts: ["ts-1730-24", "ap-2436-24"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByApplication(app: string): Product[] {
  return products.filter((p) => p.applications.includes(app as Application));
}

export function getProductsByFamily(family: string): Product[] {
  return products.filter((p) => p.family === family);
}

import type { Application } from "@/types/product";
