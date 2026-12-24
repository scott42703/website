import type { Role } from "./types";

export const experience: Role[] = [
  {
    id: "amd",
    organization: "AMD",
    position: "Failure Analysis Engineer",
    employmentType: "Full-time",
    location: "Secaucus, NJ",
    startDate: "2026-12",
    endDate: null,
    dateLabel: "Dec 2026 - Present",
    summary:
      "Analyzing failures in Helios, AMD's rack-scale AI platform, at the hardware level, with a specialty in the GPU switch trays.",
    responsibilities: [
      "Analyze failures in Helios racks at the hardware level, isolating faults and tracing them to root cause.",
      "Specialize in the GPU switch trays, the hardware that connects the GPUs across a rack.",
    ],
    technologies: [
      "AMD Helios",
      "GPU Switch Trays",
      "Rack-Scale AI Systems",
      "Failure Analysis",
      "Root Cause Analysis",
    ],
    accomplishments: [],
  },
  {
    id: "bloomberg",
    organization: "Bloomberg L.P.",
    position: "Data Center Engineer",
    employmentType: "Contract",
    location: "New York, NY & Northern New Jersey",
    startDate: "2026-01",
    endDate: "2026-08",
    dateLabel: "Jan 2026 - Aug 2026",
    summary:
      "Supported a global data center fleet of 40,000+ multi-vendor x86 servers, enterprise routers, and switches.",
    responsibilities: [
      "Troubleshot servers at the component, firmware, and network layer, using Splunk log analysis to isolate root cause and spot recurring failure patterns.",
      "Installed, migrated, and decommissioned server and network hardware under formal change management, and wrote runbooks for recurring work.",
    ],
    technologies: [
      "x86 Server Hardware",
      "Splunk",
      "Linux",
      "Out-of-Band Management",
      "Enterprise Routing & Switching",
    ],
    accomplishments: [],
  },
  {
    id: "ridgewood-country-club",
    organization: "Ridgewood Country Club",
    position: "Information Technology Support Assistant",
    location: "Paramus, NJ",
    startDate: "2022-05",
    endDate: "2025-12",
    dateLabel: "May 2022 - Dec 2025",
    summary:
      "Delivered end-to-end IT support for staff endpoints, network infrastructure, and connected systems across a multi-building campus.",
    responsibilities: [
      "Deployed and hardened an OpenVPN server on a cloud-hosted Linux environment, enabling encrypted remote access for staff and eliminating unsecured remote connection methods.",
      "Administered user accounts, endpoint configuration, and Microsoft 365 services, handling onboarding, offboarding, and access provisioning.",
      "Diagnosed network, wireless, and IoT faults across the campus and applied operating system and firmware patches, sustaining uptime while reducing exposure to known vulnerabilities.",
      "Delivered comprehensive IT support for host devices, keeping staff operations running across a multi-building campus.",
    ],
    technologies: [
      "OpenVPN",
      "Linux",
      "Microsoft 365",
      "Windows",
      "802.11 Wireless",
      "IoT",
      "Patch Management",
      "Endpoint Hardening",
    ],
    accomplishments: [
      "Replaced ad-hoc remote access with a hardened OpenVPN deployment, removing unsecured connection methods.",
      "Owned onboarding, offboarding, and access provisioning across Microsoft 365 for club staff.",
    ],
  },
  {
    id: "njit-research",
    organization: "New Jersey Institute of Technology",
    position: "Network & AI Research Lead",
    location: "Newark, NJ",
    startDate: "2024-05",
    endDate: "2025-06",
    dateLabel: "May 2024 - Jun 2025",
    summary:
      "Led an 8-person research team building LLM-driven automation for Cisco network device operations, from prompt design through hardware integration and evaluation.",
    responsibilities: [
      "Co-authored 3 peer-reviewed IEEE papers on prompt engineering efficacy and LLM agents for automated network configuration.",
      "Engineered a Linux-based, hardware-integrated LLM assistant that automated device management tasks, cutting emergency staffing costs 12% in internal testing.",
      "Directed evaluation methodology, code review, and publication timelines across the team, analyzing results to raise accuracy and reduce misconfiguration risk.",
      "Curated and analyzed key findings to optimize LLM prompts for network configuration tasks.",
    ],
    technologies: [
      "Python",
      "Linux",
      "Cisco IOS",
      "Large Language Models",
      "Prompt Engineering",
      "Network Automation",
    ],
    accomplishments: [
      "Reduced emergency staffing costs by 12% through automated network issue resolution (internal testing).",
      "Published 3 peer-reviewed IEEE papers from the research program.",
    ],
  },
];
