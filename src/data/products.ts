export interface Product {
    id: number;
    name: string;
    slug: string;
    category: string;
    description: string;
}

export interface Category {
    id: string;
    name: string;
}

export const categories: Category[] = [
    { id: "all", name: "All Products" },
    { id: "piping", name: "Piping Products" },
    { id: "electrical", name: "Electrical Products" },
    { id: "package", name: "Package Items" },
    { id: "equipment", name: "Equipment & Machinery" },
    { id: "steel", name: "Steel Structure" },
    { id: "mro", name: "MRO & Scaffolding" },
];

export const products: Product[] = [
    // Piping Products
    { id: 1, name: "Carbon Steel Pipes", slug: "carbon-steel-pipes", category: "piping", description: "High-quality carbon steel pipes for industrial applications, compliant with API 5L and ASTM standards." },
    { id: 2, name: "Stainless Steel Pipes", slug: "stainless-steel-pipes", category: "piping", description: "Corrosion-resistant stainless steel piping solutions for chemical and petrochemical industries." },
    { id: 3, name: "Pipe Fittings", slug: "pipe-fittings", category: "piping", description: "Complete range of fittings including elbows, tees, and reducers in both carbon and stainless steel." },
    { id: 4, name: "Flanges", slug: "flanges", category: "piping", description: "ANSI/ASME flanges (Weld Neck, Slip-on, Blind) available in various pressure ratings (150#-2500#)." },
    { id: 5, name: "Valves", slug: "valves", category: "piping", description: "Gate, globe, ball, butterfly, and check valves from leading global manufacturers." },
    { id: 6, name: "Gaskets & Seals", slug: "gaskets-seals", category: "piping", description: "Industrial gaskets and sealing solutions including spirawound and RTJ gaskets." },

    // Electrical Products
    { id: 7, name: "Power Cables", slug: "power-cables", category: "electrical", description: "Low and medium voltage power cables for industrial power distribution." },
    { id: 8, name: "Instrumentation Cables", slug: "instrumentation-cables", category: "electrical", description: "Precision cables for instrument signals and control systems, shielded against interference." },
    { id: 9, name: "Cable Trays", slug: "cable-trays", category: "electrical", description: "Heavy-duty galvanized and stainless steel cable management systems and ladder trays." },
    { id: 10, name: "Junction Boxes", slug: "junction-boxes", category: "electrical", description: "Explosion-proof (Ex d) and weatherproof (IP65+) enclosures for hazardous areas." },
    { id: 11, name: "Control Panels", slug: "control-panels", category: "electrical", description: "Custom control panel manufacturing and assembly for process automation." },
    { id: 12, name: "Instruments", slug: "instruments", category: "electrical", description: "Process instrumentation including pressure transmitters, flow meters, and temperature sensors." },

    // Package Items
    { id: 13, name: "Pump Packages", slug: "pump-packages", category: "package", description: "Complete pump systems with motors, couplings, and controls for water and chemical transfer." },
    { id: 14, name: "Compressor Packages", slug: "compressor-packages", category: "package", description: "Industrial air and gas compressor systems, skid-mounted for easy installation." },
    { id: 15, name: "HVAC Packages", slug: "hvac-packages", category: "package", description: "Industrial heating, ventilation, and cooling units tailored for harsh desert environments." },
    { id: 16, name: "Fire Fighting Systems", slug: "fire-fighting-systems", category: "package", description: "Complete fire protection packages including pumps, hydrants, and suppression systems." },

    // Equipment
    { id: 17, name: "Cranes & Hoists", slug: "cranes-hoists", category: "equipment", description: "Overhead cranes, jib cranes, and explosion-proof hoists for material handling." },
    { id: 18, name: "Heat Exchangers", slug: "heat-exchangers", category: "equipment", description: "Shell and tube, plate heat exchangers designed for high thermal efficiency." },
    { id: 19, name: "Pressure Vessels", slug: "pressure-vessels", category: "equipment", description: "Custom fabricated pressure vessels, separators, and columns ASME U-stamped." },
    { id: 20, name: "Storage Tanks", slug: "storage-tanks", category: "equipment", description: "API 650/620 storage tanks for oil, water, and chemical storage." },

    // Steel Structure
    { id: 21, name: "Structural Steel", slug: "structural-steel", category: "steel", description: "I-beams, channels, angles, and heavy structural sections for construction." },
    { id: 22, name: "Steel Buildings", slug: "steel-buildings", category: "steel", description: "Pre-engineered steel buildings (PEB) for warehouses, workshops, and industrial sheds." },
    { id: 23, name: "Pipe Racks", slug: "pipe-racks", category: "steel", description: "Modular industrial pipe rack structures and supports." },
    { id: 24, name: "Platforms & Walkways", slug: "platforms-walkways", category: "steel", description: "Access platforms, ladders, handrails, and grating systems." },

    // MRO
    { id: 25, name: "Scaffolding", slug: "scaffolding", category: "mro", description: "Complete tube-and-clamp or system scaffolding with safety accessories." },
    { id: 26, name: "Safety Equipment", slug: "safety-equipment", category: "mro", description: "PPE (helmets, gloves, boots) and site safety equipment." },
    { id: 27, name: "Hand Tools", slug: "hand-tools", category: "mro", description: "Professional grade industrial hand tools and power tools." },
    { id: 28, name: "Consumables", slug: "consumables", category: "mro", description: "Welding electrodes, grinding discs, lubricants, and general industrial supplies." },
];
