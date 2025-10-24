"use client";

import React, { useState } from "react";
import { Coin } from "@/types/coin";
import Header from "@/components/Header";
import SearchAndFilter from "@/components/SearchAndFilter";
import MarketStats from "@/components/MarketStats";
import CoinsGrid from "@/components/CoinsGrid";
import PaginationControls from "@/components/PaginationControls";
import LoadingGrid from "@/components/LoadingGrid";
import NoResults from "@/components/NoResults";
import CoinDetailModal from "@/components/CoinDetailModal";
import FailedDataModal from "@/components/FailedDataModal";
import useMarketList from "@/hooks/useMarketList";

export default function Home() {
  const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);

  const {
    page,
    setPage,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    paginatedCoins,
    filteredAndSortedCoins,
    marketStats,
    lastPage,
    isLoading,
    error,
  } = useMarketList(10);

  const formatMarketCap = (value: number) => {
    if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
    if (value >= 1e9) return `$${(value / 1e9).toFixed(2)}B`;
    if (value >= 1e6) return `$${(value / 1e6).toFixed(2)}M`;
    return `$${value.toLocaleString()}`;
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <FailedDataModal onRetry={() => globalThis.location?.reload()} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MarketStats
          marketStats={marketStats}
          formatMarketCap={formatMarketCap}
        />

        <SearchAndFilter
          onSearch={setSearchQuery}
          onSort={setSortBy}
          searchQuery={searchQuery}
          sortBy={sortBy}
        />

        {isLoading ? (
          <LoadingGrid />
        ) : (
          <>
            <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
              Showing {paginatedCoins.length} of {filteredAndSortedCoins.length}{" "}
              coins (Page {page})
            </div>

            <CoinsGrid
              coins={paginatedCoins}
              onSelect={(c) => setSelectedCoin(c)}
            />

            <PaginationControls
              page={page}
              setPage={setPage}
              lastPage={lastPage}
            />
          </>
        )}

        {!isLoading && filteredAndSortedCoins.length === 0 && searchQuery && (
          <NoResults query={searchQuery} onClear={() => setSearchQuery("")} />
        )}
      </main>

      {selectedCoin && (
        <CoinDetailModal
          coin={selectedCoin}
          onClose={() => setSelectedCoin(null)}
        />
      )}
    </div>
  );
}
