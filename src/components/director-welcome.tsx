"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, MailOpen, PenLine } from "lucide-react";
import type { LeadershipDTO } from "@/types/database";
import { DIRECTOR_WELCOME } from "@/lib/constants/leadership";
import { openLeadershipProfile } from "@/components/profile-modal";
import { LeadershipAvatar, leadershipInitials } from "@/components/leadership-avatar";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

/**
 * The Director's welcome, delivered as a letter.
 * ---------------------------------------------
 * The letter is OPEN by default: Prof. Friday Nwafor's welcome is simply
 * there for every visitor to read — no interaction required (it even renders
 * server-side). The envelope ritual survives as the gold wax seal on the
 * letter: tap it to seal the letter back into its addressed envelope
 * (portrait stamp and all), tap the envelope's seal to break it open again.
 * Actions inside the letter open the Director's full profile or route into
 * campaigns.
 * Rendered on the homepage (below the hero) and at the top of /about.
 */
export function DirectorWelcome({ member }: { member?: LeadershipDTO }) {
  const [open, setOpen] = useState(true);
  if (!member) return null;

  const letterId = "director-welcome-letter";

  return (
    <section id="director-welcome" aria-labelledby="director-welcome-heading" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-[#D6A419]">
            <PenLine className="h-4 w-4" /> From the Director&apos;s Desk
          </p>
          <h2 id="director-welcome-heading" className="mt-3 font-serif text-3xl md:text-4xl text-[#173377] leading-tight">
            A welcome, before anything else.
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Documentary filmmaker by craft, Director of this Foundation by calling — Prof. Friday
            Nwafor has left a note for every visitor. It sits open below — no seal to break, nothing to figure out. (Romantics may tap the gold seal to seal it back into its envelope, then break it open again, just for the pleasure of it.)
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          {!open ? (
            <>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={false}
                aria-controls={letterId}
                aria-label="Open the Director's welcome letter"
                className="group block w-full cursor-pointer rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A419] focus-visible:ring-offset-4"
              >
                <span className="relative block aspect-[16/11] overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl sm:aspect-[21/10] [perspective:900px]">
                  {/* Envelope folds */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-white via-white to-[#173377]/5"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#173377]/[0.06] [clip-path:polygon(0_100%,0_30%,50%_100%)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#173377]/[0.06] [clip-path:polygon(100%_100%,100%_30%,50%_100%)]"
                  />
                  {/* Flap — lifts slightly on hover, like fingers under the seal */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[58%] origin-top bg-gradient-to-b from-[#173377] to-[#0C76B4] transition-transform duration-500 [clip-path:polygon(0_0,100%_0,50%_100%)] group-hover:[transform:rotateX(16deg)]"
                  />
                  {/* Stamp with the Director's portrait */}
                  {member.imageUrl ? (
                    <span className="absolute right-4 top-4 block h-16 w-12 rotate-3 overflow-hidden rounded-[3px] bg-white p-1 shadow-md ring-1 ring-slate-200 sm:right-6 sm:top-5 sm:h-20 sm:w-16">
                      <Image
                        src={member.imageUrl}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover object-[50%_12%] p-1"
                      />
                    </span>
                  ) : null}
                  {/* Addressee */}
                  <span className="absolute bottom-5 left-6 max-w-[65%] text-left sm:bottom-7 sm:left-9">
                    <span className="block font-serif text-base italic leading-snug text-[#173377] sm:text-xl">
                      To every visitor of the University of Port Harcourt Foundation
                    </span>
                    <span className="mt-1 block text-[11px] font-bold uppercase tracking-widest text-slate-400">
                      University Advancement Centre · Delta Park
                    </span>
                  </span>
                  {/* Wax seal */}
                  <span className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2">
                    <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#D6A419]/40 [animation-duration:2.4s]" />
                    <span className="relative flex h-16 w-16 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#F0D488] via-[#D6A419] to-[#8A6300] shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <span className="font-serif text-lg font-black leading-none text-[#173377] sm:text-xl">
                        {leadershipInitials(member.fullName)}
                      </span>
                      <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.24em] text-[#173377]/70">
                        RC 61670
                      </span>
                    </span>
                  </span>
                </span>
              </button>
              <p className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#0C76B4]">
                <MailOpen className="h-4 w-4 text-[#D6A419]" />
                Tap the seal to open the Director&apos;s welcome
              </p>
            </>
          ) : (
            <article
              id={letterId}
              aria-label={`Welcome letter from ${member.fullName}`}
              className="animate-profile-in relative rounded-3xl bg-[#FFFEF8] p-7 shadow-2xl ring-1 ring-[#D6A419]/40 sm:p-10"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 rounded-t-3xl bg-gradient-to-r from-[#173377] via-[#0C76B4] to-[#D6A419]" />

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <LeadershipAvatar member={member} tone="directorate" className="h-16 w-16" monogramClassName="text-xl" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D6A419]">
                    The Director&apos;s Welcome
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl leading-tight text-[#173377]">{member.fullName}</h3>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Director, University of Port Harcourt Foundation
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-expanded={true}
                  aria-controls={letterId}
                  aria-label="Seal the letter back into its envelope"
                  title="Seal the letter back into its envelope"
                  className="group absolute -top-8 left-1/2 z-10 -translate-x-1/2 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A419] focus-visible:ring-offset-4 rounded-full"
                >
                  <span className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#F0D488] via-[#D6A419] to-[#8A6300] shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110 sm:h-[4.5rem] sm:w-[4.5rem]">
                    <span className="font-serif text-base font-black leading-none text-[#173377] sm:text-lg">
                      {leadershipInitials(member.fullName)}
                    </span>
                    <span className="mt-1 text-[7px] font-bold uppercase tracking-[0.24em] text-[#173377]/70">
                      RC 61670
                    </span>
                  </span>
                </button>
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
                  <BookOpen className="h-4 w-4" /> Meet the Director
                </Button>
                <Link
                  href="/campaigns"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#173377]/25 px-5 py-3 text-sm font-semibold text-[#173377] transition hover:border-[#D6A419] hover:text-[#0C76B4]"
                >
                  Explore ways to give <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
