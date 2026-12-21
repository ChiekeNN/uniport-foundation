"use client";

import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { LeadershipDTO } from "@/types/database";
import { cn } from "@/lib/utils";
import { LeadershipAvatar } from "@/components/leadership-avatar";
import { ProfileModalHost, openLeadershipProfile } from "@/components/profile-modal";
import {
  INCORPORATION,
  LEADERSHIP_GROUPS,
  directorsSuccession,
  isFoundingTrustee,
  leadershipByGroup,
} from "@/lib/constants/leadership";

const GROUP_ANCHORS = {
  BOARD_OF_TRUSTEES: "governance-trustees",
  DIRECTORATE: "governance-directorate",
  PAST_DIRECTORS: "governance-heritage",
} as const;

/**
 * Every member card is a door into that person's profile: selecting a card
 * (mouse, touch or keyboard) opens the immersive profile viewer with their
 * portrait, full biography, highlights and a shareable `?member=` link.
 */
function ReadProfileCue({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold text-[#0C76B4] transition-colors group-hover:text-[#173377] ${
        compact ? "mt-3 text-[11px]" : "mt-4 text-xs"
      }`}
    >
      <BookOpen className="h-3.5 w-3.5 text-[#D6A419]" />
      Read full profile
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </span>
  );
}

function MemberCard({
  member,
  tone,
}: {
  member: LeadershipDTO;
  tone: "trustee" | "directorate" | "heritage";
}) {
  const roleTone =
    tone === "trustee" ? "text-[#D6A419]" : tone === "directorate" ? "text-[#0C76B4]" : "text-slate-500";
  const size = tone === "heritage" ? "text-base" : "text-lg";

  return (
    <button
      type="button"
      onClick={() => openLeadershipProfile(member.slug)}
      aria-haspopup="dialog"
      aria-label={`Read the full profile of ${member.fullName}, ${member.role}`}
      className={cn(
        "uphf-card group block h-full w-full cursor-pointer rounded-2xl border border-slate-200 p-6 text-left shadow-[0_1px_3px_rgba(23,51,119,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6A419]/60 hover:shadow-[0_12px_32px_rgba(23,51,119,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A419]",
        tone === "heritage" && "bg-slate-50"
      )}
    >
      <span className="flex items-start gap-4">
        <LeadershipAvatar
          member={member}
          tone={tone}
          className={tone === "heritage" ? "h-12 w-12" : "h-14 w-14"}
          monogramClassName={tone === "heritage" ? "text-lg" : "text-xl"}
        />
        <span className="min-w-0">
          <span className={`block font-serif ${size} leading-tight text-[#173377]`}>
            {member.fullName}
          </span>
          {member.credentials ? (
            <span className="mt-1 block text-[11px] font-semibold leading-relaxed tracking-wide text-slate-500">
              {member.credentials}
            </span>
          ) : null}
          <span
            className={`mt-1.5 block ${tone === "heritage" ? "text-[11px]" : "text-xs"} font-bold uppercase leading-relaxed tracking-wider ${roleTone}`}
          >
            {member.role}
          </span>
          {member.tenure ? (
            <span className="mt-0.5 block text-xs italic text-slate-500">{member.tenure}</span>
          ) : null}
        </span>
      </span>
      <span
        className={`mt-3 block ${tone === "heritage" ? "text-[13px]" : "text-sm"} leading-relaxed text-slate-600 line-clamp-3`}
      >
        {member.bio}
      </span>
      <ReadProfileCue compact={tone === "heritage"} />
    </button>
  );
}

/**
 * Governance & Leadership (2026) — shared between the homepage and /about#governance.
 *
 * Renders three stacked, anchor-linked sections:
 *   1. Institutional Patrons & Board of Trustees
 *   2. Executive Directorate (University Advancement Centre)
 *   3. Founding Stewards & Past Directors (2002–Present)
 *
 * Every card opens that member's full profile (see ProfileModalHost), and a
 * `?member=<slug>` deep link opens a profile directly on page load.
 */
export function GovernanceSection({
  leaders,
  heading = true,
  ctaHref,
  ctaLabel = "Read the full governance profile",
  idPrefix = "",
}: {
  leaders: LeadershipDTO[];
  heading?: boolean;
  ctaHref?: string;
  ctaLabel?: string;
  /** Optional prefix so both the homepage and /about can own their own anchors. */
  idPrefix?: string;
}) {
  const anch = (key: keyof typeof GROUP_ANCHORS) => `${idPrefix}${GROUP_ANCHORS[key]}`;
  const trustees = leadershipByGroup(leaders, "BOARD_OF_TRUSTEES");
  const directorate = leadershipByGroup(leaders, "DIRECTORATE");
  const heritage = leadershipByGroup(leaders, "PAST_DIRECTORS");
  const founding = heritage.filter(isFoundingTrustee);
  const succession = directorsSuccession(leaders);

  const tabs = [
    { key: "BOARD_OF_TRUSTEES" as const, label: "Institutional Patrons & Board of Trustees", count: trustees.length },
    { key: "DIRECTORATE" as const, label: "Executive Directorate", count: directorate.length },
    { key: "PAST_DIRECTORS" as const, label: "Founding Trustees & Directors", count: heritage.length },
  ];

  return (
    <div>
      {heading ? (
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#D6A419]">
            Governance &amp; Leadership • 2026
          </p>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl text-[#173377] leading-tight">
            Institutional Patrons, Executive Directorate &amp; Institutional Heritage
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Fiduciary leadership drawn from UNIPORT&apos;s most distinguished scholars and
            administrators. Historic officeholders are preserved in the archive so institutional
            continuity is visible, not erased. Profiles are maintained by the Advancement office
            and editable via the admin CMS.
          </p>
          <div className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#173377] via-[#0C76B4] to-[#D6A419] mx-auto" />
        </div>
      ) : null}

      {/* Quick-jump tabs */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <a
            key={t.key}
            href={`#${anch(t.key)}`}
            className="rounded-full border border-[#173377]/20 bg-[#173377]/5 px-4 py-2 text-xs font-bold tracking-wide text-[#173377] transition hover:border-[#D6A419] hover:text-[#0C76B4]"
          >
            {t.label} <span className="ml-1 text-[#D6A419]">{t.count}</span>
          </a>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-slate-500">
        <span className="font-semibold text-[#173377]">Select any member</span> — a card, a
        portrait, a name in the line of succession — to read their full profile in the viewer.
      </p>

      {/* 1 — Institutional Patrons & Board of Trustees */}
      {trustees.length ? (
        <div id={anch("BOARD_OF_TRUSTEES")} className="mt-12 scroll-mt-28">
          <h3 className="font-serif text-2xl text-[#173377]">1. Institutional Patrons &amp; Board of Trustees</h3>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">{LEADERSHIP_GROUPS[0].caption}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {trustees.map((m) => (
              <MemberCard key={m.id} member={m} tone="trustee" />
            ))}
          </div>
        </div>
      ) : null}

      {/* 2 — Executive Directorate */}
      {directorate.length ? (
        <div id={anch("DIRECTORATE")} className="mt-14 scroll-mt-28">
          <h3 className="font-serif text-2xl text-[#173377]">
            2. Executive Directorate (University Advancement Centre)
          </h3>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">{LEADERSHIP_GROUPS[1].caption}</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {directorate.map((m) => (
              <MemberCard key={m.id} member={m} tone="directorate" />
            ))}
          </div>
        </div>
      ) : null}

      {/* 3 — Founding Trustees & Directors */}
      {heritage.length ? (
        <div id={anch("PAST_DIRECTORS")} className="mt-14 scroll-mt-28">
          <h3 className="font-serif text-2xl text-[#173377]">
            3. Founding Trustees &amp; Directors of the Foundation (2013–Present)
          </h3>
          <p className="mt-2 max-w-3xl text-sm text-slate-600">{LEADERSHIP_GROUPS[2].caption}</p>

          {/* 3a — line of succession */}
          <div className="mt-8">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D6A419]">
                Line of succession — directors of UPHF
              </p>
              <p className="text-[11px] text-slate-400">
                Chronological · “c.” marks terms reconstructed from convocation brochures
              </p>
            </div>
            <ol className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {succession.map((m, i) => {
                const sitting = m.group === "DIRECTORATE";
                return (
                  <li key={m.id} className="h-full">
                    <button
                      type="button"
                      onClick={() => openLeadershipProfile(m.slug)}
                      aria-haspopup="dialog"
                      aria-label={`Read the full profile of ${m.fullName}, ${m.role}`}
                      className={cn(
                        "uphf-card group block h-full w-full cursor-pointer rounded-xl border border-slate-200 p-5 text-left shadow-[0_1px_3px_rgba(23,51,119,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6A419]/60 hover:shadow-[0_12px_32px_rgba(23,51,119,0.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A419]",
                        sitting && "!border-[#D6A419]/60 bg-[#FFFBEB]/40"
                      )}
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#D6A419]">
                          {m.tenure?.split(" · ")[0] ?? `Term ${i + 1}`}
                        </span>
                        <span className="text-[10px] font-bold tabular-nums text-slate-300">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </span>
                      <span className="mt-2 flex items-center gap-3">
                        <LeadershipAvatar
                          member={m}
                          tone={sitting ? "directorate" : "heritage"}
                          className="h-10 w-10"
                          monogramClassName="text-sm"
                        />
                        <span className="min-w-0">
                          <span className="block font-serif text-base leading-tight text-[#173377]">
                            {m.fullName}
                          </span>
                          <span className="block text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">
                            {m.role}
                          </span>
                        </span>
                      </span>
                      <span className="mt-2.5 block text-[12.5px] leading-relaxed text-slate-600 line-clamp-3">
                        {m.bio}
                      </span>
                      {sitting ? (
                        <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                          In office
                        </span>
                      ) : null}
                      <ReadProfileCue compact />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* 3b — incorporated trustees (RC 61670) */}
          <div className="mt-10">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D6A419]">
                Incorporated Trustees — {INCORPORATION.rcNumber}
              </p>
              <p className="text-[11px] text-slate-400">
                Registered with the {INCORPORATION.body} on {INCORPORATION.date}
              </p>
            </div>
            <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {founding.map((m) => (
                <MemberCard key={m.id} member={m} tone="heritage" />
              ))}
            </div>
            <p className="mt-4 max-w-3xl text-[11px] leading-relaxed text-slate-400">
              {INCORPORATION.note}
            </p>
          </div>
        </div>
      ) : null}

      {ctaHref ? (
        <div className="mt-10 text-center">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0C76B4] hover:text-[#173377]"
          >
            {ctaLabel} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}

      {/* Full-profile viewer — opens from any card above (or a ?member= link). */}
      <ProfileModalHost leaders={leaders} />
    </div>
  );
}
