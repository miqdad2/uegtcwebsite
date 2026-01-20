import {
    Wrench,
    FileCheck,
    Flame,
    Factory,
    LucideIcon,
} from "lucide-react";

export interface Solution {
    id: string;
    slug: string;
    icon: LucideIcon;
    title: string;
    description: string;
    features: string[];
    benefits: string;
}

export const solutions: Solution[] = [
    {
        id: "epc",
        slug: "epc-project-support",
        icon: Wrench,
        title: "EPC & Project Support",
        description: "Comprehensive engineering, procurement, and construction support for industrial projects across the oil & gas, petrochemical, and power sectors.",
        features: [
            "Project management and coordination",
            "Equipment and materials procurement",
            "Vendor liaison and expediting",
            "Documentation and compliance support",
            "Spare parts management",
            "Technical specifications review",
        ],
        benefits: "Reduce project complexity and procurement timelines with our established supplier network and regional expertise.",
    },
    {
        id: "consulting",
        slug: "consulting-tpi-services",
        icon: FileCheck,
        title: "Consulting & Third-Party Inspection (TPI)",
        description: "Professional technical consultation and quality assurance services to ensure your projects meet the highest industry standards.",
        features: [
            "Technical feasibility studies",
            "Third-party inspection services",
            "Quality assurance and control",
            "Material verification and testing",
            "Compliance audits",
            "Vendor qualification assessments",
        ],
        benefits: "Gain confidence in project quality and compliance with independent verification and expert technical guidance.",
    },
    {
        id: "welding",
        slug: "auto-welding-site-services",
        icon: Flame,
        title: "Auto Welding & Site Services",
        description: "Advanced automated welding services and professional on-site support for construction and maintenance projects.",
        features: [
            "Automatic orbital welding",
            "Pipe welding services",
            "On-site fabrication support",
            "Welding procedure development",
            "Welder qualification testing",
            "Non-destructive testing (NDT)",
        ],
        benefits: "Achieve superior weld quality and consistency with our automated welding technology and certified welding professionals.",
    },
    {
        id: "fabrication",
        slug: "fabrication-installation",
        icon: Factory,
        title: "Fabrication & Installation",
        description: "In-house fabrication capabilities combined with professional installation services for structural and piping systems.",
        features: [
            "Structural steel fabrication",
            "Piping spool fabrication",
            "Equipment skid assembly",
            "Field installation services",
            "Maintenance and repair",
            "Shutdown/turnaround support",
        ],
        benefits: "Streamline your project execution with our integrated fabrication and installation capabilities, ensuring quality from shop to field.",
    },
];
