import type { AppIcon } from "@/components/ui/icons"
import { BadgeCheck, Mic, Presentation, Trophy, HeartHandshake } from "@/components/ui/icons"

/* ------------------------------------------------------------------
 * Certificates
 *
 * To add one:
 *   1. Put the image in public/certificates/<category>/<slug>.webp
 *      plus a small <slug>-thumb.webp (about 640px wide).
 *   2. Add an entry below. Categories with no entries are hidden.
 *
 * That's it — every entry automatically joins the looping Featured
 * carousel (newest first), the category tabs and the counters.
 * ------------------------------------------------------------------ */

export type CertificateCategory = "courses" | "events" | "workshops" | "competitions" | "leadership"

export interface CategoryInfo {
  id: CertificateCategory
  label: string
  short: string
  blurb: string
  icon: AppIcon
  gradient: string
  chip: string
}

export const CERTIFICATE_CATEGORIES: CategoryInfo[] = [
  {
    id: "courses",
    label: "Courses & Certifications",
    short: "Courses",
    blurb: "Online courses and professional certifications.",
    icon: BadgeCheck,
    gradient: "tone-blue",
    chip: "tone-chip tone-blue",
  },
  {
    id: "events",
    label: "Events & Symposiums",
    short: "Events",
    blurb: "Tech talks, meetups, conferences and research symposiums.",
    icon: Mic,
    gradient: "tone-red",
    chip: "tone-chip tone-red",
  },
  {
    id: "workshops",
    label: "Workshops & Seminars",
    short: "Workshops",
    blurb: "Hands-on trainings, workshops and info sessions.",
    icon: Presentation,
    gradient: "tone-green",
    chip: "tone-chip tone-green",
  },
  {
    id: "competitions",
    label: "Competitions & Awards",
    short: "Awards",
    blurb: "Hackathons, contests and recognitions.",
    icon: Trophy,
    gradient: "tone-yellow",
    chip: "tone-chip tone-yellow",
  },
  {
    id: "leadership",
    label: "Leadership & Service",
    short: "Leadership",
    blurb: "Organization roles and volunteer work.",
    icon: HeartHandshake,
    gradient: "tone-grey",
    chip: "tone-chip tone-grey",
  },
]

export interface Certificate {
  slug: string
  title: string
  issuer: string
  category: CertificateCategory
  /** ISO date (YYYY-MM-DD) the certificate was given. */
  date: string
  /** Wording on the certificate, e.g. "Certificate of Attendance". */
  kind: string
  /** Your role, e.g. Participant, Attendee, Speaker, Organizer. */
  role: string
  location?: string
  note?: string
  /** Link to verify the credential online, if there is one. */
  credentialUrl?: string
  image: { w: number; h: number; blur: string }
}

