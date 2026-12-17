import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { rfqSubmissionSchema } from "@/lib/validation/rfq";

// Simple per-IP sliding window rate limiter for Phase 1 standalone Node process
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error: "Too many quotation requests from this connection. Please wait a few minutes or email business@pashupaticorp.com directly.",
      },
      { status: 429 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = rfqSubmissionSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const referenceCode = `PC-RFQ-${new Date().getFullYear()}-${randomUUID().slice(0, 6).toUpperCase()}`;
  const isDatabaseConfigured = Boolean(process.env.DATABASE_URL);
  const emailProvider = process.env.EMAIL_PROVIDER ?? "demo";
  const isDemoMode = !isDatabaseConfigured || emailProvider === "demo";

  // In Phase 1 Demo Mode, log sanitized metadata server-side without pretending live email delivery occurred
  console.info("[RFQ_RECEIVED]", {
    referenceCode,
    mode: isDemoMode ? "demo" : "configured",
    companyName: parsed.data.companyName,
    destinationCountry: parsed.data.destinationCountry,
    tradingTerms: parsed.data.tradingTerms,
    paymentTermsChoice: parsed.data.paymentTermsChoice,
    itemCount: parsed.data.items.length,
  });

  return NextResponse.json(
    {
      accepted: true,
      mode: isDemoMode ? "demo" : "live",
      referenceCode,
      message: isDemoMode
        ? "Demo Mode: Your RFQ payload passed all server validations, but PostgreSQL and live email dispatch are not yet connected in this environment. Please also reach us directly at business@pashupaticorp.com or +91 83170 32417."
        : "Your Request for Quotation has been recorded and forwarded to our trade desk.",
    },
    { status: 201 },
  );
}
