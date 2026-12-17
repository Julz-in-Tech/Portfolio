// All the content on the site lives here. Edit this file to update the portfolio.

export const GITHUB_USER = "Julz-in-Tech";

export const profile = {
  name: "Julia Moyo",
  role: "Full Stack Software Developer",
  location: "Johannesburg, South Africa",
  tagline: "Coding the life I once journaled about.",
  github: `https://github.com/${GITHUB_USER}`,
  linkedin: "https://www.linkedin.com/in/julia-moyo-57444232b",
  // Put the PDF in public/ with exactly this name. The download buttons appear once it exists.
  cv: "./Julia-Moyo-CV.pdf",
  // Words cycled through in the hero: "I build ___"
  builds: [
    "full stack web apps",
    "security tooling",
    "accessible AI",
    "things that actually ship",
  ],
};

export type Category = "fullstack" | "ai" | "security";

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full stack" },
  { id: "ai", label: "AI" },
  { id: "security", label: "Security" },
];

export type Project = {
  slug: string;
  name: string;
  blurb: string;
  detail: string;
  stack: string[];
  categories: Category[];
  repo?: string;
  repoLabel?: string;
  live?: string;
  badge?: string;
};

const gh = (repo: string) => `https://github.com/${GITHUB_USER}/${repo}`;

export const projects: Project[] = [
  {
    slug: "siyakhula",
    name: "Siyakhula",
    blurb: "AI-verified crop funding on Solana, so small-scale African farmers can reach investors.",
    detail:
      "Farmers sign up by speaking instead of filling in forms. Gemini checks their collateral and crop photos, and a smart contract releases the money one milestone at a time, with 70% of the payout going to the farmer. A hackathon prototype built with my team.",
    stack: ["React", "TypeScript", "Solana", "Rust / Anchor", "Gemini", "ElevenLabs", "Supabase"],
    categories: ["fullstack", "ai"],
    repo: "https://github.com/Aaliyah5D/siyakhula",
    // Add the track name here once you have it, e.g. "1st place, <track> track · Dev3pack ..."
    badge: "1st place in our track · Dev3pack Global Hackathon 2026",
  },
  {
    slug: "kingapesa",
    name: "KingaPesa",
    blurb: "Supporting family across borders, with clear fees, three languages and patchy signal in mind.",
    detail:
      "Send money home and see the fee, the rate and what arrives before you confirm, or cover a need directly with airtime, electricity or a grocery voucher. Works in English, isiZulu and Shona, survives dropped connections without sending twice, and lets recipients protect their balance with a safety PIN. A hackathon prototype with simulated payments.",
    stack: ["React", "Vite", "Python", "FastAPI", "SQLite", "Pytest"],
    categories: ["fullstack", "security"],
    repo: gh("kinga-pesa"),
    live: "https://kinga-pesa.vercel.app",
    badge: "3rd place · Mukuru SheHacks 2026",
  },
  {
    slug: "mb-aviation",
    name: "MB Aviation Solutions",
    blurb: "Company website for an aviation services business at Lanseria International Airport.",
    detail:
      "Explains how the company arranges and pays for fuel, airport services and trip support for VVIP and operational aircraft. As you scroll, an altitude gauge takes you from 38,000 feet above the clouds down to the ground at the contact form.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Framer Motion", "Playwright"],
    categories: ["fullstack"],
    repo: gh("MB-Aviation"),
    live: "https://mb-aviation-seven.vercel.app",
  },
  {
    slug: "boikanyo-legacy",
    name: "Boikanyo Legacy",
    blurb: "A mobile-first marketing and ordering site for personalised kids' party packs.",
    detail: "Built for a South African business that makes personalised kids' party packs.",
    stack: ["TypeScript", "HTML", "CSS", "JavaScript"],
    categories: ["fullstack"],
    repo: "https://github.com/Julz-in-Tech/Boikanyo-Legacy-",
    repoLabel: "Private source",
    live: "https://boikanyo-legacy.vercel.app/",
  },
  {
    slug: "commuteit",
    name: "CommuteIt",
    blurb: "Moves parcels between local spaza shops with people already travelling that way.",
    detail:
      "Drop a parcel at a nearby shop, a runner carries it along their usual route, and the recipient collects it from a shop near them.",
    stack: ["TypeScript", "PL/pgSQL", "CSS"],
    categories: ["fullstack"],
    repo: "https://github.com/MonamaTV/commuteit",
    repoLabel: "Private source",
    live: "https://commuteit.vercel.app/",
  },
  {
    slug: "thuso",
    name: "Thuso",
    blurb: "A safety layer between getting a job offer and showing up to the interview.",
    detail:
      "Helps job seekers spot recruitment scams, verify opportunities and prepare safely before travelling to an unfamiliar location. Built with my team, The Smurfs, in a hackathon.",
    stack: ["React", "Vite", "Python", "REST API", "Cisco API"],
    categories: ["fullstack", "security"],
    repo: gh("thuso"),
    live: "https://thuso-theta.vercel.app",
    badge: "3rd place · She Builds Hackathon 2026",
  },
  {
    slug: "phishguard",
    name: "PhishGuard AI",
    blurb: "Flags phishing emails inside Gmail and explains why.",
    detail:
      "A Chrome extension reads the open email, a Java Spring Boot gateway routes it, and a Python FastAPI service scores the risk from text, sentiment and URL features, returning a verdict with the reasons behind it.",
    stack: ["Java", "Spring Boot", "Python", "FastAPI", "Chrome Extension", "Docker"],
    categories: ["ai", "security", "fullstack"],
    repo: gh("PhishGuard-AI"),
  },
  {
    slug: "qualitrack",
    name: "QualiTrack",
    blurb: "Quality control management for manufacturing traceability.",
    detail:
      "Captures incoming goods inspections, stores QC results and automatically raises a non-conformance report when failures are recorded.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Firebase", "Tailwind"],
    categories: ["fullstack"],
    repo: gh("QualiTrack2.0"),
    live: "https://quali-track2-0.vercel.app",
  },
  {
    slug: "fitbet",
    name: "FitBet",
    blurb: "Gym accountability where skipping a session costs you.",
    detail:
      "Friends log gym days on a shared calendar and earn a daily reward. At month end, whoever showed up less pays out the winner.",
    stack: ["React", "Vite", "Firebase"],
    categories: ["fullstack"],
    repo: gh("FitBet"),
    live: "https://fit-bet-one.vercel.app",
  },
  {
    slug: "visionguide",
    name: "VisionGuide AI",
    blurb: "Accessibility tool bridging signers and non-signers in real time.",
    detail:
      "Tracks hand landmarks with computer vision and uses a large language model to turn South African Sign Language into text and voice, and speech back into signs.",
    stack: ["MediaPipe", "Gemini", "Computer vision", "Speech"],
    categories: ["ai"],
    repo: gh("unit_lens2"),
    live: "https://visionguide-ai.vercel.app/",
  },
  {
    slug: "cybersec",
    name: "Cybersecurity Labs",
    blurb: "Hands-on exercises across the security fundamentals.",
    detail:
      "Practical labs covering network security, cryptography, vulnerability analysis, access control and secure software development.",
    stack: ["Network security", "Cryptography", "Access control"],
    categories: ["security"],
    repo: gh("CyberSecurity-Exercises"),
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"] },
  { group: "Frontend", items: ["React", "Vite", "Tailwind CSS", "Responsive design"] },
  { group: "Backend", items: ["Node.js", "Express", "Spring Boot", "FastAPI", "REST APIs"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "Firebase"] },
  { group: "DevOps & tooling", items: ["Git", "GitHub", "Docker", "CI/CD", "Linux", "Maven"] },
  { group: "Exploring", items: ["Cybersecurity", "AI & GenAI", "Software testing", "Cloud"] },
];

