// Central site content + identity. Update the placeholder email / url / socials
// before going live (flagged in the plan under "open items").

export const site = {
  name: "Subham",
  role: "Senior Product Designer",
  tagline: "crafting secure, human-centered SaaS experiences",
  location: "Pune, India",
  // ⚠️ placeholders — replace with real values before launch
  email: "hello@yourdomain.com",
  url: "https://subham.design",
  availability: "Open to senior product design roles",
  socials: {
    linkedin: "https://www.linkedin.com/",
    dribbble: "#",
    resume: "/subham-resume.pdf",
  },
  // "Designed & Shipped" strip — enterprise security surfaces
  shipped: [
    "SAML SSO",
    "SCIM Provisioning",
    "MFA / 2FA",
    "Secure Share",
    "DLP & PII",
    "Access Governance",
    "User Management",
  ],
  experience: [
    { role: "Senior Product Designer", company: "miniOrange · Atlassian Plugins", period: "2026 — Now" },
    { role: "Product Designer", company: "miniOrange", period: "2024 — 2026" },
    { role: "Product Designer", company: "Previous Startup", period: "2018 — 2024" },
  ],
  counters: [
    { value: 7, suffix: "+", label: "years of design experience" },
    { value: 12, suffix: "", label: "Atlassian plugins in portfolio" },
    { value: null, display: "3-in-1", label: "product · marketing · motion" },
  ],
} as const;

export type Site = typeof site;
