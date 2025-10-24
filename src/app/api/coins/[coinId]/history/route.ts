import { NextRequest, NextResponse } from "next/server";
import { coinGeckoApi } from "@/lib/api";
import { apiCache, CACHE_DURATION } from "@/lib/cache";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ coinId: string }> }
) {
  const { searchParams } = new URL(request.url);
  const days = searchParams.get("days") || "7";
  const resolvedParams = await params;

  const cacheKey = `history_${resolvedParams.coinId}_${days}`;
  const cachedData = apiCache.get(cacheKey);
  if (cachedData) {
    return NextResponse.json(cachedData, {
      headers: {
        "X-Cache": "HIT",
        "Cache-Control": "public, max-age=300",
      },
    });
  }

  const data = await coinGeckoApi.getCoinHistory(
    resolvedParams.coinId,
    Number.parseInt(days)
  );

  apiCache.set(cacheKey, data, CACHE_DURATION.HISTORY);

  return NextResponse.json(data, {
    headers: {
      "X-Cache": "MISS",
      "Cache-Control": "public, max-age=300",
    },
  });
}
