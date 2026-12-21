import Image from "next/image";
import type { LeadershipDTO } from "@/types/database";
import { cn } from "@/lib/utils";

/** Serif monogram shown when a member has no published portrait yet. */
export function leadershipInitials(name: string): string {
  const clean = name
    .replace(/^Prof\.\s+/, "")
    .replace(/^Prof\.\s*\(Mrs\.\)\s+/, "")
    .replace(/^Professor\s+/, "")
    .replace(/^Senator\s+/, "")
    .replace(/^Rev\.\s+\(Dr\.\)\s+/, "")
    .replace(/^Mrs\.\s+/, "")
    .replace(/^Mr\.\s+/, "")
    .replace(/^HRH\.\s+/, "")
    .replace(/^Dr\.\s+/, "");
  const parts = clean.split(" ").filter(Boolean);
  return ((parts[0]?.charAt(0) ?? "") + (parts[1]?.charAt(0) ?? "")).toUpperCase();
}

const TONES = {
  patron:
    "bg-gradient-to-br from-[#173377] to-[#0C76B4] text-[#D6A419] ring-[#173377]/15",
  advisory:
    "bg-gradient-to-br from-[#0C76B4] to-[#173377] text-white ring-[#0C76B4]/30",
  directorate:
    "bg-gradient-to-br from-[#D6A419] to-[#8A6300] text-white ring-[#D6A419]/40",
  heritage: "border border-[#173377]/20 bg-white text-[#173377] ring-[#173377]/10",
} as const;

/**
 * Portrait-or-monogram avatar for a leadership member. Renders the published
 * photograph (next/image, top-weighted crop for convocation portraits) when
 * one exists, otherwise an elegant serif monogram in the group's tone.
 */
export function LeadershipAvatar({
  member,
  tone,
  className,
  monogramClassName,
}: {
  member: Pick<LeadershipDTO, "fullName" | "imageUrl">;
  tone: keyof typeof TONES;
  className?: string;
  monogramClassName?: string;
}) {
  if (member.imageUrl) {
    return (
      <span
        className={cn(
          "relative block shrink-0 overflow-hidden rounded-full ring-2",
          TONES[tone],
          className
        )}
      >
        <Image
          src={member.imageUrl}
          alt={`Portrait of ${member.fullName}`}
          fill
          sizes="160px"
          className="object-cover object-[50%_18%]"
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-serif font-bold ring-2",
        TONES[tone],
        className,
        monogramClassName
      )}
    >
      {leadershipInitials(member.fullName)}
    </span>
  );
}
