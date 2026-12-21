"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import type { LeadershipDTO } from "@/types/database";
import { openLeadershipProfile } from "@/components/profile-modal";
import { Button } from "@/components/ui";

/**
 * "Meet the Director" spotlight — the feature presentation of the sitting
 * Director of the Foundation (currently Prof. Friday Nwafor, DGN, FTA).
 * "Read full profile" opens the same immersive profile viewer used by every
 * governance card; "profile page" links to the standalone, shareable page.
 * Renders nothing if no directorate member is supplied.
 */
export function DirectorSpotlight({ member }: { member?: LeadershipDTO }) {
  if (!member) return null;

  return (
    <section aria-labelledby="director-spotlight-heading" className="mx-auto max-w-7xl px-4 pb-4 pt-2">
      <div className="overflow-hidden rounded-3xl shadow-xl ring-1 ring-slate-200 lg:grid lg:grid-cols-[0.85fr_1.15fr]">
        {/* Portrait */}
        <div className="relative h-80 bg-[#173377] sm:h-96 lg:h-auto lg:min-h-[520px]">
          {member.imageUrl ? (
            <Image
              src={member.imageUrl}
              alt={`Portrait of ${member.fullName}, Executive Director of the University of Port Harcourt Foundation, in academic regalia`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[50%_12%]"
            />
          ) : null}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1E4B]/85 via-[#0B1E4B]/25 to-transparent p-5 pt-14 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6A419]">
              Executive Director, University of Port Harcourt Foundation (RC 61670)
            </p>
            <p className="mt-1 font-serif text-xl">{member.fullName}</p>
          </div>
          <span className="absolute left-0 top-0 h-full w-1.5 bg-[#D6A419]" aria-hidden="true" />
        </div>

        {/* Profile summary */}
        <div className="bg-white p-7 md:p-10">
          <p className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-[#D6A419]">
            <GraduationCap className="h-4 w-4" /> Meet the Executive Director
          </p>
          <h2
            id="director-spotlight-heading"
            className="mt-3 font-serif text-3xl leading-tight text-[#173377] md:text-4xl"
          >
            {member.fullName}
          </h2>
          {member.tagline ? (
            <p className="mt-2 font-serif text-base italic leading-relaxed text-slate-500">
              {member.tagline}
            </p>
          ) : null}
          {member.credentials ? (
            <p className="mt-3 text-xs font-semibold tracking-wide text-slate-500">
              {member.credentials}
            </p>
          ) : null}

          <p className="mt-4 text-[15px] leading-relaxed text-slate-700">{member.bio}</p>

          {member.stats?.length ? (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {member.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-[#173377]/10 bg-[#F8FAFC] px-3 py-3.5 text-center"
                >
                  <p className="font-serif text-xl font-black text-[#173377]">{s.value}</p>
                  <p className="mt-1 text-[10.5px] font-semibold leading-snug text-slate-500">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-7 flex flex-wrap gap-3">
            <Button variant="navy" onClick={() => openLeadershipProfile(member.slug)}>
              <BookOpen className="h-4 w-4" /> Read full profile
            </Button>
            <Link
              href={`/about/leadership/${member.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#173377]/25 px-5 py-3 text-sm font-semibold text-[#173377] transition hover:border-[#D6A419] hover:text-[#0C76B4]"
            >
              Executive Director profile page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-4 text-xs italic text-slate-400">
            Every member of the Foundation&apos;s governance can be opened the same
            way — select any card below to read their full profile.
          </p>
        </div>
      </div>
    </section>
  );
}
