import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Landmark,
} from "lucide-react";
import { getLeadership } from "@/lib/data";
import { LEADERSHIP_2026 } from "@/lib/constants/leadership";
import { leadershipInitials } from "@/components/leadership-avatar";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";

export const revalidate = 120;

const GROUP_LABEL: Record<string, string> = {
  BOARD_OF_TRUSTEES: "Institutional Patrons & Board of Trustees",
  DIRECTORATE: "Executive Directorate",
  PAST_DIRECTORS: "Founding Trustees & Past Directors",
};

export function generateStaticParams() {
  return LEADERSHIP_2026.map((m) => ({ slug: m.slug }));
}

async function findMember(slug: string) {
  const leaders = await getLeadership();
  const member = leaders.find((m) => m.slug === slug);
  if (!member) return null;
  const ordered = [...leaders].sort((a, b) => a.displayOrder - b.displayOrder);
  const index = ordered.findIndex((m) => m.slug === slug);
  return {
    member,
    prev: ordered[(index - 1 + ordered.length) % ordered.length],
    next: ordered[(index + 1) % ordered.length],
    position: index + 1,
    total: ordered.length,
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const found = await findMember(slug);
  if (!found) return { title: "Leadership Profile Not Found" };
  const { member } = found;
  const description = member.tagline ?? member.bio;
  return {
    title: `${member.fullName} — ${member.role}`,
    description,
    alternates: { canonical: `/about/leadership/${member.slug}` },
    openGraph: {
      title: `${member.fullName} — ${member.role}`,
      description,
      type: "profile",
      images: member.imageUrl
        ? [{ url: member.imageUrl, width: 797, height: 853, alt: `Portrait of ${member.fullName}` }]
        : undefined,
    },
  };
}

export default async function LeadershipProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const found = await findMember(slug);
  if (!found) notFound();
  const { member, prev, next, position, total } = found;

  const paragraphs = member.fullBio?.length ? member.fullBio : [member.bio];
  const credentialChips = member.credentials
    ? member.credentials.split("·").map((c) => c.trim()).filter(Boolean)
    : [];
  const isSittingDirector = member.group === "DIRECTORATE";

  return (
    <div>
      {/* ── Header band with portrait ─────────────────────────────────── */}
      <section className="bg-[#173377] text-white">
        <div className="mx-auto max-w-7xl px-4 py-10 md:py-14">
          <Link
            href="/about#governance"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-white/70 transition hover:text-[#D6A419]"
          >
            <ArrowLeft className="h-4 w-4" /> All governance &amp; leadership
          </Link>
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl ring-4 ring-[#D6A419]/60 lg:mx-0">
              {member.imageUrl ? (
                <Image
                  src={member.imageUrl}
                  alt={`Portrait of ${member.fullName} in academic regalia`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 380px"
                  className="object-cover object-[50%_12%]"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center bg-[#0C76B4]/30 font-serif text-8xl font-bold text-[#D6A419]">
                  {leadershipInitials(member.fullName)}
                </span>
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="gold">{GROUP_LABEL[member.group]}</Badge>
                {isSittingDirector ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-200">
                    <BadgeCheck className="h-3.5 w-3.5" /> Currently in office
                  </span>
                ) : null}
              </div>
              <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{member.fullName}</h1>
              <p className="mt-3 text-sm font-bold uppercase tracking-wider text-[#D6A419]">
                {member.role}
              </p>
              {member.tagline ? (
                <p className="mt-4 max-w-2xl font-serif text-lg italic leading-relaxed text-white/80">
                  {member.tagline}
                </p>
              ) : null}
              {credentialChips.length ? (
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {credentialChips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-white/90"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              ) : null}
              {member.tenure ? (
                <p className="mt-4 text-sm italic text-white/60">{member.tenure}</p>
              ) : null}
              <p className="mt-6 text-xs text-white/45">
                Profile {position} of {total} · University of Port Harcourt Foundation (RC 61670)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.5fr_0.5fr]">
          <div>
            {member.stats?.length ? (
              <div className="mb-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {member.stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-[#173377]/10 bg-white px-4 py-5 text-center shadow-sm"
                  >
                    <p className="font-serif text-2xl font-black text-[#173377]">{s.value}</p>
                    <p className="mt-1.5 text-[11px] font-semibold leading-snug text-slate-500">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}

            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-[#D6A419]">
              <BookOpen className="h-4 w-4" /> Biography
            </p>
            <div className="mt-5 space-y-5 text-base leading-relaxed text-slate-700">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className={cn(
                    i === 0 &&
                      "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-[#173377]"
                  )}
                >
                  {para}
                </p>
              ))}
            </div>

            {member.highlights?.length ? (
              <div className="mt-12">
                <p className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-[#D6A419]">
                  <Award className="h-4 w-4" /> Distinguished service &amp; highlights
                </p>
                <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {member.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2.5 border-b border-dashed border-slate-200 pb-3 text-sm leading-relaxed text-slate-700"
                    >
                      <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#D6A419]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-[#173377]/10 bg-white p-6 shadow-sm">
              <p className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#173377]">
                <Landmark className="h-4 w-4 text-[#D6A419]" /> About the Foundation
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                The University of Port Harcourt Foundation (RC 61670) is the University&apos;s
                official advancement, endowment and alumni-relations arm — incorporated on
                5 June 2013 as an independent fiduciary trust, operating from the University
                Advancement Centre, Delta Park.
              </p>
              <Link
                href="/about#governance"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0C76B4] hover:text-[#173377]"
              >
                Meet all our leaders <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="rounded-2xl bg-[#173377] p-6 text-white">
              <p className="text-xs font-bold tracking-widest uppercase text-[#D6A419]">
                Work with the Directorate
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                Endowments, scholarships, CSR and alumni partnerships are coordinated by the
                Executive Directorate at the University Advancement Centre.
              </p>
              <Link
                href="/partnerships"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#D6A419] transition-colors hover:text-[#F0D488]"
              >
                Partner with UPHF <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        {/* ── Prev / next member ──────────────────────────────────────── */}
        <nav aria-label="More leadership profiles" className="mt-14 grid gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2">
          <Link
            href={`/about/leadership/${prev.slug}`}
            className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-[#D6A419]/60 hover:shadow-lg"
          >
            <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous profile
            </span>
            <span className="mt-2 block font-serif text-lg text-[#173377]">{prev.fullName}</span>
            <span className="mt-0.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              {prev.role}
            </span>
          </Link>
          <Link
            href={`/about/leadership/${next.slug}`}
            className="group rounded-2xl border border-slate-200 bg-white p-5 text-right transition hover:border-[#D6A419]/60 hover:shadow-lg"
          >
            <span className="flex items-center justify-end gap-1.5 text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Next profile <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
            <span className="mt-2 block font-serif text-lg text-[#173377]">{next.fullName}</span>
            <span className="mt-0.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
              {next.role}
            </span>
          </Link>
        </nav>
      </section>
    </div>
  );
}
