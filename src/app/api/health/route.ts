import { NextResponse } from "next/server";

// Reports that the application is serving. It exposes nothing about the
// practice, client records or infrastructure, so it is safe to leave public.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json(
    { status: "ok", timestamp: new Date().toISOString() },
    { headers: { "Cache-Control": "no-store" } }
  );
}
