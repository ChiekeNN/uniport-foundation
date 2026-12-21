"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Link2,
  X,
} from "lucide-react";
import type { LeadershipDTO } from "@/types/database";
import { leadershipInitials } from "@/components/leadership-avatar";
import { cn } from "@/lib/utils";

/**
 * "Read full profile" viewer for every Foundation member.
 * -------------------------------------------------------
 * Any card / spotlight on the page calls `openLeadershipProfile(slug)`, which
 * (a) deep-links the profile as `?member=<slug>` so it survives refresh and
 * can be shared, and (b) broadcasts an event that <ProfileModalHost> listens
 * for. The host also reads the URL on load and on back/forward navigation,
 * so links like /about?member=friday-nwafor#governance open straight onto
 * the person's profile. Close removes the param; ←/→ browse members.
 */
export const OPEN_PROFILE_EVENT = "uphf:open-leadership-profile";

function setMemberParam(slug: string | null) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set("member", slug);
  else url.searchParams.delete("member");
  window.history.pushState(null, "", url.toString());
}

export function openLeadershipProfile(slug: string) {
  setMemberParam(slug);
  notifyStore(slug);
  window.dispatchEvent(new CustomEvent<string>(OPEN_PROFILE_EVENT, { detail: slug }));
}

/* ── External store holding the open profile's slug ───────────────────────
 * Mirrors the ?member= URL param so back/forward navigation and shared links
 * stay in sync. useSyncExternalStore gives a hydration-safe initial read:
 * the server snapshot is always null (no modal in SSR markup), then React
 * re-reads the client snapshot after hydration. */
type StoreListener = () => void;
const storeListeners = new Set<StoreListener>();
let storeSnapshot: string | null = null;
let storeReady = false;

function readUrlSlug(): string | null {
  return new URLSearchParams(window.location.search).get("member");
}

function notifyStore(slug: string | null) {
  storeReady = true;
  storeSnapshot = slug;
  storeListeners.forEach((l) => l());
}

function subscribeStore(onStoreChange: StoreListener) {
  storeListeners.add(onStoreChange);
  const onPop = () => notifyStore(readUrlSlug());
  window.addEventListener("popstate", onPop);
  return () => {
    storeListeners.delete(onStoreChange);
    window.removeEventListener("popstate", onPop);
  };
}

function getStoreSnapshot(): string | null {
  if (!storeReady) {
    storeReady = true;
    storeSnapshot = typeof window === "undefined" ? null : readUrlSlug();
  }
  return storeSnapshot;
}

function getServerSnapshot(): string | null {
  return null;
}

const GROUP_EYEBROW: Record<LeadershipDTO["group"], string> = {
  BOARD_OF_TRUSTEES: "Institutional Patron",
  ADVISORY_BOARD: "Advisory Board",
  DIRECTORATE: "Executive Director",
  PAST_DIRECTORS: "Past Director",
};

