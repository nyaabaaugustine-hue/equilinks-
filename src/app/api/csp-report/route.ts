import { NextResponse } from "next/server";
import { clientKey, rateLimit } from "@/lib/validation";

/**
 * Collects content-security-policy violations in the server log.
 *
 * The policy is strict enough that a blocked asset fails silently in the
 * browser — exactly how the Cloudinary player went unnoticed. Reports are
 * trimmed to the directive, the blocked origin/path and the page, so no query
 * strings or tokens are written to the log.
 */

const MAX_BODY_BYTES = 16_384;

type Summary = { directive: string; blocked: string; document: string };

function firstString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function safeUrl(value: string): string {
  if (!value) return "";
  try {
    const url = new URL(value);
    return `${url.origin}${url.pathname}`.slice(0, 200);
  } catch {
    // Values such as "inline" or "eval" are not URLs.
    return value.split("?")[0].slice(0, 120);
  }
}

function readReport(body: unknown): Summary | null {
  const record = body && typeof body === "object" ? (body as Record<string, unknown>) : null;

  // Legacy `report-uri` shape: { "csp-report": { ... } }
  const legacy = record?.["csp-report"];
  if (legacy && typeof legacy === "object") {
    const report = legacy as Record<string, unknown>;
    return {
      directive: firstString(report["violated-directive"]) || firstString(report["effective-directive"]),
      blocked: safeUrl(firstString(report["blocked-uri"])),
      document: safeUrl(firstString(report["document-uri"]))
    };
  }

  // Reporting API shape: [{ type: "csp-violation", body: { ... } }]
  const entry = Array.isArray(body) ? body[0] : null;
  if (entry && typeof entry === "object") {
    const payload = (entry as Record<string, unknown>).body;
    if (payload && typeof payload === "object") {
      const report = payload as Record<string, unknown>;
      return {
        directive: firstString(report.effectiveDirective) || firstString(report.violatedDirective),
        blocked: safeUrl(firstString(report.blockedURL)),
        document: safeUrl(firstString(report.documentURL))
      };
    }
  }

  return null;
}

export async function POST(request: Request) {
  // A report flood must not turn into a log flood.
  if (!rateLimit(`csp:${clientKey(request)}`, 30)) {
    return new NextResponse(null, { status: 204 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return new NextResponse(null, { status: 204 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return new NextResponse(null, { status: 204 });
  }

  const summary = readReport(body);
  if (summary?.directive) {
    console.warn(
      `[csp] ${summary.directive} blocked ${summary.blocked || "(inline)"} on ${summary.document || "(unknown page)"}`
    );
  }

  return new NextResponse(null, { status: 204, headers: { "Cache-Control": "no-store" } });
}
