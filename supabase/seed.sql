-- UPHF Seed Data — supabase/seed.sql
-- Run after migration: psql $DATABASE_URL -f supabase/seed.sql

-- ============================================================
-- CAMPAIGNS (4 flagship)
-- ============================================================
insert into campaigns (slug, title, category, short_description, description, image_url, target_amount_ngn, amount_raised_ngn, donor_count, is_active, is_featured, naming_tiers)
values
(
  'golden-jubilee-endowment-fund',
  'The Golden Jubilee Endowment Fund',
  'ENDOWMENT',
  'A ₦5 billion perpetual endowment to secure UNIPORT''s next 50 years of academic excellence.',
  'Launched ahead of the University of Port Harcourt''s Golden Jubilee, this perpetual endowment anchors the University''s long-term financial independence. Principal is preserved in ring-fenced fiduciary accounts; only audited investment income funds professorial chairs, library acquisitions, laboratory renewal, and competitive student bursaries. Every gift is receipted, ring-fenced, and reported quarterly. Donors of ₦50M+ are recognised with named endowment windows and permanent inscription in the Advancement Centre Founders Gallery.',
  null,
  5000000000, 1287500000, 342, true, true,
  '[{"tier":"Founders Circle","min_ngn":100000000,"benefit":"Named Endowment Window + Founders Gallery inscription + annual Vice-Chancellor''s dinner"},{"tier":"Gold Laureate","min_ngn":50000000,"benefit":"Named professorial chair support fund + plaque in Advancement Centre"},{"tier":"Jubilee Patron","min_ngn":10000000,"benefit":"Named bursary line + certificate + annual impact report dedication"},{"tier":"Friend of the Jubilee","min_ngn":1000000,"benefit":"Digital Donor Wall of Honor + jubilee lapel insignia"}]'::jsonb
),
(
  'unique-uniport-indigent-scholars-fund',
  'Unique UNIPORT Indigent Scholars Fund',
  'SCHOLARSHIP',
  'Keep brilliant but indigent students in school — full and partial scholarships, upkeep stipends, and emergency aid.',
  'No brilliant Unique should drop out for lack of funds. This fund provides full-tuition scholarships, accommodation support, upkeep stipends, and emergency grants to rigorously verified indigent students across all faculties. Disbursement is need-tested by the Student Affairs and Advancement offices, with each scholar paired to a donor stewardship file showing enrolment, GPA progression, and graduation outcomes. ₦350,000 keeps one student fully enrolled for an academic year.',
  null,
  750000000, 214600000, 891, true, true,
  '[{"tier":"Full Scholar Patron","min_ngn":1400000,"benefit":"Name one 4-year scholar + annual scholar letter + graduation invitation"},{"tier":"Annual Bursary Sponsor","min_ngn":350000,"benefit":"Fund one student for a full session + progress report"},{"tier":"Upkeep Partner","min_ngn":100000,"benefit":"Stipend + emergency aid pool + termly impact brief"}]'::jsonb
),
(
  'stem-digital-innovation-labs-upgrade',
  'STEM & Digital Innovation Labs Upgrade',
  'INFRASTRUCTURE',
  'Re-tool 12 science and engineering laboratories with modern instrumentation and campus-wide digital fabrication capacity.',
  'In partnership with industry and the Faculties of Science, Engineering, and Computing, this campaign re-tools twelve teaching and research laboratories — instrumentation, power conditioning, fume extraction, high-speed connectivity, and a shared digital fabrication (Fab) studio at Delta Park. Each lab upgrade is delivered as a milestone tranche with independent quantity-surveyor certification, photographic evidence, and commissioning reports published to donors before the next tranche is released.',
  null,
  1800000000, 642300000, 187, true, true,
  '[{"tier":"Named Laboratory","min_ngn":150000000,"benefit":"Full lab naming rights for 15 years + commissioning plaque + annual open-day"},{"tier":"Innovation Bay","min_ngn":50000000,"benefit":"Named fabrication bay / instrumentation suite + branding wall"},{"tier":"Equipment Patron","min_ngn":5000000,"benefit":"Named equipment line + calibration certificate dedication"}]'::jsonb
),
(
  'class-of-1998-legacy-research-chairs',
  'Alumni Class Legacy — Research Chairs & Lecture Wing',
  'ALUMNI_CLASS',
  'Class-set reunion giving: endow two industry-linked research chairs and refurbish the Delta Park lecture wing.',
  'The reunion-giving vehicle for anniversary class sets (10th, 20th, 25th, 30th). The pilot cohort — friends of the University across the 1988–1998 sets — is endowing two industry-linked Research Chairs (Energy Transition; Public Health & Environment) and refurbishing the Delta Park lecture wing with tiered seating, acoustic treatment, and solar-backed power. Class captains receive a reunion toolkit: pledge cards, peer-to-peer pages, and a legacy plaque listing every class donor.',
  null,
  900000000, 187450000, 264, true, true,
  '[{"tier":"Legacy Chair Founder","min_ngn":75000000,"benefit":"Co-name a research chair + inaugural lecture honour"},{"tier":"Lecture Wing Patron","min_ngn":25000000,"benefit":"Named row + reunion plaque + convocation recognition"},{"tier":"Class Donor","min_ngn":250000,"benefit":"Class legacy roll + reunion yearbook feature"}]'::jsonb
)
on conflict (slug) do update set
  title = excluded.title,
  category = excluded.category,
  short_description = excluded.short_description,
  description = excluded.description,
  target_amount_ngn = excluded.target_amount_ngn,
  amount_raised_ngn = excluded.amount_raised_ngn,
  donor_count = excluded.donor_count,
  is_active = excluded.is_active,
  is_featured = excluded.is_featured,
  naming_tiers = excluded.naming_tiers;

