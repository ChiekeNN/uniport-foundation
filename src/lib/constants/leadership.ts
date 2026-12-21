import type { LeadershipDTO, LeadershipGroup } from "@/types/database";

/**
 * 2026 INSTITUTIONAL & FOUNDATION LEADERSHIP (verified)
 * ----------------------------------------------------
 * Single source of truth for UPHF governance. This array powers:
 *   1. `src/lib/fallback.ts` → FALLBACK_LEADERSHIP (renders before Supabase/Postgres is wired)
 *   2. `supabase/seed.sql` → `leadership_members` (mirrors these records 1:1 by deterministic UUID)
 *   3. `/about#governance` → Institutional Patron, Advisory Board,
 *      Executive Directorate, and Past Directors
 *
 * Order of precedence inside the UI is `displayOrder`, then `fullName`.
 * Within the Board, the Vice-Chancellor (Institutional Patron) is seated first.
 * Do not renumber historical records below 100 — the archive is intentionally
 * sorted after the active 2026 officeholders.
 */

/**
 * Records deliberately retired from every public listing. `getLeadership`
 * filters these out even if a stale database row still exists, and
 * `supabase/seed.sql` deletes the corresponding rows when next run.
 * Sen. Mao Arukwe Ohuabunwa (20260002…002) was removed at the Foundation's
 * request.
 */
export const REMOVED_LEADERSHIP_IDS: readonly string[] = [
  "20260002-0000-4000-a000-000000000002",
  // Founding Incorporated records (RC 61670) retired entirely:
  "20260101-0000-4000-a000-000000000101",
  "20260102-0000-4000-a000-000000000102",
  "20260107-0000-4000-a000-000000000107",
  "20260108-0000-4000-a000-000000000108",
  "20260109-0000-4000-a000-000000000109",
];

export const LEADERSHIP_GROUPS: {
  id: LeadershipGroup;
  label: string;
  caption: string;
}[] = [
  {
    id: "BOARD_OF_TRUSTEES",
    label: "Institutional Patron",
    caption:
      "The 2026 principal institutional anchor of the University of Port Harcourt, seated as the Foundation's Institutional Patron and fiduciary overseer.",
  },
  {
    id: "ADVISORY_BOARD",
    label: "Advisory Board",
    caption:
      "Distinguished advisers to the Foundation — counsel and oversight, seated under the Institutional Patron. Portraits to follow.",
  },
  {
    id: "DIRECTORATE",
    label: "Executive Directorate (University Advancement Centre)",
    caption:
      "The operating directorate at the University Advancement Centre, Delta Park — responsible for endowment growth, alumni relations, corporate CSR, and donor stewardship.",
  },
  {
    id: "PAST_DIRECTORS",
    label: "Past Directors (2002–Present)",
    caption:
      "Institutional heritage archive: the directors whose stewardship carried the Advancement model from the 2002 MacArthur catalyst to the present day.",
  },
];