export const timeline: { when: string; title: string; text: string }[] = [
  {
    when: "2026",
    title: "1st place in our track, Dev3pack Global Hackathon",
    text: "Built Siyakhula with my team: AI-verified, milestone-based crop funding for small-scale African farmers.",
  },
  {
    when: "2026",
    title: "3rd place, Mukuru SheHacks",
    text: "Mukuru × WeThinkCode_. Built KingaPesa with my team to make supporting family across borders simpler and clearer.",
  },
  {
    when: "2026",
    title: "3rd place, She Builds Hackathon",
    text: "Cisco WISE × WeThinkCode_. Built Thuso with my team to protect job seekers from recruitment scams.",
  },
  {
    when: "2026",
    title: "FNB App Academy & Red Hat RH024",
    text: "App development fundamentals, plus Red Hat Enterprise Linux: CLI tools, user administration, systemd and storage.",
  },
  {
    when: "2025 – now",
    title: "WeThinkCode_",
    text: "NQF 6 Software Development. Java, Python, SQL, Docker, testing and CI/CD pipelines.",
  },
  {
    when: "2025 – now",
    title: "SheCodes",
    text: "Responsive websites with HTML, CSS and JavaScript.",
  },
  {
    when: "2021 – 2023",
    title: "IIE Rosebank College",
    text: "Diploma in Journalism Studies. Where I learned to ask good questions and explain things clearly.",
  },
];

export type Certificate = {
  /** Any short unique name. */
  id: string;
  title: string;
  issuer: string;
  date: string;
  /** Picture of the certificate, in public/certifications/. Without one, the card shows the issuer's name. */
  image?: string;
  /** Optional link: the issuer's "Show credential" page, a PDF, or the coursework. */
  credentialUrl?: string;
  /** Text on that link. Defaults to "Credential". */
  linkLabel?: string;
};

