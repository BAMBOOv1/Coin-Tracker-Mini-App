import { useEffect, useMemo, useRef, useState } from "react";
import useSWR from "swr";
import { swrFetcher } from "@/lib/api";

const jsonFetcher = (url: string) => fetch(url).then((r) => r.json());

export function useMarketList(initialPerPage = 10) {
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("market_cap_desc");
  const PER_PAGE = initialPerPage;

  const { data: cacheMetrics } = useSWR<any>(
    "/api/coins/cache-metrics",
    jsonFetcher,
    { refreshInterval: 30000 }
  );

  const {
    data: swrData,
    error,
    isLoading,
  } = useSWR(`/api/coins/markets?per_page=100`, swrFetcher, {
    refreshInterval: 60000,
    revalidateOnFocus: false,
    dedupingInterval: 60000,
    revalidateIfStale: false,
    revalidateOnMount: true,
  });

  const prevAllCoinsRef = useRef<any[]>([]);

  const allCoinsFromResponse = Array.isArray(swrData)
    ? swrData
    : swrData?.data ?? undefined;

  const allCoins = allCoinsFromResponse ?? prevAllCoinsRef.current;

  if (allCoinsFromResponse && Array.isArray(allCoinsFromResponse)) {
    prevAllCoinsRef.current = allCoinsFromResponse;
  }

  const cachedPagesData: Array<{
    page: number;
    perPage: number | null;
    itemCount: number | null;
  }> =
    (cacheMetrics?.pages
      ?.filter((p: any) => typeof p.page === "number")
      .map((p: any) => ({
        page: typeof p.page === "number" ? (p.page as number) : NaN,
        perPage: typeof p.perPage === "number" ? (p.perPage as number) : null,
        itemCount: typeof p.itemCount === "number" ? p.itemCount : null,
      })) as Array<{
      page: number;
      perPage: number | null;
      itemCount: number | null;
    }>) || [];

  let lastPageFromCache: number | undefined = undefined;
  if (cachedPagesData.length) {
    let exactTotals: number[] = [];
    let lowerBounds: number[] = [];
    for (const p of cachedPagesData) {
      if (p.perPage && p.perPage > 0) {
        if (typeof p.itemCount === "number" && p.itemCount < p.perPage) {
          exactTotals.push((p.page - 1) * p.perPage + p.itemCount);
        } else {
          lowerBounds.push(p.page * p.perPage);
        }
      }
    }

    let totalFromCache: number | undefined = undefined;
    if (exactTotals.length) {
      totalFromCache = Math.max(...exactTotals);
    } else if (lowerBounds.length) {
      totalFromCache = Math.max(...lowerBounds);
    }

    if (typeof totalFromCache === "number") {
      lastPageFromCache = Math.max(1, Math.ceil(totalFromCache / PER_PAGE));
    }
  }

  let TOTAL_COINS: number | undefined = undefined;
  if (cachedPagesData.length) {
    const pagesMap = new Map<number, number | null>();
    for (const p of cachedPagesData) pagesMap.set(p.page, p.itemCount ?? null);
    const pagesNums = Array.from(pagesMap.keys()).sort((a, b) => a - b);
    const partial = pagesNums.find((n) => {
      const c = pagesMap.get(n);
      return typeof c === "number" && c < PER_PAGE;
    });
    if (partial) {
      const partialCount = pagesMap.get(partial) ?? 0;
      TOTAL_COINS = (partial - 1) * PER_PAGE + partialCount;
    } else {
      const maxPage = Math.max(...pagesNums);
      TOTAL_COINS = maxPage * PER_PAGE;
    }
  }

  if (TOTAL_COINS === undefined) {
    if (Array.isArray(allCoins) && allCoins.length > 0) {
      TOTAL_COINS = allCoins.length;
    } else {
      TOTAL_COINS = PER_PAGE;
    }
  }

  const filteredAndSortedCoins = useMemo(() => {
    if (!Array.isArray(allCoins)) return [];

    let filtered = allCoins.filter(
      (coin: any) =>
        coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a: any, b: any) => {
      switch (sortBy) {
        case "market_cap_desc":
          return b.market_cap - a.market_cap;
        case "market_cap_asc":
          return a.market_cap - b.market_cap;
        case "price_desc":
          return b.current_price - a.current_price;
        case "price_asc":
          return a.current_price - b.current_price;
        case "change_desc":
          return b.price_change_percentage_24h - a.price_change_percentage_24h;
        case "change_asc":
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
        default:
          return 0;
      }
    });

    return filtered;
  }, [allCoins, searchQuery, sortBy]);

  const paginatedCoins = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filteredAndSortedCoins.slice(start, start + PER_PAGE);
  }, [filteredAndSortedCoins, page, PER_PAGE]);

  const marketStats = useMemo(() => {
    if (!Array.isArray(filteredAndSortedCoins))
      return { totalMarketCap: 0, totalVolume: 0, gainers: 0, losers: 0 };

    return {
      totalMarketCap: filteredAndSortedCoins.reduce(
        (sum: number, coin: any) => sum + coin.market_cap,
        0
      ),
      totalVolume: filteredAndSortedCoins.reduce(
        (sum: number, coin: any) => sum + coin.total_volume,
        0
      ),
      gainers: filteredAndSortedCoins.filter(
        (coin: any) => coin.price_change_percentage_24h > 0
      ).length,
      losers: filteredAndSortedCoins.filter(
        (coin: any) => coin.price_change_percentage_24h < 0
      ).length,
    };
  }, [filteredAndSortedCoins]);

  const lastPageFromFetch = Math.max(
    1,
    Math.ceil(
      (searchQuery ? filteredAndSortedCoins.length : allCoins.length) / PER_PAGE
    )
  );

  const lastPage =
    lastPageFromCache ??
    lastPageFromFetch ??
    Math.max(1, Math.ceil(TOTAL_COINS / PER_PAGE));

  useEffect(() => {
    setPage(1);
  }, [searchQuery]);

  useEffect(() => {
    if (page > lastPage) setPage(lastPage);
  }, [lastPage, page]);

  return {
    page,
    setPage,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    PER_PAGE,
    allCoins,
    filteredAndSortedCoins,
    paginatedCoins,
    marketStats,
    lastPage,
    isLoading,
    error,
  };
}

export default useMarketList;
