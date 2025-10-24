import { NextRequest, NextResponse } from "next/server";
import { coinGeckoApi } from "@/lib/api";
import { apiCache, CACHE_DURATION } from "@/lib/cache";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ coinId: string }> }
) {
  const { searchParams } = new URL(request.url);
  const exchangeIds = searchParams.get("exchange_ids")?.split(",");
  const includeExchange24hVol =
    searchParams.get("include_exchange_logo") === "true";
  const page = Number.parseInt(searchParams.get("page") || "1");
  const order = searchParams.get("order") || "trust_score_desc";
  const depth = searchParams.get("depth") === "true";

  const resolvedParams = await params;

  const cacheKey = `tickers_${resolvedParams.coinId}_${page}_${order}_${
    exchangeIds?.join(",") || "all"
  }_${depth}`;

  const cachedData = apiCache.get(cacheKey);
  if (cachedData) {
    return NextResponse.json(cachedData, {
      headers: {
        "X-Cache": "HIT",
        "Cache-Control": "public, max-age=60",
      },
    });
  }

  const data = await coinGeckoApi.getCoinTickers(
    resolvedParams.coinId,
    exchangeIds,
    includeExchange24hVol,
    page,
    order,
    depth
  );

  apiCache.set(cacheKey, data, CACHE_DURATION.TICKERS);

  return NextResponse.json(data, {
    headers: {
      "X-Cache": "MISS",
      "Cache-Control": "public, max-age=60",
    },
  });
}