export const CERTIFICATES: Certificate[] = [
  {
    slug: "uic-efficiadmin-appreciation",
    title: "EfficiAdmin — Automated Administrative Workflow System",
    issuer: "UIC College of Computer Studies",
    category: "competitions",
    date: "2026-02-04",
    kind: "Certificate of Appreciation",
    role: "Contributor",
    note: "Recognition for contributing to the development of EfficiAdmin for the College of Computer Studies.",
    image: {
      w: 1536,
      h: 1024,
      blur: "data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAwAgCdASoQAAsAA4BaJZACdH8AGCb4gkvwYAD+9STZi4pBovPG7/Lc2yvLImZxxZKP6SYYVp28T5DemVb/xq7NqZhmbwAA",
    },
  },
  {
    slug: "google-ai-job-search",
    title: "Accelerate Your Job Search with AI",
    issuer: "Google",
    category: "courses",
    date: "2026-12-03",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/27AXCGU79GNA",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAADQAQCdASoQAAwAA4BaJaQAAxf8Ks0RAAD+9yQ4Qm1uN5wt0Pofc0PpsAAAAA==",
    },
  },
  {
    slug: "google-cybersecurity-networks",
    title: "Connect and Protect: Networks and Network Security",
    issuer: "Google",
    category: "courses",
    date: "2026-12-03",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/M1WUIFOJI1SQ",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAADwAQCdASoQAAwAA4BaJaQAAxf8K0hHegAA/vckOEOcLcHIYtEBfIUO4YAAAA==",
    },
  },
  {
    slug: "google-cybersecurity-security-risks",
    title: "Play It Safe: Manage Security Risks",
    issuer: "Google",
    category: "courses",
    date: "2026-12-03",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/A17QDETTJZXK",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAADQAQCdASoQAAwAA4BaJaQAAxf8Ks0RAAD+9yQ4Q5wtzsQhOxPEwVIx2AAAAA==",
    },
  },
  {
    slug: "google-cybersecurity-foundations",
    title: "Foundations of Cybersecurity",
    issuer: "Google",
    category: "courses",
    date: "2026-12-02",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/W5DO0J8BTTCT",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAADQAQCdASoQAAwAA4BaJaQAAxf8Ks0RAAD+9yQ4Qm1uN5wt0Pofc0PpsAAAAA==",
    },
  },
  {
    slug: "google-ux-social-good-jobs",
    title: "Design a User Experience for Social Good & Prepare for Jobs",
    issuer: "Google",
    category: "courses",
    date: "2026-12-02",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/6X5RCS16XYS8",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAAAQAgCdASoQAAwAA4BaJaQAA1HP6Kt6L/QAAP73C6yMNtN0XgfcuyfCp1AAAA==",
    },
  },
  {
    slug: "google-ux-dynamic-ui-websites",
    title: "Build Dynamic User Interfaces (UI) for Websites",
    issuer: "Google",
    category: "courses",
    date: "2026-12-02",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/0IOZB8W9EJDZ",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAgCdASoQAAwAA4BaJaQAA1HP6INna9AAAP73C6yMNtN0Xx5oQkgp0pWgJX2oAAA=",
    },
  },
  {
    slug: "google-ux-high-fidelity-figma",
    title: "Create High-Fidelity Designs and Prototypes in Figma",
    issuer: "Google",
    category: "courses",
    date: "2026-12-02",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/Y4EDKB8Z6HBM",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAAAQAgCdASoQAAwAA4BaJaQAA1HP65xmUAgAAP73C6yMNtN0Z1WD4bejlhRgAA==",
    },
  },
  {
    slug: "google-ux-research-test-concepts",
    title: "Conduct UX Research and Test Early Concepts",
    issuer: "Google",
    category: "courses",
    date: "2026-11-23",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/PPCDGVJW1YHP",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAgCdASoQAAwAA4BaJaQAA1HP6INna9AAAP73C6yMNtN0Xx5oQkgp0pWgJX2oAAA=",
    },
  },
  {
    slug: "google-ux-wireframes-lofi-prototypes",
    title: "Build Wireframes and Low-Fidelity Prototypes",
    issuer: "Google",
    category: "courses",
    date: "2026-11-23",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/L0RNEG6BJVU1",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAgCdASoQAAwAA4BaJaQAA1HP6INna9AAAP73C6yMNtN0Xx5oQkgp0pWgJX2oAAA=",
    },
  },
  {
    slug: "google-ux-empathize-define-ideate",
    title: "Start the UX Design Process: Empathize, Define, and Ideate",
    issuer: "Google",
    category: "courses",
    date: "2026-11-23",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/DCFZ9L1AO1KA",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAAAQAgCdASoQAAwAA4BaJaQAA1HP6Kt6L/QAAP73C6yMNtN0XgfcuyfCp1AAAA==",
    },
  },
  {
    slug: "google-ux-foundations",
    title: "Foundations of User Experience (UX) Design",
    issuer: "Google",
    category: "courses",
    date: "2026-11-23",
    kind: "Course Certificate",
    role: "Completed",
    note: "Online course authorized by Google, offered through Coursera.",
    credentialUrl: "https://coursera.org/verify/OMKSERUTAIHO",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAgCdASoQAAwAA4BaJaQAA1HP6INna9AAAP73C6yMNtN0Xx5oQkgp0pWgJX2oAAA=",
    },
  },
  {
    slug: "google-prompting-essentials-specialization",
    title: "Google Prompting Essentials",
    issuer: "Google",
    category: "courses",
    date: "2026-05-06",
    kind: "Specialization Certificate",
    role: "Completed",
    note: "Four-course Specialization developed by Google, with hands-on AI prompting practice.",
    credentialUrl: "https://coursera.org/verify/specialization/MM0QMQFZ34EY",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoQAAwAA4BaJZwAAsf6wV4MMAAA/uAJ8b8dWjmh7BYL66NoncYj+TPzNpENyNYEPkTXfNbnhAA=",
    },
  },
  {
    slug: "google-prompting-ai-creative-partner",
    title: "Use AI as a Creative or Expert Partner",
    issuer: "Google",
    category: "courses",
    date: "2026-05-06",
    kind: "Course Certificate",
    role: "Completed",
    note: "Part of the Google Prompting Essentials Specialization.",
    credentialUrl: "https://coursera.org/verify/H33PMC5MODSQ",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADwAQCdASoQAAwAA4BaJaQAA1HP63OsxoAA/vcLrIw203RnVYYGkwFCyeYFFHTYAAA=",
    },
  },
  {
    slug: "google-prompting-data-analysis-presentations",
    title: "Speed Up Data Analysis and Presentation Building",
    issuer: "Google",
    category: "courses",
    date: "2026-05-04",
    kind: "Course Certificate",
    role: "Completed",
    note: "Part of the Google Prompting Essentials Specialization.",
    credentialUrl: "https://coursera.org/verify/ZUZ73XTWJAUE",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAgCdASoQAAwAA4BaJaQAA1HP6INna9AAAP73C6yMNtN0Xx5oQkgp0pWgJX2oAAA=",
    },
  },
  {
    slug: "google-prompting-everyday-work-tasks",
    title: "Design Prompts for Everyday Work Tasks",
    issuer: "Google",
    category: "courses",
    date: "2026-04-28",
    kind: "Course Certificate",
    role: "Completed",
    note: "Part of the Google Prompting Essentials Specialization.",
    credentialUrl: "https://coursera.org/verify/TLIQWY0S7EZO",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAgCdASoQAAwAA4BaJaQAA1HP6INna9AAAP73C6yMNtN0Xx5oQkgp0pWgJX2oAAA=",
    },
  },
  {
    slug: "google-prompting-like-a-pro",
    title: "Start Writing Prompts like a Pro",
    issuer: "Google",
    category: "courses",
    date: "2026-04-28",
    kind: "Course Certificate",
    role: "Completed",
    note: "Part of the Google Prompting Essentials Specialization.",
    credentialUrl: "https://coursera.org/verify/MEVJ3A0NQR8H",
    image: {
      w: 1600,
      h: 1236,
      blur: "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAAAQAgCdASoQAAwAA4BaJaQAA1HP6vQGjLnAAP73C6yMNtN0Xx54i8iFU9OdpSAAAAA=",
    },
  },
  {
    slug: "freecodecamp-responsive-web-design",
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    category: "courses",
    date: "2025-06-06",
    kind: "Developer Certification",
    role: "Completed",
    note: "Representing approximately 300 hours of work.",
    credentialUrl:
      "https://www.freecodecamp.org/certification/fcc-2d5eebe4-21b3-45a7-a666-c1fc45a0c798/responsive-web-design",
    image: {
      w: 973,
      h: 657,
      blur: "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADQAQCdASoQAAsAA4BaJaQAAudh0kGQAAD9479ZJ/P5/oMn0Ws+BvpYccLPr4grWNJBOXAasKat12cPtx+0hmWU9zvrzRc27d1GGyAA",
    },
  },
  {
    slug: "codesignal-llms-basic-prompting",
    title: "Understanding LLMs and Basic Prompting Techniques",
    issuer: "CodeSignal",
    category: "courses",
    date: "2025-06-16",
    kind: "Course Certificate",
    role: "Completed",
    note: "Part of the “Prompt Engineering for Everyone” learning path.",
    credentialUrl: "https://codesignal.com/learn/certificates/cmblgbefy005klb04cvlswk4n/courses/74",
    image: {
      w: 750,
      h: 563,
      blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoQAAwAA4BaJZwAAvb3k7IkAAD+9ygUt9B/Ry2pv933fXS/ME565trzibUY45xIm2oQAA==",
    },
  },
  {
    slug: "gdg-uic-google-ai-studio-workshop",
    title: "Google AI Studio Workshop",
    issuer: "Google Developer Groups On Campus – UIC",
    category: "workshops",
    date: "2025-02-26",
    kind: "Certificate of Participation",
    role: "Participant",
    image: {
      w: 842,
      h: 595,
      blur: "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAACQAQCdASoQAAsAA4BaJbCzAAqQBXAA/vCy8WzvdcrCwNvIi14krox1S53PAs1AWr4oea3sFOaS6FPgAAA=",
    },
  },
  {
    slug: "uic-intelliux-ai-ui-ux-workshop",
    title: "IntelliUX: AI in UI/UX Design Workshop",
    issuer: "UIC College of Computer Studies",
    category: "workshops",
    date: "2026-02-18",
    kind: "Certificate of Participation",
    role: "Participant",
    location: "Laboratory 205, University of the Immaculate Conception, Davao City",
    note: "Exploring the integration of Artificial Intelligence in user interface and user experience design.",
    image: {
      w: 1600,
      h: 1131,
      blur: "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAQAgCdASoQAAsAA4BaJZAC7ADwRRv1jQGAAP6YX3ZZZA9gt6pvxCqoq1TA9ZxpInkVjE+DercRlCs5NLPOogwTFCjWPHRpnSa1HMmhskyWpJo0J3DCg1toAAA=",
    },
  },
  {
    slug: "psits-xi-festival-of-talents-2025",
    title: "PSITS Region XI Festival of Talents 2025",
    issuer: "PSITS Region XI",
    category: "leadership",
    date: "2025-03-16",
    kind: "Certificate of Appreciation",
    role: "Esports Technical Director",
    location: "University of the Immaculate Conception, Davao City",
    note: "Theme: “Future Ready ITE: Shaping the Digital Future of IT Students in Davao Region.”",
    image: {
      w: 1600,
      h: 1132,
      blur: "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAAAQAgCdASoQAAsAA4BaJZACdADGo7Ipy1IAAP6bu5t2sBR7vMuKZq4jvTYOnvITgBagQbDfKt4sZGFJq1GY+chCIpH6Z+zQsJyU3mHrTF4oZ3R0fzAqj1GJCquQlBAA3/+AqQAA",
    },
  },
  {
    slug: "dlsu-ibeht-research-talks",
    title: "IBEHT Research Talks: From Concept to Commerce — The Journey of Innovating Healthcare Products",
    issuer: "De La Salle University – IBEHT",
    category: "events",
    date: "2024-05-31",
    kind: "Certificate of Attendance",
    role: "Attendee",
    location: "Henry Sy Sr. Hall, De La Salle University, Manila",
    note: "Institute of Biomedical Engineering and Health Technologies research talk series.",
    image: {
      w: 1600,
      h: 1130,
      blur: "data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAADwAQCdASoQAAsAA4BaJYgAAujdrIYa4YAA/thuLM5YuCpWq6dH4eImtlNye2Tc2UfLiuIOC2boJZ1vIIcHfQZYrdFhOKPnB7/6cQQA",
    },
  },
  {
    slug: "jugph-meetup-9-modern-api",
    title: "JUG PH Meetup #9: Modern API Development",
    issuer: "Java User Group Philippines",
    category: "events",
    date: "2024-05-29",
    kind: "Certificate of Attendance",
    role: "Attendee",
    location: "Orange & Bronze Software Labs, Makati City",
    image: {
      w: 1600,
      h: 1131,
      blur: "data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAADwAQCdASoQAAsAA4BaJZgCdAED3mJdwgAA/t2SN/rT+2/DbiWDUm5DrzhqW6t5PeBxL3Bnui6KAzngekumNxrzwl3ujrReB8VCVHxJLCHDuWbJVwQKeVwAAAA=",
    },
  },
  {
    slug: "jugph-meetup-jcp-25th",
    title: "JUG PH Meetup: Java Community Process 25th Celebration",
    issuer: "Java User Group Philippines",
    category: "events",
    date: "2024-04-05",
    kind: "Certificate of Attendance",
    role: "Attendee",
    location: "Orange & Bronze Software Labs, Makati City",
    image: {
      w: 1600,
      h: 1131,
      blur: "data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAADwAQCdASoQAAsAA4BaJYgCdADpuOhJ98AA/t2S2bh7rWAT7FzFnN87VtntcimbpGmMPgHLxYwxA6lGqUDX3LZqg0/QGMWKZu+4c7gxH5yOofqqg4p2QAAA",
    },
  },
  {
    slug: "fwdp-sheisfwdp-community-day",
    title: "#SheIsFWDP Monthly Community Day",
    issuer: "Filipino Web Development Peers",
    category: "events",
    date: "2024-03-31",
    kind: "Certificate of Recognition",
    role: "Participant",
    image: {
      w: 1600,
      h: 1132,
      blur: "data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwAgCdASoQAAsAA4BaJbAC7AEPh6tfem6NAAD+5628xbax0HJeiDE1Ey1PKOfbOimhQ0pR5uZvvaiUNGjzp+ibJZDZhOSVcOOAV5kFEbUjszTYneTQAA==",
    },
  },
  {
    slug: "devcon-techkwentuhan-cross-platform",
    title: "TechKwentuhan: Choosing Between Cross-Platform and Native App Development",
    issuer: "DEVCON Davao Chapter",
    category: "events",
    date: "2024-02-07",
    kind: "Certificate of Participation",
    role: "Participant",
    note: "Talk by Godynheil Quisto, senior Android developer.",
    image: {
      w: 1080,
      h: 763,
      blur: "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADwAQCdASoQAAsAA4BaJZACdADp4Srsf2AA/uXQIkIkRlZv9B5cxMqrfuDfdTWWE46uG4MpV3xvV9ll0Vrsl0XiwAA=",
    },
  },
  {
    slug: "devcon-techkwentuhan-figma-extended",
    title: "TechKwentuhan: Figma Extended",
    issuer: "DEVCON Davao Chapter",
    category: "events",
    date: "2023-12-10",
    kind: "Certificate of Participation",
    role: "Participant",
    note: "With Ria Cordero, Founder/Creatives Lead of DICE.",
    image: {
      w: 1080,
      h: 763,
      blur: "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAQCdASoQAAsAA4BaJZACdADp/B+AiQAA/uXQIkIkRlZv9B2U1UAPtG8Ac+TlhV5mTHyVoyf727moJ/SmeA55VAAAAA==",
    },
  },
  {
    slug: "marian-tbi-pitching",
    title: "Info Session on Pitching",
    issuer: "MARIAN Technology Business Incubator",
    category: "workshops",
    date: "2026-02-14",
    kind: "Certificate of Participation",
    role: "Participant",
    location: "ITRC, University of the Immaculate Conception, Davao City",
    image: {
      w: 1600,
      h: 1131,
      blur: "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAACwAQCdASoQAAsAA4BaJaQAApK1g1wAAP72bgJUhZ/Qvdmw72uaebj0JpaQn5DNVVQCNyOAAAA=",
    },
  },
  {
    slug: "uic-vibe-video-editing",
    title: "Basic Video Editing using Adobe Premiere Pro",
    issuer: "UIC VIBE Club",
    category: "workshops",
    date: "2024-04-20",
    kind: "Certificate of Participation",
    role: "Participant",
    location: "ITRC Training Center, University of the Immaculate Conception",
    image: {
      w: 1600,
      h: 1131,
      blur: "data:image/webp;base64,UklGRnQAAABXRUJQVlA4IGgAAADwAQCdASoQAAsAA4BaJagCdAEMxFBTgtAA/VPgv+ADXvwobNvzBsWAuIjY332KDsWFasQNJM48u7VepLcGAwSYJ885d1Qy7EG2ojdrO23mjX5VMMeo7aXRkJXfk8DXvAYhLlYvzgAAAA==",
    },
  },
  {
    slug: "gdsc-uic-astro-workshop",
    title: "Astronomical Workshop: Build Websites at Light Speed",
    issuer: "Google Developer Student Clubs – UIC",
    category: "workshops",
    date: "2024-04-18",
    kind: "Certificate of Participation",
    role: "Participant",
    image: {
      w: 1600,
      h: 1130,
      blur: "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAABwAQCdASoQAAsAA4BaJZmHgAGIAAD+8FdgCuD6kCu+06he+8qWKFlzk25Tb/uk/WmLAAAA",
    },
  },
]

export const certificateSrc = (c: Certificate, thumb = false) =>
  `/certificates/${c.category}/${c.slug}${thumb ? "-thumb" : ""}.webp`

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** "2024-05-31" → "May 31, 2024" (string math, so server and browser always agree). */
export const formatCertDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}