export function ProfileModalHost({ leaders }: { leaders: LeadershipDTO[] }) {
  const storeSlug = useSyncExternalStore(subscribeStore, getStoreSnapshot, getServerSnapshot);
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const ordered = useMemo(
    () => [...leaders].sort((a, b) => a.displayOrder - b.displayOrder),
    [leaders]
  );
  const slug = storeSlug && ordered.some((m) => m.slug === storeSlug) ? storeSlug : null;
  const index = ordered.findIndex((m) => m.slug === slug);
  const member = index >= 0 ? ordered[index] : null;
  const prev = index > 0 ? ordered[index - 1] : ordered[ordered.length - 1];
  const next = index >= 0 ? ordered[(index + 1) % ordered.length] : null;

  const close = useCallback(() => {
    setCopied(false);
    setMemberParam(null);
    notifyStore(null);
  }, []);

  const step = useCallback((target: LeadershipDTO | null | undefined) => {
    if (!target) return;
    setCopied(false);
    setMemberParam(target.slug);
    notifyStore(target.slug);
  }, []);

  // Scroll-lock + keyboard (Esc closes, ←/→ browse) while open.
  useEffect(() => {
    if (!member) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(next);
      if (e.key === "ArrowLeft") step(prev);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [member, close, step, prev, next]);

  async function copyProfileLink() {
    const url = `${window.location.origin}/about?member=${member!.slug}#governance`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  if (!member) return null;

  const paragraphs = member.fullBio?.length ? member.fullBio : [member.bio];
  const credentialChips = member.credentials
    ? member.credentials.split("·").map((c) => c.trim()).filter(Boolean)
    : [];
  const isSittingDirector = member.group === "DIRECTORATE";

  return (
    <div
      className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Full profile of ${member.fullName}`}
    >
      <button
        type="button"
        aria-label="Close profile"
        onClick={close}
        className="animate-fade-in absolute inset-0 cursor-default bg-[#0B1E4B]/70 backdrop-blur-sm"
      />
      <div className="animate-profile-in relative grid max-h-[94vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-4xl sm:rounded-3xl md:grid-cols-[320px_1fr] md:overflow-hidden">
        <button
          ref={closeRef}
          type="button"
          onClick={close}
          aria-label="Close profile"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#173377] shadow-md ring-1 ring-slate-200 transition hover:bg-[#173377] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A419]"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {/* ── Portrait rail ─────────────────────────────────────────────── */}
        <aside className="bg-gradient-to-b from-[#173377] via-[#122A63] to-[#0C76B4] p-6 text-white md:p-7">
          <div className="flex items-start gap-4 md:block">
            <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-2xl shadow-lg ring-2 ring-[#D6A419]/70 md:aspect-[4/5] md:h-auto md:w-full">
              {member.imageUrl ? (
                <Image
                  src={member.imageUrl}
                  alt={`Portrait of ${member.fullName} in academic regalia`}
                  fill
                  sizes="(max-width: 768px) 120px, 320px"
                  priority
                  className="object-cover object-[50%_12%]"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center bg-white/10 font-serif text-4xl font-bold text-[#D6A419]">
                  {leadershipInitials(member.fullName)}
                </span>
              )}
            </div>
            <div className="min-w-0 md:mt-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6A419]">
                {GROUP_EYEBROW[member.group]}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl leading-tight">{member.fullName}</h3>
              <p className="mt-1.5 text-xs font-bold uppercase leading-relaxed tracking-wider text-white/85">
                {member.role}
              </p>
              {isSittingDirector ? (
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-200">
                  <BadgeCheck className="h-3.5 w-3.5" /> Currently in office
                </span>
              ) : member.tenure ? (
                <p className="mt-3 text-xs italic text-white/60">{member.tenure}</p>
              ) : null}
            </div>
          </div>
          {credentialChips.length ? (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {credentialChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/90"
                >
                  {chip}
                </span>
              ))}
            </div>
          ) : null}
          {member.tenure && isSittingDirector ? (
            <p className="mt-4 text-xs italic text-white/60">{member.tenure}</p>
          ) : null}
          <p className="mt-5 hidden text-[11px] leading-relaxed text-white/45 md:block">
            Profile {index + 1} of {ordered.length} · University of Port Harcourt Foundation
          </p>
        </aside>

        {/* ── Biography ─────────────────────────────────────────────────── */}
        <div className="p-6 md:max-h-[90vh] md:overflow-y-auto md:p-8">
          {member.tagline ? (
            <p className="font-serif text-lg leading-snug text-[#173377]">{member.tagline}</p>
          ) : null}

          {member.stats?.length ? (
            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {member.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-[#173377]/10 bg-[#173377]/5 px-3 py-3.5 text-center"
                >
                  <p className="font-serif text-xl font-black text-[#173377]">{s.value}</p>
                  <p className="mt-1 text-[10.5px] font-semibold leading-snug text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D6A419]">
            Biography
          </p>
          <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-slate-700">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className={cn(
                  i === 0 &&
                    "first-letter:float-left first-letter:mr-2 first-letter:font-serif first-letter:text-5xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-[#173377]"
                )}
              >
                {para}
              </p>
            ))}
          </div>

          {member.highlights?.length ? (
            <>
              <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D6A419]">
                Distinguished service &amp; highlights
              </p>
              <ul className="mt-3 space-y-2.5">
                {member.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A419]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          {/* ── Actions ─────────────────────────────────────────────────── */}
          <div className="mt-9 flex flex-wrap items-center gap-2.5 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={copyProfileLink}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#173377] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#0C76B4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A419]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Link2 className="h-3.5 w-3.5" />}
              {copied ? "Link copied!" : "Copy profile link"}
            </button>
            <a
              href={`/about/leadership/${member.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#173377]/25 px-4 py-2.5 text-xs font-bold text-[#173377] transition hover:border-[#D6A419] hover:text-[#0C76B4]"
            >
              Full profile page <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <div className="ml-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => step(prev)}
                title={`Previous profile: ${prev?.fullName ?? ""}`}
                aria-label={`Previous profile: ${prev?.fullName ?? ""}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#173377] transition hover:border-[#D6A419] hover:bg-[#FFFBEB]"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
              </button>
              <button
                type="button"
                onClick={() => step(next)}
                title={`Next profile: ${next?.fullName ?? ""}`}
                aria-label={`Next profile: ${next?.fullName ?? ""}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-[#173377] transition hover:border-[#D6A419] hover:bg-[#FFFBEB]"
              >
                <ChevronRight className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-slate-400">
            Tip: use ← → arrow keys to browse members, Esc to close.
          </p>
        </div>
      </div>
    </div>
  );
}
