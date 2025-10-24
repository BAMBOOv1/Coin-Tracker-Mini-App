import { NextRequest, NextResponse } from "next/server";
import { coinGeckoApi } from "@/lib/api";
import { apiCache, CACHE_DURATION } from "@/lib/cache";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Number.parseInt(searchParams.get("page") || "1");
    const perPage = Number.parseInt(searchParams.get("per_page") || "50");

    const cacheKey = `markets_${page}_${perPage}`;
    const data = await apiCache.fetchWithCoalescing(
      cacheKey,
      async () => {
        const d = await coinGeckoApi.getMarkets(page, perPage);
        if (!Array.isArray(d)) {
          throw new TypeError("Invalid response format from CoinGecko API");
        }

        const trimmed = d.map((c) => ({
          id: c.id,
          symbol: c.symbol,
          name: c.name,
          image: c.image,
          current_price: c.current_price,
          price_change_percentage_24h: c.price_change_percentage_24h,
          market_cap: c.market_cap,
          total_volume: c.total_volume,
          market_cap_rank: c.market_cap_rank,
          high_24h: c.high_24h,
          low_24h: c.low_24h,
          ath: c.ath,
          atl: c.atl,
          last_updated: c.last_updated,
          circulating_supply: c.circulating_supply,
        }));

        return trimmed;
      },
      CACHE_DURATION.MARKETS
    );

    const fromCache = apiCache.has(cacheKey);

    return NextResponse.json(data, {
      headers: {
        "X-Cache": fromCache ? "HIT" : "MISS",
        "Cache-Control": "public, max-age=60",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch market data" },
      { status: 500 }
    );
  }
}
