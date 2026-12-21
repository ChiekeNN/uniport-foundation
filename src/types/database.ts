export type Currency = "NGN" | "USD" | "GBP" | "EUR";
export type CampaignCategory =
  | "ENDOWMENT"
  | "SCHOLARSHIP"
  | "INFRASTRUCTURE"
  | "RESEARCH"
  | "ALUMNI_CLASS";
export type PaymentStatus = "PENDING" | "VERIFIED" | "FAILED";
export type PaymentGateway = "PAYSTACK" | "STRIPE" | "BANK_WIRE";
export type ReportType =
  | "ANNUAL_IMPACT"
  | "AUDITED_FINANCIAL"
  | "QUARTERLY"
  | "ENDOWMENT_STATEMENT";
export type InquiryCategory =
  | "MAJOR_GIFT"
  | "CORPORATE_CSR"
  | "SCHOLARSHIP"
  | "ALUMNI_CHAPTER"
  | "GENERAL";

export interface NamingTier {
  tier: string;
  min_ngn: number;
  benefit: string;
}

export interface CampaignDTO {
  id: string;
  slug: string;
  title: string;
  category: CampaignCategory;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
  targetAmountNgn: number;
  amountRaisedNgn: number;
  donorCount: number;
  isActive: boolean;
  isFeatured: boolean;
  namingTiers: NamingTier[];
  createdAt: string;
  updatedAt: string;
}

export interface DonorWallEntry {
  id: string;
  donorName: string;
  organization: string | null;
  amountNgnEquivalent: number;
  currency: Currency;
  campaignTitle: string | null;
  createdAt: string;
}

/**
 * Governance groups. NOTE: "BOARD_OF_TRUSTEES" / "TRUSTEE" are legacy internal
 * database keys retained for compatibility with existing rows — every display
 * label reads "Institutional Patron" (UPHF currently has no Trustees).
 */
export type LeadershipGroup =
  | "BOARD_OF_TRUSTEES"
  | "ADVISORY_BOARD"
  | "DIRECTORATE"
  | "PAST_DIRECTORS";
export type LeadershipCategory = "TRUSTEE" | "ADVISORY" | "DIRECTORATE" | "HERITAGE";

export interface LeadershipProfileStat {
  value: string;
  label: string;
}

export interface LeadershipDTO {
  id: string;
  /** URL-safe identifier, e.g. "friday-nwafor" — powers ?member= deep links and /about/leadership/[slug]. */
  slug: string;
  fullName: string;
  /** Post-nominal credentials, e.g. "BDS, FWACS, FMCDS" (null when not published). */
  credentials: string | null;
  role: string;
  category: LeadershipCategory;
  /** 2026 governance grouping — the authoritative grouping for UI rendering. */
  group: LeadershipGroup;
  /** Short teaser shown on governance cards and the line of succession. */
  bio: string;
  /** Optional one-line lede shown at the top of the full profile. */
  tagline?: string | null;
  /**
   * Long-form biography paragraphs for the "Read full profile" view.
   * Falls back to `[bio]` when a member has no extended profile yet.
   * Repo-managed in `src/lib/constants/leadership.ts` (merged by id in
   * `getLeadership`), so it works before/without a database column.
   */
  fullBio?: string[];
  /** Scannable appointments, honours and distinguished-service items. */
  highlights?: string[];
  /** Headline numbers rendered as stat callouts on the profile. */
  stats?: LeadershipProfileStat[];
  tenure: string | null;
  imageUrl: string | null;
  displayOrder: number;
}

export interface StewardshipReportDTO {
  id: string;
  title: string;
  fiscalYear: string;
  reportType: ReportType;
  fileUrl: string;
  fileSize: string | null;
  summary: string | null;
  createdAt: string;
}

// Supabase-shaped rows (for supabase/migrations parity + admin tooling)
export interface Database {
  campaigns: CampaignDTO;
  donations: {
    id: string;
    campaign_id: string | null;
    donor_name: string;
    donor_email: string;
    organization: string | null;
    amount: string;
    currency: Currency;
    amount_ngn_equivalent: number;
    is_alumni: boolean;
    graduation_year: number | null;
    display_on_donor_wall: boolean;
    payment_status: PaymentStatus;
    payment_gateway: PaymentGateway;
    gateway_reference: string | null;
    pledge_reference: string | null;
    created_at: string;
    verified_at: string | null;
  };
}
