"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, PenLine } from "lucide-react";
import type { LeadershipDTO } from "@/types/database";
import { DIRECTOR_WELCOME } from "@/lib/constants/leadership";
import { openLeadershipProfile } from "@/components/profile-modal";
import { leadershipInitials } from "@/components/leadership-avatar";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

/**
 * The Director's welcome — Prof. Friday Nwafor's letter to every visitor,
 * shown openly (no envelope, no clicks required; it renders server-side).
 * Actions inside the letter open the Director's full profile or route into
 * campaigns. Rendered on the homepage (below the hero) and at the top of /about.
 */
export function DirectorWelcome({ member }: { member?: LeadershipDTO }) {
  if (!member) return null;

  const letterId = "director-welcome-letter";

  return (
    <section id="director-welcome" aria-labelledby="director-welcome-heading" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-[#D6A419]">
            <PenLine className="h-4 w-4" /> From the Executive Director&apos;s Desk
          </p>
          <h2 id="director-welcome-heading" className="mt-3 font-serif text-3xl md:text-4xl text-[#173377] leading-tight">
            A welcome, before anything else.
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <article
            id={letterId}
            aria-label={`Welcome letter from ${member.fullName}`}
            className="animate-profile-in relative rounded-3xl bg-[#FFFEF8] p-7 shadow-2xl ring-1 ring-[#D6A419]/40 sm:p-10"
          >
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 rounded-t-3xl bg-gradient-to-r from-[#173377] via-[#0C76B4] to-[#D6A419]" />

            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
              {/* Featured portrait — large enough to see him properly at normal zoom */}
              <span className="relative block h-64 w-52 shrink-0 overflow-hidden rounded-2xl shadow-lg ring-2 ring-[#D6A419]/60 sm:h-72 sm:w-56">
                {member.imageUrl ? (
                  <Image
                    src={member.imageUrl}
                    alt={`Portrait of ${member.fullName}, Executive Director of the University of Port Harcourt Foundation`}
                    fill
                    sizes="(max-width: 640px) 208px, 224px"
                    className="object-cover object-[50%_12%]"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center bg-[#173377] font-serif text-5xl font-black text-[#D6A419]">
                    {leadershipInitials(member.fullName)}
                  </span>
                )}
              </span>
              <div className="min-w-0 sm:pt-2">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6A419]">
                  The Executive Director&apos;s Welcome
                </p>
                <h3 className="mt-1 font-serif text-2xl leading-tight text-[#173377]">{member.fullName}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Executive Director, University of Port Harcourt Foundation
                </p>
                {member.credentials ? (
                  <p className="mt-2 text-[11px] font-semibold tracking-wide text-slate-400">{member.credentials}</p>
                ) : null}
                {member.tenure ? (
                  <p className="mt-2 text-xs italic text-slate-400">{member.tenure}</p>
                ) : null}
              </div>
            </div>

            <p className="mt-7 font-serif text-2xl leading-snug text-[#173377]">{DIRECTOR_WELCOME.greeting}</p>

            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-700">
              {DIRECTOR_WELCOME.paragraphs.map((para, i) => (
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

            <p className="mt-6 text-[15px] italic text-slate-600">{DIRECTOR_WELCOME.closing}</p>

            <div className="mt-2">
              <p className="origin-left rotate-[-2deg] font-serif text-4xl italic text-[#173377]">
                {DIRECTOR_WELCOME.signature}
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                {member.fullName}
                {member.credentials ? ` · ${member.credentials}` : ""}
              </p>
            </div>

            <div className="mt-7 rounded-2xl border border-dashed border-[#D6A419]/60 bg-[#FFFBEB]/70 p-4 text-sm leading-relaxed text-slate-700">
              <strong className="font-serif text-[#173377]">P.S.</strong> {DIRECTOR_WELCOME.ps}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
              <Button variant="navy" onClick={() => openLeadershipProfile(member.slug)}>
                <BookOpen className="h-4 w-4" /> Meet the Executive Director
              </Button>
              <Link
                href="/campaigns"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#173377]/25 px-5 py-3 text-sm font-semibold text-[#173377] transition hover:border-[#D6A419] hover:text-[#0C76B4]"
              >
                Explore ways to give <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
