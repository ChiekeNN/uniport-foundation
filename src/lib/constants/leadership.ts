import type { LeadershipDTO, LeadershipGroup } from "@/types/database";

/**
 * 2026 INSTITUTIONAL & FOUNDATION LEADERSHIP (verified)
 * ----------------------------------------------------
 * Single source of truth for UPHF governance. This array powers:
 *   1. `src/lib/fallback.ts` → FALLBACK_LEADERSHIP (renders before Supabase/Postgres is wired)
 *   2. `supabase/seed.sql` → `leadership_members` (mirrors these records 1:1 by deterministic UUID)
 *   3. `/about#governance` → Institutional Patrons & Board of Trustees,
 *      Executive Directorate, and Founding Stewards & Past Directors
 *
 * Order of precedence inside the UI is `displayOrder`, then `fullName`.
 * Within the Board, the Pro-Chancellor (Chairman of Council) is seated first,
 * followed by the Vice-Chancellor (Institutional Patron).
 * Do not renumber historical records below 100 — the archive is intentionally
 * sorted after the active 2026 officeholders.
 */

export const LEADERSHIP_GROUPS: {
  id: LeadershipGroup;
  label: string;
  caption: string;
}[] = [
  {
    id: "BOARD_OF_TRUSTEES",
    label: "Institutional Patrons & Board of Trustees",
    caption:
      "The 2026 principal institutional anchors of the University of Port Harcourt, seated on the Foundation's Board of Trustees as patrons and fiduciary overseers.",
  },
  {
    id: "DIRECTORATE",
    label: "Executive Directorate (University Advancement Centre)",
    caption:
      "The operating directorate at the University Advancement Centre, Delta Park — responsible for endowment growth, alumni relations, corporate CSR, and donor stewardship.",
  },
  {
    id: "PAST_DIRECTORS",
    label: "Founding Trustees & Past Directors (2002–Present)",
    caption:
      "Institutional heritage archive: the Incorporated Trustees named in the CAC registry at the 2013 incorporation, and the directors whose stewardship carried the Advancement model from the 2002 MacArthur catalyst to the present day.",
  },
];

