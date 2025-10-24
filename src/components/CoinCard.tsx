"use client";

import { Coin } from "@/types/coin";
import { formatPrice, formatMarketCap, formatPercentage } from "@/lib/api";
import { TrendingUp, TrendingDown } from "lucide-react";
import Image from "next/image";

interface CoinCardProps {
  coin: Coin;
  onClick?: () => void;
}

export default function CoinCard({ coin, onClick }: Readonly<CoinCardProps>) {
  if (!coin) {
    return null;
  }

  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <button
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 p-6 cursor-pointer border border-gray-200 dark:border-gray-700"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative w-10 h-10">
            {coin.image && (
              <Image
                src={coin.image}
                alt={coin.name}
                fill
                className="rounded-full object-cover"
              />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {coin.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase">
              {coin.symbol}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900 dark:text-white">
            {formatPrice(coin.current_price)}
          </p>
          <div
            className={`flex items-center space-x-1 text-sm ${
              isPositive ? "text-green-600" : "text-red-600"
            }`}
          >
            {isPositive ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{formatPercentage(coin.price_change_percentage_24h)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-500 dark:text-gray-400">Market Cap</p>
          <p className="font-medium text-gray-900 dark:text-white">
            {formatMarketCap(coin.market_cap)}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Volume 24h</p>
          <p className="font-medium text-gray-900 dark:text-white">
            {formatMarketCap(coin.total_volume)}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">Rank</p>
          <p className="font-medium text-gray-900 dark:text-white">
            #{coin.market_cap_rank}
          </p>
        </div>
        <div>
          <p className="text-gray-500 dark:text-gray-400">24h High</p>
          <p className="font-medium text-gray-900 dark:text-white">
            {formatPrice(coin.high_24h)}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>24h Low: {formatPrice(coin.low_24h)}</span>
          <span>ATH: {formatPrice(coin.ath)}</span>
        </div>
      </div>
    </button>
  );
}
