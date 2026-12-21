-- 003_advisory_board.sql
-- Adds the Advisory Board to the UPHF governance model: widens the "group" and
-- category checks to admit 'ADVISORY_BOARD' / 'ADVISORY'. The historical
-- 'BOARD_OF_TRUSTEES' / 'TRUSTEE' keys stay in place for compatibility with
-- existing rows (public listings label that group "Institutional Patron";
-- UPHF currently has no Trustees).
-- Safe to run repeatedly (idempotent).

alter table leadership_members
  drop constraint if exists leadership_members_group_check;

alter table leadership_members
  add constraint leadership_members_group_check
  check ("group" in ('BOARD_OF_TRUSTEES','ADVISORY_BOARD','DIRECTORATE','PAST_DIRECTORS'));

alter table leadership_members
  drop constraint if exists leadership_members_category_check;

alter table leadership_members
  add constraint leadership_members_category_check
  check (category in ('TRUSTEE','ADVISORY','DIRECTORATE','HERITAGE'));

create index if not exists idx_leadership_group
  on leadership_members ("group", is_active, display_order);