export const LEADERSHIP_2026: LeadershipDTO[] = [
  // ───────────────────────── ACTIVE 2026 — BOARD OF TRUSTEES ─────────────────────────
  {
    id: "20260002-0000-4000-a000-000000000002",
    slug: "mao-arukwe-ohuabunwa",
    fullName: "Senator Mao Arukwe Ohuabunwa",
    credentials: "PhD, KSC, DSSRS",
    role: "Pro-Chancellor & Chairman, 17th Governing Council",
    category: "TRUSTEE",
    group: "BOARD_OF_TRUSTEES",
    tagline: "Institutional governance and strategic oversight for the University in its Golden Jubilee era.",
    bio: "Pro-Chancellor and Chairman of the 17th Governing Council of the University of Port Harcourt, providing institutional governance and strategic oversight alongside the Foundation's Board of Trustees.",
    tenure: "17th Governing Council",
    imageUrl: null,
    displayOrder: 1,
  },
  {
    id: "20260001-0000-4000-a000-000000000001",
    slug: "chike-princewill-rewhuamwhu-chike",
    fullName: "Prof. Chike Princewill Rewhuamwhu Chike",
    credentials: "B.Med.Sc., M.B., B.S., M.Sc., MD (UPH), FAGP, FIIA, DMP, DSSRS",
    role: "10th Vice-Chancellor, University of Port Harcourt & Institutional Patron, UPHF",
    category: "TRUSTEE",
    group: "BOARD_OF_TRUSTEES",
    tagline: "Championing a Shared Vision for a Globally Respected University.",
    bio: "Professor of Cardiovascular and Tissue Perfusion Physiology and three-time Commissioner for Health in Rivers State. Inaugurated in July 2026 as the 10th Vice-Chancellor of UNIPORT, championing the “Shared Vision for a Globally Respected University” and an Eight-Point Strategic Agenda focused on technological innovation, impactful research, societal relevance, and sustainable development.",
    tenure: "Assumed Office: July 2026",
    imageUrl: null,
    displayOrder: 2,
  },
  // ───────────────────────── ACTIVE 2026 — EXECUTIVE DIRECTORATE ─────────────────────────
  {
    id: "20260004-0000-4000-a000-000000000004",
    slug: "friday-nwafor",
    fullName: "Prof. Friday Nwafor",
    credentials: "BA (Theatre Arts) · MA (Film Studies) · PhD (Film Studies) · DGN · FTA",
    role: "Director, University of Port Harcourt Foundation (UPHF)",
    category: "DIRECTORATE",
    group: "DIRECTORATE",
    tagline:
      "Professor of Documentary Film · Pioneer Head, Film & Multimedia Studies · Fellow, Directors Guild of Nigeria (DGN)",
    bio: "Professor of Documentary Film and pioneer Head of the Department of Film and Multimedia Studies at UNIPORT. A full Professor since 2020 who has taught for 19 years, he now leads the Foundation from the University Advancement Centre, Delta Park — driving endowment growth, alumni relations, corporate CSR partnerships, and donor stewardship.",
    fullBio: [
      "Friday Nwafor is a Professor of Documentary Film at the University of Port Harcourt. He holds a BA in Theatre Arts, an MA in Film Studies (Documentary) and a PhD in Film Studies (Documentary). He is the pioneer Head of the Department of Film and Multimedia Studies in the Faculty of Communication and Media Studies, University of Port Harcourt — and the current Director of the University of Port Harcourt Foundation. He has served as Director of the Institute of Arts and Culture, Chairman of the Renovation of Campus Residences, and President of the Senior Staff Club, University of Port Harcourt.",
      "He was appointed a full Professor in 2020 and has taught full-time for 19 years. He has successfully supervised six PhDs and ten MAs to completion and is currently supervising five PhDs and more than ten MAs. He is an editor of several journals and widely published in reputable national and international journals and books. He serves as an External Examiner and Professorial Assessor to five Nigerian universities.",
      "Beyond the University, Professor Nwafor has served in numerous leadership and national-service roles: member of the Committee on Housing of the Governing Council of the University of Port Harcourt; Chairman of the National Association of Nigeria Theatre Arts Practitioners (NANTAP), Rivers State Chapter; Chairman of the Movie Practitioners Council Working Committee on Harmonisation, Rivers State Chapter; Supervisor/Coordinator of the Rivers State Cultural Festival (CARNIRIV) throughout the years it lasted; and a member of the adjudication team at the National Council for Arts and Culture (NCAC) Cultural Festival (NAFEST), hosted by Lagos State in 2022. He was Group Leader for the Ministry of Education, Rivers State Secondary School Enumeration Committee (2021) and a Collation Officer for the Independent National Electoral Commission (INEC). He is a Fellow of NANTAP and a Fellow of the Directors Guild of Nigeria (DGN).",
    ],
    highlights: [
      "Full Professor of Documentary Film — appointed 2020",
      "Pioneer Head, Department of Film & Multimedia Studies, Faculty of Communication and Media Studies",
      "Former Director, Institute of Arts and Culture, UNIPORT",
      "Former Chairman, Renovation of Campus Residences",
      "Former President, Senior Staff Club, University of Port Harcourt",
      "Member, Committee on Housing of the Governing Council of UNIPORT",
      "Editor of several academic journals; widely published nationally and internationally",
      "External Examiner & Professorial Assessor to five Nigerian universities",
      "Chairman, National Association of Nigeria Theatre Arts Practitioners (NANTAP) — Rivers State Chapter",
      "Chairman, Movie Practitioners Council Working Committee (CWC) on Harmonisation, Rivers State",
      "Supervisor/Coordinator, Rivers State Cultural Festival (CARNIRIV)",
      "Adjudication team, NCAC Cultural Festival (NAFEST), hosted by Lagos State — 2022",
      "Group Leader, Rivers State Secondary School Enumeration Committee — 2021",
      "Collation Officer, Independent National Electoral Commission (INEC)",
      "Fellow, National Association of Nigeria Theatre Arts Practitioners (NANTAP)",
      "Fellow, Directors Guild of Nigeria (DGN)",
    ],
    stats: [
      { value: "19 yrs", label: "Teaching full-time" },
      { value: "2020", label: "Appointed Full Professor" },
      { value: "6 PhDs", label: "Supervised to completion · 5 in progress" },
      { value: "10 MAs", label: "Supervised to completion · 10+ in progress" },
    ],
    tenure: "Director, UPHF · 2025/2026 – present",
    imageUrl: "/leadership/friday-nwafor.jpg",
    displayOrder: 4,
  },

  // ───────────────────────── INSTITUTIONAL HERITAGE — FOUNDING INCORPORATED TRUSTEES ─────────────────────────
  // Named in the CAC registry at incorporation on 5 June 2013 (RC 61670).
  {
    id: "20260101-0000-4000-a000-000000000101",
    slug: "nimi-dimkpa-briggs",
    fullName: "Prof. Nimi Dimkpa Briggs",
    credentials: null,
    role: "Founding Incorporated Trustee & 5th Vice-Chancellor (Late)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Founding Incorporated Trustee of the Foundation and 5th Vice-Chancellor of the University of Port Harcourt. Spearheaded the 2002 MacArthur Foundation Advancement Centre initiative — the intervention still remembered on campus as the “UNIPORT Miracle” — and signed the Foundation into being at its CAC incorporation on 5 June 2013.",
    tenure: "Vice-Chancellor 2000–2005 · Trustee from 2013",
    imageUrl: null,
    displayOrder: 101,
  },
  {
    id: "20260102-0000-4000-a000-000000000102",
    slug: "walter-patrick-eneji",
    fullName: "Rev. (Dr.) Walter Patrick Eneji",
    credentials: null,
    role: "Founding Incorporated Trustee",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Founding Incorporated Trustee of the University of Port Harcourt Foundation, named in the CAC registry at the 2013 incorporation that established the Foundation as an independent fiduciary trust under RC 61670.",
    tenure: "Trustee from 2013",
    imageUrl: null,
    displayOrder: 102,
  },
  {
    id: "20260107-0000-4000-a000-000000000107",
    slug: "joseph-atubokiki-ajienka",
    fullName: "Prof. Joseph Atubokiki Ajienka",
    credentials: null,
    role: "Founding Incorporated Trustee & 7th Vice-Chancellor",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "7th Vice-Chancellor of the University of Port Harcourt (2010–2015) and a founding Incorporated Trustee of the Foundation, presiding over the University at the moment UPHF was incorporated on 5 June 2013.",
    tenure: "Vice-Chancellor 2010–2015 · Trustee from 2013",
    imageUrl: null,
    displayOrder: 107,
  },
  {
    id: "20260108-0000-4000-a000-000000000108",
    slug: "emmanuel-egbogah",
    fullName: "Dr. Emmanuel Egbogah",
    credentials: null,
    role: "Founding Incorporated Trustee & Benefactor",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Petroleum geologist, benefactor of the University and founding Incorporated Trustee of the Foundation, listed as a board member in the public CAC registry for RC 61670.",
    tenure: "Trustee from 2013",
    imageUrl: null,
    displayOrder: 108,
  },
  {
    id: "20260109-0000-4000-a000-000000000109",
    slug: "matilda-nnodim",
    fullName: "Mrs. Matilda Nnodim",
    credentials: null,
    role: "Founding Incorporated Trustee & Former Registrar",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Former Registrar of the University of Port Harcourt and a founding Incorporated Trustee of the Foundation, named in the public CAC registry for RC 61670.",
    tenure: "Trustee from 2013",
    imageUrl: null,
    displayOrder: 109,
  },

  // ───────────────────────── INSTITUTIONAL HERITAGE — DIRECTORS OF THE FOUNDATION ─────────────────────────
  // Line of succession, oldest first. `leadershipByGroup` sorts on displayOrder,
  // so 110–114 stays in chronological order ahead of nothing else in this group.
  {
    id: "20260103-0000-4000-a000-000000000103",
    slug: "ngozi-nma-odu",
    fullName: "Prof. (Mrs.) Ngozi Nma Odu",
    credentials: null,
    role: "Pioneer / First Acting Executive Director, UPHF",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Food and Public Health Microbiology who served as the Foundation's first Acting Executive Director following its establishment. Later Deputy Governor of Rivers State.",
    tenure: "Pioneer term · from the 2013 incorporation",
    imageUrl: null,
    displayOrder: 110,
  },
  {
    id: "20260104-0000-4000-a000-000000000104",
    slug: "henry-e-alapiki",
    fullName: "Prof. Henry E. Alapiki",
    credentials: null,
    role: "Executive Director / Director, UPHF",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Political Science and former Dean of the Faculty of Social Sciences. Listed as Executive Director / Director of UPHF in the University's 31st Convocation Brochure (2014/2015 & 2015/2016 sessions) and on the Institute of Petroleum Studies (IPS) Governing Board. Expanded the MacArthur and Nigeria Higher Education Foundation (NHEF) partnerships that anchored early advancement capacity building.",
    tenure: "c. 2015–2017",
    imageUrl: null,
    displayOrder: 111,
  },
  {
    id: "20260110-0000-4000-a000-000000000110",
    slug: "chukwudi-ochi-onyeaso",
    fullName: "Prof. Chukwudi Ochi Onyeaso",
    credentials: "BDS, FWACS, FMCDS",
    role: "Director, UPHF (2020–2022)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Orthodontics and Dentistry who served as Director of the Foundation during the 2021 administration, as documented in official UNIPORT/OWSD institutional briefings. Subsequently appointed Deputy Vice-Chancellor (Administration & Advancement) of the University.",
    tenure: "c. 2020–2022 · now DVC (Administration & Advancement)",
    imageUrl: null,
    displayOrder: 112,
  },
  {
    id: "20260105-0000-4000-a000-000000000105",
    slug: "leo-c-osuji",
    fullName: "Prof. Leo C. Osuji",
    credentials: null,
    role: "Director, UPHF (2022–2024)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Industrial and Environmental Chemistry. Served as Director of the Foundation and represented UPHF on the Governing Board of the Institute of Petroleum and Energy Studies (IPES).",
    tenure: "c. 2022–2024",
    imageUrl: null,
    displayOrder: 113,
  },
  {
    id: "20260106-0000-4000-a000-000000000106",
    slug: "uzoma-d-chima",
    fullName: "Prof. Uzoma D. Chima",
    credentials: "B.For, MF, PhD",
    role: "Director, UPHF (2024–2025)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Forestry and Wildlife Management. Listed as Director of the University of Port Harcourt Foundation in the University's 35th Convocation Brochure (published July 2025 for the 2021/2022 & 2022/2023 sessions). Currently the Senate Representative on the University's 17th Governing Council.",
    tenure: "2024–2025 · 35th Convocation cycle",
    imageUrl: null,
    displayOrder: 114,
  },
];

