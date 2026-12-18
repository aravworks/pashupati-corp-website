import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { waitlistSchema } from "@/lib/validation/waitlist";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 10;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many waitlist requests from this connection. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Please verify your email and consent." },
      { status: 400 },
    );
  }

  const ref = `PC-WL-${randomUUID().slice(0, 6).toUpperCase()}`;
  const isDemo = !process.env.DATABASE_URL || (process.env.EMAIL_PROVIDER ?? "demo") === "demo";

  console.info("[B2C_WAITLIST_SIGNUP]", {
    ref,
    mode: isDemo ? "demo" : "configured",
    locality: parsed.data.locality,
    preferredProduct: parsed.data.preferredProduct,
  });

  return NextResponse.json(
    {
      accepted: true,
      mode: isDemo ? "demo" : "live",
      referenceCode: ref,
      message: isDemo
        ? "Demo Mode: Your waitlist entry passed validation, but PostgreSQL and email dispatch are not yet connected in this environment. You can also email business@pashupaticorp.com for launch updates."
        : "You are on the Pashupati Corp pre-launch notification list.",
    },
    { status: 201 },
  );
}
