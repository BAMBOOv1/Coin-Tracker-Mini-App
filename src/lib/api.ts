import { Coin, CoinHistoryData, TickerResponse } from "@/types/coin";

const COINGECKO_API_BASE =
  process.env.COINGECKO_API_BASE ||
  process.env.NEXT_PUBLIC_COINGECKO_API_BASE ||
  "";
const API_KEY = process.env.COINGECKO_API_KEY;

const buildUrl = (endpoint: string, params?: URLSearchParams): string => {
  const baseUrl = COINGECKO_API_BASE.endsWith("/")
    ? COINGECKO_API_BASE.slice(0, -1)
    : COINGECKO_API_BASE;
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  let url = `${baseUrl}${cleanEndpoint}`;

  if (params && params.size > 0) {
    url += `?${params.toString()}`;
  }

  if (API_KEY) {
    const separator = params && params.size > 0 ? "&" : "?";
    url += `${separator}x_cg_demo_api_key=${API_KEY}`;
  }

  return url;
};

export const coinGeckoApi = {
  getMarkets: async (page = 1, perPage = 100): Promise<Coin[]> => {
    const params = new URLSearchParams({
      vs_currency: "usd",
      order: "market_cap_desc",
      per_page: perPage.toString(),
      page: page.toString(),
      sparkline: "false",
      price_change_percentage: "24h",
    });

    const url = buildUrl("/coins/markets", params);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch market data: ${response.status}`);
    }

    return response.json();
  },

  getCoin: async (coinId: string): Promise<any> => {
    const params = new URLSearchParams({
      localization: "false",
      tickers: "false",
      market_data: "true",
      community_data: "false",
      developer_data: "false",
    });

    const url = buildUrl(`/coins/${coinId}`, params);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch data for ${coinId}`);
    }

    return response.json();
  },

  getCoinHistory: async (
    coinId: string,
    days = 7
  ): Promise<CoinHistoryData> => {
    const params = new URLSearchParams({
      vs_currency: "usd",
      days: days.toString(),
      interval: "hourly",
    });

    const url = buildUrl(`/coins/${coinId}/market_chart`, params);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch history for ${coinId}`);
    }

    return response.json();
  },

  getTrending: async (): Promise<any> => {
    const url = buildUrl("/search/trending");
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch trending data");
    }

    return response.json();
  },

  getCoinTickers: async (
    coinId: string,
    exchangeIds?: string[],
    includeExchange24hVol = false,
    page = 1,
    order = "trust_score_desc",
    depth = false
  ): Promise<TickerResponse> => {
    const params = new URLSearchParams({
      include_exchange_logo: "false",
      page: page.toString(),
      order: order,
      depth: depth.toString(),
    });

    if (exchangeIds && exchangeIds.length > 0) {
      params.append("exchange_ids", exchangeIds.join(","));
    }

    if (includeExchange24hVol) {
      params.append("include_exchange_logo", "true");
    }

    const url = buildUrl(`/coins/${coinId}/tickers`, params);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch tickers for ${coinId}`);
    }

    return response.json();
  },
};

export const formatPrice = (price: number): string => {
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(2)}M`;
  } else if (price >= 1000) {
    return `$${(price / 1000).toFixed(2)}K`;
  } else if (price >= 1) {
    return `$${price.toFixed(2)}`;
  } else {
    return `$${price.toFixed(6)}`;
  }
};

export const formatMarketCap = (marketCap: number): string => {
  if (marketCap >= 1000000000000) {
    return `$${(marketCap / 1000000000000).toFixed(2)}T`;
  } else if (marketCap >= 1000000000) {
    return `$${(marketCap / 1000000000).toFixed(2)}B`;
  } else if (marketCap >= 1000000) {
    return `$${(marketCap / 1000000).toFixed(2)}M`;
  } else {
    return `$${marketCap.toLocaleString()}`;
  }
};

export const formatPercentage = (percentage: number): string => {
  const formatted = percentage.toFixed(2);
  return percentage >= 0 ? `+${formatted}%` : `${formatted}%`;
};

export type SWRResponsePayload = {
  data: Coin[];
  cacheStatus: string | null;
  fetchTime: number;
};

export const swrFetcher = async (url: string): Promise<SWRResponsePayload> => {
  const start = performance.now();
  const res = await fetch(url);
  const duration = Math.round(performance.now() - start);

  const cacheHeader = res.headers.get("X-Cache");

  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }

  const data = await res.json();
  if (data?.error) {
    throw new Error(data.error);
  }

  return {
    data: Array.isArray(data) ? data : [],
    cacheStatus: cacheHeader,
    fetchTime: duration,
  };
};