// To add a certificate:
//   1. Put a landscape picture of it (jpg, png or webp, about 1600px wide) in public/certifications/.
//      Cover your ID number first: everything in public/ can be seen by anyone.
//   2. Copy this block into the list below and fill it in. The order here is the order on the page.
//
//   {
//     id: "my-certificate",
//     title: "Name of the certificate",
//     issuer: "Who issued it",
//     date: "1 Jan 2027",
//     image: "./certifications/my-certificate.jpg",
//     credentialUrl: "https://...", // optional
//   },
export const certificates: Certificate[] = [
  {
    id: "app-academy-uj",
    title: "App Academy Digital Entrepreneurial Development Skills Programme",
    issuer: "University of Johannesburg, Johannesburg Business School",
    date: "6 Dec 2026",
    image: "./certifications/app-academy-uj.webp",
  },
  {
    id: "wtc-transcript",
    title: "Software Engineer NQF Level 6, Student Transcript",
    issuer: "WeThinkCode_",
    date: "Issued 12 Nov 2026",
    image: "./certifications/wethinkcode-transcript.webp",
    credentialUrl: "./certifications/wethinkcode-transcript.pdf",
    linkLabel: "Open all 4 pages",
  },
  {
    id: "canvathon-africa",
    title: "Canvathon Africa, Certificate of Attendance",
    issuer: "Canva",
    date: "23 Sep 2026",
    image: "./certifications/canvathon-africa.webp",
  },
  {
    id: "cisco-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "31 Aug 2026",
    image: "./certifications/introduction-to-cybersecurity-cisco.webp",
    credentialUrl: "./certifications/introduction-to-cybersecurity-cisco.pdf",
    linkLabel: "Open PDF",
  },
  {
    id: "datacamp-java",
    title: "Intermediate Java",
    issuer: "DataCamp",
    date: "21 Mar 2026",
    image: "./certifications/intermediate-java-datacamp.webp",
    credentialUrl: "./certifications/intermediate-java-datacamp.pdf",
    linkLabel: "Open PDF",
  },
  {
    id: "wtc-genai",
    title: "GenAI Course for Software Engineers",
    issuer: "WeThinkCode_",
    date: "13 Mar 2026",
    image: "./certifications/genai-course-software-engineers.webp",
    credentialUrl: "./certifications/genai-course-software-engineers.pdf",
    linkLabel: "Open PDF",
  },
  {
    id: "shecodes-basics",
    title: "SheCodes Basics Certificate",
    issuer: "SheCodes",
    date: "7 Feb 2026",
    image: "./certifications/shecodes-basics.webp",
  },
  // These two have no picture yet. Add an `image` line to each once you have one.
  {
    id: "rh024",
    title: "Red Hat Enterprise Linux Technical Overview (RH024)",
    issuer: "Red Hat",
    date: "2026",
    credentialUrl: gh("Red-Hat-Enterprise-Linux-Technical-Overview-RH024-"),
    linkLabel: "Coursework",
  },
  {
    id: "fnb-app-academy",
    title: "FNB App Academy",
    issuer: "FNB",
    date: "2026",
    credentialUrl: gh("FNB-APP-ACADEMY"),
    linkLabel: "Coursework",
  },
];

// Shown if the GitHub API can't be reached (rate limit, offline, etc).
export const fallbackStats = { repos: 16, followers: 33 };

export type Repo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  updated_at: string;
  fork: boolean;
};

export const fallbackRepos: Repo[] = [
  {
    name: "PhishGuard-AI",
    description: "Security pipeline that flags phishing attacks and explains why an input was flagged.",
    html_url: gh("PhishGuard-AI"),
    homepage: null,
    language: "JavaScript",
    updated_at: "2026-09-28T18:26:33Z",
    fork: false,
  },
  {
    name: "Red-Hat-Enterprise-Linux-Technical-Overview-RH024-",
    description: "A structured journey through Red Hat Enterprise Linux (RH024).",
    html_url: gh("Red-Hat-Enterprise-Linux-Technical-Overview-RH024-"),
    homepage: null,
    language: null,
    updated_at: "2026-09-24T13:18:45Z",
    fork: false,
  },
  {
    name: "FNB-APP-ACADEMY",
    description: "Activities from the FNB App Academy.",
    html_url: gh("FNB-APP-ACADEMY"),
    homepage: null,
    language: "Python",
    updated_at: "2026-07-21T07:41:29Z",
    fork: false,
  },
  {
    name: "QualiTrack",
    description: "Quality Control Management Web Application",
    html_url: gh("QualiTrack"),
    homepage: "https://quali-track-lemon.vercel.app",
    language: "JavaScript",
    updated_at: "2026-07-02T20:08:49Z",
    fork: false,
  },
  {
    name: "FitBet",
    description: "Fitness accountability web app with a shared gym calendar.",
    html_url: gh("FitBet"),
    homepage: "https://fit-bet-one.vercel.app",
    language: "JavaScript",
    updated_at: "2026-04-08T12:55:55Z",
    fork: false,
  },
  {
    name: "Tic-Tac-Toe-Game",
    description: "Tic-Tac-Toe Game using python",
    html_url: gh("Tic-Tac-Toe-Game"),
    homepage: null,
    language: "Python",
    updated_at: "2026-02-11T15:48:56Z",
    fork: false,
  },
];
