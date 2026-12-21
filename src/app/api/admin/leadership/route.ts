import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { asc } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { leadershipMembers } from "@/db/schema";

const schema = z.object({
  fullName: z.string().min(2).max(140),
  credentials: z.string().max(180).optional().default(""),
  role: z.string().min(2).max(140),
  category: z.enum(["TRUSTEE", "ADVISORY", "DIRECTORATE", "HERITAGE"]),
  group: z.enum(["BOARD_OF_TRUSTEES", "ADVISORY_BOARD", "DIRECTORATE", "PAST_DIRECTORS"]).optional(),
  bio: z.string().max(2000).default(""),
  tenure: z.string().max(120).optional().default(""),
  displayOrder: z.number().int().min(0).max(1000).default(0),
});

export async function GET() {
  const jar = await cookies();
  if (jar.get("uphf_admin")?.value !== "authenticated")
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const rows = await db.select().from(leadershipMembers).orderBy(asc(leadershipMembers.displayOrder));
    return NextResponse.json({ members: rows });
  } catch {
    return NextResponse.json({ members: [] });
  }
}

export async function POST(req: Request) {
  const jar = await cookies();
  if (jar.get("uphf_admin")?.value !== "authenticated")
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  try {
    await db.insert(leadershipMembers).values({
      fullName: parsed.data.fullName,
      credentials: parsed.data.credentials || null,
      role: parsed.data.role,
      category: parsed.data.category,
      group:
        parsed.data.group ??
        (parsed.data.category === "DIRECTORATE"
          ? "DIRECTORATE"
          : parsed.data.category === "HERITAGE"
            ? "PAST_DIRECTORS"
            : parsed.data.category === "ADVISORY"
              ? "ADVISORY_BOARD"
              : "BOARD_OF_TRUSTEES"),
      bio: parsed.data.bio,
      tenure: parsed.data.tenure || null,
      displayOrder: parsed.data.displayOrder,
      isActive: true,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[admin leadership]", e);
    return NextResponse.json({ error: "DB write failed" }, { status: 500 });
  }
}