-- ============================================================
-- LEADERSHIP — 2026 INSTITUTIONAL & FOUNDATION UPDATE
-- ============================================================
-- Groups: BOARD_OF_TRUSTEES (Institutional Patron; legacy internal key), ADVISORY_BOARD,
--         DIRECTORATE (University Advancement Centre), PAST_DIRECTORS (heritage archive:
--         the directors' line of succession).
-- IDs are deterministic so re-running this seed updates in place instead of duplicating.
-- Requires migrations 002_leadership_2026.sql (credentials + "group") and
-- 003_advisory_board.sql (ADVISORY_BOARD group / ADVISORY category).

-- Clear superseded pre-2026 placeholder records by name (legacy rows had random UUIDs).
delete from leadership_members
where full_name in (
  'Professor Nimi Dimkpa Briggs',
  'Professor Ngozi Odu',
  'Professor Henry E. Alapiki',
  'Professor Leo Osuji',
  'Professor Uzoma D. Chima',
  'Mrs. Gloria O. Jim-Daniels'
);

insert into leadership_members
  (id, full_name, credentials, role, category, "group", bio, tenure, display_order, is_active)
values
  -- ── ACTIVE 2026 · INSTITUTIONAL PATRON ──
  -- Order: Vice-Chancellor (Institutional Patron) first
  (
    '20260001-0000-4000-a000-000000000001',
    'Prof. Chike Princewill Rewhuamwhu Chike',
    'B.Med.Sc., M.B., B.S., M.Sc., MD (UPH), FAGP, FIIA, DMP, DSSRS',
    '10th Vice-Chancellor, University of Port Harcourt & Institutional Patron, UPHF',
    'TRUSTEE', 'BOARD_OF_TRUSTEES',
    'Professor of Cardiovascular and Tissue Perfusion Physiology and three-time Commissioner for Health in Rivers State. Inaugurated in July 2026 as the 10th Vice-Chancellor of UNIPORT, championing the "Shared Vision for a Globally Respected University" and an Eight-Point Strategic Agenda focused on technological innovation, impactful research, societal relevance, and sustainable development.',
    'Assumed Office: July 2026', 2, true
  ),
  -- ── ACTIVE 2026 · ADVISORY BOARD ──
  (
    '20260011-0000-4000-a000-00000000011',
    'Dr. Stanley Lawson',
    'B.Sc. Geology · M.Sc. Petroleum Geology · MBA Finance · Ph.D. Business Administration',
    'Chairman, Advisory Board',
    'ADVISORY', 'ADVISORY_BOARD',
    'Chairman of the Advisory Board. A geologist and drilling engineer who rose through banking and finance to Managing Director/Chief Executive of African Express Bank, then served as NNPC''s Chief Financial Officer (2004–2009). He now consults on oil and gas financing.',
    null, 24, true
  ),
  (
    '20260012-0000-4000-a000-00000000012',
    'Shedrack Akalokwo Esq.',
    null,
    'Alternate Chairman, Advisory Board',
    'ADVISORY', 'ADVISORY_BOARD',
    'Alternate Chairman of the Advisory Board of the University of Port Harcourt Foundation.',
    null, 25, true
  ),
  (
    '20260013-0000-4000-a000-00000000013',
    'Dr. Andy Wabali',
    null,
    'Advisory Board Member',
    'ADVISORY', 'ADVISORY_BOARD',
    'Member of the Advisory Board of the University of Port Harcourt Foundation.',
    null, 26, true
  ),
  (
    '20260014-0000-4000-a000-00000000014',
    'HRH. Otonye Efebo',
    null,
    'Advisory Board Member',
    'ADVISORY', 'ADVISORY_BOARD',
    'Member of the Advisory Board of the University of Port Harcourt Foundation.',
    null, 27, true
  ),
  (
    '20260015-0000-4000-a000-00000000015',
    'Prof. Innocent Barikor',
    null,
    'Advisory Board Member',
    'ADVISORY', 'ADVISORY_BOARD',
    'Member of the Advisory Board of the University of Port Harcourt Foundation.',
    null, 28, true
  ),
  (
    '20260016-0000-4000-a000-00000000016',
    'Dr. Paterson Ogon',
    null,
    'Advisory Board Member',
    'ADVISORY', 'ADVISORY_BOARD',
    'Member of the Advisory Board of the University of Port Harcourt Foundation.',
    null, 29, true
  ),
  (
    '20260017-0000-4000-a000-00000000017',
    'Dr. Gift Worlu',
    null,
    'Advisory Board Member',
    'ADVISORY', 'ADVISORY_BOARD',
    'Member of the Advisory Board of the University of Port Harcourt Foundation.',
    null, 30, true
  ),
  (
    '20260018-0000-4000-a000-00000000018',
    'Mr. Joseph Akedesuo',
    null,
    'Advisory Board Member',
    'ADVISORY', 'ADVISORY_BOARD',
    'Member of the Advisory Board of the University of Port Harcourt Foundation.',
    null, 31, true
  ),
  -- ── ACTIVE 2026 · EXECUTIVE DIRECTORATE ──
  (
    '20260004-0000-4000-a000-000000000004',
    'Prof. Friday Nwafor',
    'BA (Theatre Arts) · MA (Film Studies) · PhD (Film Studies) · DGN · FTA',
    'Executive Director, University of Port Harcourt Foundation (UPHF)',
    'DIRECTORATE', 'DIRECTORATE',
    'Professor of Documentary Film and pioneer Head of the Department of Film and Multimedia Studies at UNIPORT. A full Professor since 2020 who has taught for 19 years, he now leads the Foundation from the University Advancement Centre, Delta Park — driving endowment growth, alumni relations, corporate CSR partnerships, and donor stewardship.',
    'Executive Director, UPHF · 2026 – present', 4, true
  ),
  -- ── INSTITUTIONAL HERITAGE · DIRECTORS OF THE FOUNDATION (LINE OF SUCCESSION) ──
  (
    '20260115-0000-4000-a000-000000000115',
    'Prof. Mbuk B. Ebong',
    'KSJ',
    'Pioneer Director, University Advancement Centre (UAC)',
    'HERITAGE', 'PAST_DIRECTORS',
    'The pioneer Director of the University Advancement Centre (UAC), serving 2000–2010 — founding head of UNIPORT''s advancement work, in whose tenure the 2002 MacArthur Foundation catalyst took root.',
    '2000–2010', 110, true
  ),
  (
    '20260116-0000-4000-a000-000000000116',
    'Prof. Andrew I. Jeo',
    null,
    '2nd Director, University Advancement Centre (UAC)',
    'HERITAGE', 'PAST_DIRECTORS',
    'Second Director of the University Advancement Centre (UAC), serving 2010–2012 — carrying the advancement model from the 2002 MacArthur catalyst toward the Foundation''s incorporation in 2013.',
    '2010–2012', 111, true
  ),
  (
    '20260103-0000-4000-a000-000000000103',
    'Prof. (Mrs.) Ngozi Nma Odu',
    null,
    '1st Acting Executive Director, UPHF',
    'HERITAGE', 'PAST_DIRECTORS',
    'Professor of Food and Public Health Microbiology. Served as Acting Director of the University Advancement Centre (2012–2014) and as the Foundation''s first Acting Executive Director (2014–2015). Later Deputy Governor of Rivers State.',
    '2012–2014 (UAC) · 2014–2015 (UPHF)', 112, true
  ),
  (
    '20260104-0000-4000-a000-000000000104',
    'Prof. Henry E. Alapiki',
    null,
    'Executive Director, UPHF',
    'HERITAGE', 'PAST_DIRECTORS',
    'Professor of Political Science and former Dean of the Faculty of Social Sciences. Listed as Executive Director / Director of UPHF in the University''s 31st Convocation Brochure (2014/2015 & 2015/2016 sessions) and on the Institute of Petroleum Studies (IPS) Governing Board. Expanded the MacArthur and Nigeria Higher Education Foundation (NHEF) partnerships that anchored early advancement capacity building.',
    '2015–2020', 113, true
  ),
  (
    '20260110-0000-4000-a000-000000000110',
    'Prof. Chukwudi Ochi Onyeaso',
    'BDS, FWACS, FMCDS',
    'Executive Director, UPHF (2020–2022)',
    'HERITAGE', 'PAST_DIRECTORS',
    'Professor of Orthodontics and Dentistry who served as Executive Director of the Foundation during the 2021 administration, as documented in official UNIPORT/OWSD institutional briefings. Subsequently appointed Deputy Vice-Chancellor (Administration & Advancement) of the University.',
    '2020–2022 · now DVC (Administration & Advancement)', 114, true
  ),
  (
    '20260105-0000-4000-a000-000000000105',
    'Prof. Leo C. Osuji',
    'FAS',
    'Executive Director, UPHF (2022–2024)',
    'HERITAGE', 'PAST_DIRECTORS',
    'Professor of Industrial and Environmental Chemistry. Served as Executive Director of the Foundation and represented UPHF on the Governing Board of the Institute of Petroleum and Energy Studies (IPES).',
    '2022–2024', 115, true
  ),
  (
    '20260106-0000-4000-a000-000000000106',
    'Prof. Uzoma D. Chima',
    'B.For, MF, PhD',
    'Executive Director, UPHF (2024–2025)',
    'HERITAGE', 'PAST_DIRECTORS',
    'Professor of Forestry and Wildlife Management. Listed as Executive Director of the University of Port Harcourt Foundation in the University''s 35th Convocation Brochure (published July 2025 for the 2021/2022 & 2022/2023 sessions). Currently the Senate Representative on the University''s 17th Governing Council.',
    '2024–2025 · 35th Convocation cycle', 116, true
  )
on conflict (id) do update set
  full_name = excluded.full_name,
  credentials = excluded.credentials,
  role = excluded.role,
  category = excluded.category,
  "group" = excluded."group",
  bio = excluded.bio,
  tenure = excluded.tenure,
  display_order = excluded.display_order,
  is_active = excluded.is_active;

-- Portraits: served from /public so plaque photography ships with the site
-- (extended profile fields — full biography, highlights, stats — live in
-- src/lib/constants/leadership.ts and are merged by id in getLeadership).
update leadership_members
set image_url = '/leadership/friday-nwafor.jpg'
where id = '20260004-0000-4000-a000-000000000004';

update leadership_members set image_url = '/leadership/chike-princewill-rewhuamwhu-chike.jpg' where id = '20260001-0000-4000-a000-000000000001';
update leadership_members set image_url = '/leadership/stanley-lawson.jpg' where id = '20260011-0000-4000-a000-000000000011';

update leadership_members set image_url = '/leadership/mbuk-b-ebong.jpg'        where id = '20260115-0000-4000-a000-000000000115';
update leadership_members set image_url = '/leadership/andrew-i-jeo.jpg'        where id = '20260116-0000-4000-a000-000000000116';
update leadership_members set image_url = '/leadership/ngozi-nma-odu.jpg'       where id = '20260103-0000-4000-a000-000000000103';
update leadership_members set image_url = '/leadership/henry-e-alapiki.jpg'     where id = '20260104-0000-4000-a000-000000000104';
update leadership_members set image_url = '/leadership/chukwudi-ochi-onyeaso.jpg' where id = '20260110-0000-4000-a000-000000000110';
update leadership_members set image_url = '/leadership/leo-c-osuji.jpg'         where id = '20260105-0000-4000-a000-000000000105';
update leadership_members set image_url = '/leadership/uzoma-d-chima.jpg'       where id = '20260106-0000-4000-a000-000000000106';

-- Retired record — not an Institutional Patron.
delete from leadership_members where id = '20260003-0000-4000-a000-000000000003';

-- Removed from public listings at the Foundation's request
-- (also filtered from public listings in getLeadership until this seed runs).
delete from leadership_members where id = '20260002-0000-4000-a000-000000000002';

-- Founding Incorporated records (RC 61670) removed entirely at the
-- Foundation's request (also filtered from public listings in getLeadership).
delete from leadership_members where id in (
  '20260101-0000-4000-a000-000000000101',
  '20260102-0000-4000-a000-000000000102',
  '20260107-0000-4000-a000-000000000107',
  '20260108-0000-4000-a000-000000000108',
  '20260109-0000-4000-a000-000000000109'
);

-- ============================================================
-- STEWARDSHIP REPORTS
-- ============================================================
insert into stewardship_reports (title, fiscal_year, report_type, file_url, file_size, summary)
values
  ('Annual Impact Report 2024 — Advancing Excellence', '2024', 'ANNUAL_IMPACT', '/reports/uphf-annual-impact-2024.pdf', '70 KB', 'Scholarships disbursed, lab milestones commissioned, and endowment growth with audited highlights.'),
  ('Audited Financial Statements FY 2024', '2024', 'AUDITED_FINANCIAL', '/reports/uphf-audited-financials-2024.pdf', '64 KB', 'Independent external audit opinion, statement of financial position, and fund-by-fund accounting.'),
  ('Q4 2024 Stewardship & Milestone Bulletin', '2024', 'QUARTERLY', '/reports/uphf-q4-2024-bulletin.pdf', '63 KB', 'Quarterly tranche releases, lab commissioning photos, and scholar progression notes.'),
  ('Annual Impact Report 2023 — The Stewardship Year', '2023', 'ANNUAL_IMPACT', '/reports/uphf-annual-impact-2023.pdf', '64 KB', 'Foundations of the ring-fenced reporting protocol and class-set reunion giving pilots.'),
  ('Audited Financial Statements FY 2023', '2023', 'AUDITED_FINANCIAL', '/reports/uphf-audited-financials-2023.pdf', '58 KB', 'Prior-year audited statements and comparative fund performance.'),
  ('Endowment Performance Statement H1 2025', '2025', 'ENDOWMENT_STATEMENT', '/reports/uphf-endowment-h1-2025.pdf', '62 KB', 'Interim endowment principal, yield, and disbursement schedule.')
on conflict do nothing;

-- ============================================================
-- SAMPLE VERIFIED DONOR WALL ENTRIES (opted-in)
-- ============================================================
-- Attached to the Golden Jubilee campaign for display purposes
do $$
declare
  jubilee_id uuid;
begin
  select id into jubilee_id from campaigns where slug = 'golden-jubilee-endowment-fund' limit 1;
  if jubilee_id is not null then
    insert into donations (campaign_id, donor_name, donor_email, organization, amount, currency, amount_ngn_equivalent, is_alumni, graduation_year, display_on_donor_wall, payment_status, payment_gateway, gateway_reference, pledge_reference, verified_at)
    values
      (jubilee_id, 'Engr. Tamunoemi Horsfall', 'donor.wall+1@example.org', 'Horsfall Energy Ltd', 5000000, 'NGN', 5000000, true, 1994, true, 'VERIFIED', 'PAYSTACK', 'seed-ref-0001', 'UPHF-2024-0001', now()),
      (jubilee_id, 'Dr. (Mrs.) Adaeze Okonkwo', 'donor.wall+2@example.org', null, 2500, 'USD', 3750000, true, 2001, true, 'VERIFIED', 'STRIPE', 'seed-ref-0002', 'UPHF-2024-0002', now()),
      (jubilee_id, 'Class of 1998 Reunion Committee', 'donor.wall+3@example.org', 'UNIPORT Alumni — Class of 1998', 12000000, 'NGN', 12000000, true, 1998, true, 'VERIFIED', 'BANK_WIRE', 'seed-ref-0003', 'UPHF-2024-0003', now()),
      (jubilee_id, 'Anonymous Friend of UNIPORT', 'donor.wall+4@example.org', null, 1000, 'GBP', 1900000, false, null, false, 'VERIFIED', 'STRIPE', 'seed-ref-0004', 'UPHF-2024-0004', now())
    on conflict (gateway_reference) do nothing;
  end if;
end $$;