export const LEADERSHIP_2026: LeadershipDTO[] = [
  // ───────────────────────── ACTIVE 2026 — INSTITUTIONAL PATRON ─────────────────────────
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
    imageUrl: "/leadership/chike-princewill-rewhuamwhu-chike.jpg",
    displayOrder: 2,
  },
  // ───────────────────────── ACTIVE 2026 — ADVISORY BOARD ─────────────────────────
  {
    id: "20260011-0000-4000-a000-000000000011",
    slug: "stanley-lawson",
    fullName: "Dr. Stanley Lawson",
    credentials: "B.Sc. Geology · M.Sc. Petroleum Geology · MBA Finance · Ph.D. Business Administration",
    role: "Chairman, Advisory Board",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    tagline:
      "Banking, finance and oil & gas leader · Former MD/CEO, African Express Bank · Former CFO, NNPC",
    bio: "Chairman of the Advisory Board. A geologist and drilling engineer who rose through banking and finance to Managing Director/Chief Executive of African Express Bank, then served as NNPC's Chief Financial Officer (2004–2009). He now consults on oil and gas financing.",
    fullBio: [
      "Dr. Stanley Lawson spent the first four years of his career as a Resident Geologist/Drilling Engineer, after which he proceeded to the Banking/Finance industry. He spent over 17 years there, rising to the position of Managing Director/Chief Executive of African Express Bank in 2003. Between 2004 and 2009, Dr. Lawson returned to the Oil and Gas industry, where he served the nation as Chief Financial Officer (GED Finance and Accounts) of the Nigerian National Petroleum Corporation (NNPC), overseeing the funding, budgeting and cash flow planning of the NNPC in particular and the Oil industry in general. He presently runs his own consulting firm, where he consults mainly on oil and gas financing.",
      "He has attended several international leadership and management courses, including the Program for Executives of Carnegie Mellon University, Pittsburgh; the Program for Executives in the Oil and Gas Industry of the Cox School of Business, Dallas; the Program for Corporate Leaders of Harvard Business School, Boston; the Senior Management Program of Wharton University; and the High Impact Leadership Executive Program at Columbia University Graduate School of Business. He is also an alumnus of the Institute for Management Development (IMD). He is a member of several boards, including Financial Advisory and Investment Consultants Limited, Afam Power Plc, Transcorp Nigeria Ltd and HH Oil and Gas Ltd. He previously served on the Board of Brass LNG Nig. Ltd and, until most recently, the Board of the Central Bank of Nigeria. Dr. Lawson was also a member of the country's Monetary Policy Committee.",
      "His academic qualifications include a B.Sc. in Geology, an M.Sc. in Petroleum Geology, an MBA in Finance and a Ph.D. in Business Administration. His multidisciplinary academic achievements and cognate work experience over the last 40 years in both the Banking and Finance industry and the Oil and Gas industry clearly distinguish him in his chosen profession as a subject matter expert with a wealth of expertise and competence to offer.",
    ],
    highlights: [
      "Chairman, Advisory Board — University of Port Harcourt Foundation",
      "Managing Director/Chief Executive, African Express Bank (2003) — after 17+ years in banking & finance",
      "Chief Financial Officer (GED Finance & Accounts), NNPC (2004–2009)",
      "Board member: Transcorp Nigeria Ltd, Afam Power Plc, HH Oil and Gas Ltd, Financial Advisory and Investment Consultants Ltd",
      "Former Board member, Central Bank of Nigeria; member, Monetary Policy Committee",
      "Former Board member, Brass LNG Nig. Ltd",
      "Executive education: Carnegie Mellon, SMU Cox, Harvard Business School, Wharton, Columbia — IMD alumnus",
      "Runs his own consulting firm, focused on oil and gas financing",
    ],
    stats: [
      { value: "40 yrs", label: "Geology, banking & oil and gas experience" },
      { value: "2003", label: "MD/CEO, African Express Bank" },
      { value: "2004–09", label: "Chief Financial Officer, NNPC" },
      { value: "17+ yrs", label: "Banking & finance career" },
    ],
    tenure: null,
    imageUrl: "/leadership/stanley-lawson.jpg",
    displayOrder: 24,
  },
  {
    id: "20260012-0000-4000-a000-000000000012",
    slug: "shedrack-akalokwo",
    fullName: "Shedrack Akalokwo Esq.",
    credentials: null,
    role: "Alternate Chairman, Advisory Board",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    bio: "Alternate Chairman of the Advisory Board of the University of Port Harcourt Foundation.",
    tenure: null,
    imageUrl: null,
    displayOrder: 25,
  },
  {
    id: "20260013-0000-4000-a000-000000000013",
    slug: "andy-wabali",
    fullName: "Dr. Andy Wabali",
    credentials: null,
    role: "Advisory Board Member",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    bio: "Member of the Advisory Board of the University of Port Harcourt Foundation.",
    tenure: null,
    imageUrl: null,
    displayOrder: 26,
  },
  {
    id: "20260014-0000-4000-a000-000000000014",
    slug: "otonye-efebo",
    fullName: "HRH. Otonye Efebo",
    credentials: null,
    role: "Advisory Board Member",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    bio: "Member of the Advisory Board of the University of Port Harcourt Foundation.",
    tenure: null,
    imageUrl: null,
    displayOrder: 27,
  },
  {
    id: "20260015-0000-4000-a000-000000000015",
    slug: "innocent-barikor",
    fullName: "Prof. Innocent Barikor",
    credentials: null,
    role: "Advisory Board Member",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    bio: "Member of the Advisory Board of the University of Port Harcourt Foundation.",
    tenure: null,
    imageUrl: null,
    displayOrder: 28,
  },
  {
    id: "20260016-0000-4000-a000-000000000016",
    slug: "paterson-ogon",
    fullName: "Dr. Paterson Ogon",
    credentials: null,
    role: "Advisory Board Member",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    bio: "Member of the Advisory Board of the University of Port Harcourt Foundation.",
    tenure: null,
    imageUrl: null,
    displayOrder: 29,
  },
  {
    id: "20260017-0000-4000-a000-000000000017",
    slug: "gift-worlu",
    fullName: "Dr. Gift Worlu",
    credentials: null,
    role: "Advisory Board Member",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    bio: "Member of the Advisory Board of the University of Port Harcourt Foundation.",
    tenure: null,
    imageUrl: null,
    displayOrder: 30,
  },
  {
    id: "20260018-0000-4000-a000-000000000018",
    slug: "joseph-akedesuo",
    fullName: "Mr. Joseph Akedesuo",
    credentials: null,
    role: "Advisory Board Member",
    category: "ADVISORY",
    group: "ADVISORY_BOARD",
    bio: "Member of the Advisory Board of the University of Port Harcourt Foundation.",
    tenure: null,
    imageUrl: null,
    displayOrder: 31,
  },
  // ───────────────────────── ACTIVE 2026 — EXECUTIVE DIRECTORATE ─────────────────────────
  {
    id: "20260004-0000-4000-a000-000000000004",
    slug: "friday-nwafor",
    fullName: "Prof. Friday Nwafor",
    credentials: "BA (Theatre Arts) · MA (Film Studies) · PhD (Film Studies) · DGN · FTA",
    role: "Executive Director, University of Port Harcourt Foundation (UPHF)",
    category: "DIRECTORATE",
    group: "DIRECTORATE",
    tagline:
      "Professor of Documentary Film · Pioneer Head, Film & Multimedia Studies · Fellow, Directors Guild of Nigeria (DGN)",
    bio: "Professor of Documentary Film and pioneer Head of the Department of Film and Multimedia Studies at UNIPORT. A full Professor since 2020 who has taught for 19 years, he now leads the Foundation from the University Advancement Centre, Delta Park — driving endowment growth, alumni relations, corporate CSR partnerships, and donor stewardship.",
    fullBio: [
      "Friday Nwafor is a Professor of Documentary Film at the University of Port Harcourt. He holds a BA in Theatre Arts, an MA in Film Studies (Documentary) and a PhD in Film Studies (Documentary). He is the pioneer Head of the Department of Film and Multimedia Studies in the Faculty of Communication and Media Studies, University of Port Harcourt — and the current Executive Director of the University of Port Harcourt Foundation. He has served as Director of the Institute of Arts and Culture, Chairman of the Renovation of Campus Residences, and President of the Senior Staff Club, University of Port Harcourt.",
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
    tenure: "Executive Director, UPHF · 2026 – present",
    imageUrl: "/leadership/friday-nwafor.jpg",
    displayOrder: 4,
  },

  // ───────────────────────── INSTITUTIONAL HERITAGE — DIRECTORS OF THE FOUNDATION ─────────────────────────
  // Line of succession, oldest first. `leadershipByGroup` sorts on displayOrder,
  // so 110–116 stays in chronological order — UAC pioneers first, then UPHF Executive Directors.
  {
    id: "20260115-0000-4000-a000-000000000115",
    slug: "mbuk-b-ebong",
    fullName: "Prof. Mbuk B. Ebong",
    credentials: "KSJ",
    role: "Pioneer Director, University Advancement Centre (UAC)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "The pioneer Director of the University Advancement Centre (UAC), serving 2000–2010 — founding head of UNIPORT's advancement work, in whose tenure the 2002 MacArthur Foundation catalyst took root.",
    tenure: "2000–2010",
    imageUrl: "/leadership/mbuk-b-ebong.jpg",
    displayOrder: 110,
  },
  {
    id: "20260116-0000-4000-a000-000000000116",
    slug: "andrew-i-jeo",
    fullName: "Prof. Andrew I. Jeo",
    credentials: null,
    role: "2nd Director, University Advancement Centre (UAC)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Second Director of the University Advancement Centre (UAC), serving 2010–2012 — carrying the advancement model from the 2002 MacArthur catalyst toward the Foundation's incorporation in 2013.",
    tenure: "2010–2012",
    imageUrl: "/leadership/andrew-i-jeo.jpg",
    displayOrder: 111,
  },
  {
    id: "20260103-0000-4000-a000-000000000103",
    slug: "ngozi-nma-odu",
    fullName: "Prof. (Mrs.) Ngozi Nma Odu",
    credentials: null,
    role: "1st Acting Executive Director, UPHF",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Food and Public Health Microbiology. Served as Acting Director of the University Advancement Centre (2012–2014) and as the Foundation's first Acting Executive Director (2014–2015). Later Deputy Governor of Rivers State.",
    tenure: "2012–2014 (UAC) · 2014–2015 (UPHF)",
    imageUrl: "/leadership/ngozi-nma-odu.jpg",
    displayOrder: 112,
  },
  {
    id: "20260104-0000-4000-a000-000000000104",
    slug: "henry-e-alapiki",
    fullName: "Prof. Henry E. Alapiki",
    credentials: null,
    role: "Executive Director, UPHF",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Political Science and former Dean of the Faculty of Social Sciences. Listed as Executive Director / Director of UPHF in the University's 31st Convocation Brochure (2014/2015 & 2015/2016 sessions) and on the Institute of Petroleum Studies (IPS) Governing Board. Expanded the MacArthur and Nigeria Higher Education Foundation (NHEF) partnerships that anchored early advancement capacity building.",
    tenure: "2015–2020",
    imageUrl: "/leadership/henry-e-alapiki.jpg",
    displayOrder: 113,
  },
  {
    id: "20260110-0000-4000-a000-000000000110",
    slug: "chukwudi-ochi-onyeaso",
    fullName: "Prof. Chukwudi Ochi Onyeaso",
    credentials: "BDS, FWACS, FMCDS",
    role: "Executive Director, UPHF (2020–2022)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Orthodontics and Dentistry who served as Executive Director of the Foundation during the 2021 administration, as documented in official UNIPORT/OWSD institutional briefings. Subsequently appointed Deputy Vice-Chancellor (Administration & Advancement) of the University.",
    tenure: "2020–2022 · now DVC (Administration & Advancement)",
    imageUrl: "/leadership/chukwudi-ochi-onyeaso.jpg",
    displayOrder: 114,
  },
  {
    id: "20260105-0000-4000-a000-000000000105",
    slug: "leo-c-osuji",
    fullName: "Prof. Leo C. Osuji",
    credentials: "FAS",
    role: "Executive Director, UPHF (2022–2024)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Industrial and Environmental Chemistry. Served as Executive Director of the Foundation and represented UPHF on the Governing Board of the Institute of Petroleum and Energy Studies (IPES).",
    tenure: "2022–2024",
    imageUrl: "/leadership/leo-c-osuji.jpg",
    displayOrder: 115,
  },
  {
    id: "20260106-0000-4000-a000-000000000106",
    slug: "uzoma-d-chima",
    fullName: "Prof. Uzoma D. Chima",
    credentials: "B.For, MF, PhD",
    role: "Executive Director, UPHF (2024–2025)",
    category: "HERITAGE",
    group: "PAST_DIRECTORS",
    bio: "Professor of Forestry and Wildlife Management. Listed as Executive Director of the University of Port Harcourt Foundation in the University's 35th Convocation Brochure (published July 2025 for the 2021/2022 & 2022/2023 sessions). Currently the Senate Representative on the University's 17th Governing Council.",
    tenure: "2024–2025 · 35th Convocation cycle",
    imageUrl: "/leadership/uzoma-d-chima.jpg",
    displayOrder: 116,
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
    .replace(/^(Prof\.|Professor|Senator|Rev\.\s*\(Dr\.\)|Mrs\.|Mr\.|HRH\.|Dr\.)\s+/i, "")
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
 * better apart — founding records from the 2013 incorporation, and the
 * directors who have run the Foundation since.
 */
export function isFoundingRecord(member: LeadershipDTO): boolean {
  return /founding/i.test(member.role);
}

/**
 * Directors of the Foundation in chronological order, ending with the sitting
 * Director (who lives in the DIRECTORATE group, not the archive).
 */
export function directorsSuccession(leaders: LeadershipDTO[]): LeadershipDTO[] {
  const past = leadershipByGroup(leaders, "PAST_DIRECTORS").filter((m) => !isFoundingRecord(m));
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

/**
 * The Executive Director's welcome to website visitors, presented as a letter
 * (`DirectorWelcome`) on the homepage and /about. Framed in Prof. Nwafor's
 * voice as a documentary filmmaker — the Foundation as a story still being
 * written, and every visitor invited into it.
 */
export const DIRECTOR_WELCOME = {
  greeting: "Welcome — to a story still being written.",
  paragraphs: [
    "My name is Friday Nwafor. I am a Professor of Documentary Film, and for nearly two decades my craft has been to find the human story inside every subject. Today I invite you to see the University of Port Harcourt Foundation the same way: not as an institution simply asking for donations, but as a documentary unfolding in real time. Its subjects are our students, its plot is access to education — and every gift is a scene that changes where the story goes next.",
    "Since 2013, this Foundation — an independent trust registered as RC 61670 — has stewarded gifts into scholarships that keep brilliant students in class, endowments that give knowledge a permanent home, and laboratories and lecture spaces where the next generation learns. Every naira is ring-fenced, independently audited, and reported back to you. That accountability is not paperwork; it is our covenant with you.",
    "Whether you are one of our more than 300,000 Uniques at home or abroad, a company with a conscience, or a friend meeting UNIPORT for the very first time — there is a place for you in this story. Pull up a chair at the University Advancement Centre, Delta Park, and lend your voice, your network, or your gift. Let us finish this documentary the way every good one deserves to end: with lives visibly, verifiably changed.",
  ],
  closing: "With gratitude, and an open invitation —",
  signature: "Friday Nwafor",
  ps: "When you are ready to play your part, begin with the Golden Jubilee Endowment Fund. The next scene is yours to write.",
} as const;