/**
 * Derives the canonical profile slug from a display name, stripping honorifics
 * ("Prof. Friday Nwafor" → "friday-nwafor"). Used for database rows that carry
 * no explicit slug, so `?member=` deep links and /about/leadership/[slug]
 * resolve identically whichever source served the record. Explicit `slug`
 * values above must match this derivation.
 */
export function leadershipSlug(fullName: string): string {
  return fullName
    .replace(/^(Prof\.|Professor|Senator|Rev\.\s*\(Dr\.\)|Mrs\.|Dr\.)\s+/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Extended profile fields (tagline, fullBio, highlights, stats) and portrait
 * photography are repo-managed here and merged onto database records by id in
 * `getLeadership` — they have no database columns, so the rich "Read full
 * profile" experience renders identically before and after Postgres seeding.
 */

/** Convenience selector used by the /about governance tabs and landed sections. */
export function leadershipByGroup(
  members: LeadershipDTO[],
  group: LeadershipGroup
): LeadershipDTO[] {
  return members
    .filter((m) => m.group === group)
    .sort((a, b) => a.displayOrder - b.displayOrder || a.fullName.localeCompare(b.fullName));
}

/**
 * Heritage split: the archive holds two different populations, and they read
 * better apart — the Incorporated Trustees who called the Foundation into being
 * in 2013, and the directors who have run it since.
 */
export function isFoundingTrustee(member: LeadershipDTO): boolean {
  return /founding/i.test(member.role);
}

/**
 * Directors of the Foundation in chronological order, ending with the sitting
 * Director (who lives in the DIRECTORATE group, not the archive).
 */
export function directorsSuccession(leaders: LeadershipDTO[]): LeadershipDTO[] {
  const past = leadershipByGroup(leaders, "PAST_DIRECTORS").filter((m) => !isFoundingTrustee(m));
  const sitting = leadershipByGroup(leaders, "DIRECTORATE");
  return [...past, ...sitting];
}

/** Corporate Affairs Commission record referenced across the governance UI. */
export const INCORPORATION = {
  body: "Corporate Affairs Commission",
  rcNumber: "RC 61670",
  date: "5 June 2013",
  note: "Registered as an independent, non-profit fiduciary trust — ring-fenced accounts, external audit and public reporting as constitutional obligations.",
} as const;

/** 2026 strategic framing shared by the homepage and /about. */
export const STRATEGIC_2026 = {
  viceChancellor: "Prof. Chike Princewill Rewhuamwhu Chike",
  viceChancellorShortName: "Prof. Chike Princewill R. Chike",
  viceChancellorOffice: "10th Vice-Chancellor, University of Port Harcourt",
  vision: "Shared Vision for a Globally Respected University",
  agenda: "Eight-Point Strategic Agenda",
  agendaPillars: [
    "Technological Innovation",
    "Impactful Research",
    "Societal Relevance",
    "Sustainable Development",
    "Teaching & Learning Excellence",
    "Human Capital Development",
    "Digital Transformation",
    "Global Partnerships",
  ],
  milestone: "Golden Jubilee",
  hostCommunities: ["Choba", "Aluu", "Akpor"],
} as const;
