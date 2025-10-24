import { NextResponse } from "next/server";
import { apiCache } from "@/lib/cache";

export async function GET() {
  const metrics = apiCache.getMetrics();
  return NextResponse.json(metrics, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
