import type { Certification } from "./types";

export const certifications: Certification[] = [
  {
    id: "comptia-security-plus",
    name: "CompTIA Security+",
    issuer: "CompTIA",

    // Anything left null is omitted from the UI rather than shown empty.
    issueDate: "Jan 2024",
    expirationDate: "Jan 2027",
    credentialId: "0GGFQVMRCJ11QJKW",
    verificationUrl: null,
    badgeImage: null,

    description:
      "Exam SY0-701. Covers threats and vulnerabilities, security architecture, secure operations, incident response, and governance and compliance.",
  },
];
