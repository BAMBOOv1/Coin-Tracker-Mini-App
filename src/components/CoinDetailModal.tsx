"use client";

import { X, ExternalLink, TrendingUp, TrendingDown } from "lucide-react";
import { Coin } from "@/types/coin";
import { formatPrice, formatMarketCap, formatPercentage } from "@/lib/api";
import Image from "next/image";

interface CoinDetailModalProps {
  coin: Coin;
  onClose: () => void;
}

export default function CoinDetailModal({
  coin,
  onClose,
}: Readonly<CoinDetailModalProps>) {
  const isPositive = coin.price_change_percentage_24h >= 0;
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-4">
            <div className="relative w-12 h-12">
              <Image
                src={coin.image}
                alt={coin.name}
                fill
                className="rounded-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {coin.name}
              </h2>
              <p className="text-gray-500 dark:text-gray-400 uppercase">
                {coin.symbol} • Rank #{coin.market_cap_rank}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Current Price
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(coin.current_price)}
              </p>
              <div
                className={`flex items-center space-x-1 text-sm mt-1 ${
                  isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                <span>
                  {formatPercentage(coin.price_change_percentage_24h)}
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Market Cap
              </p>
              <p className="text-xl font-semibold text-gray-900 dark:text-white">
                {formatMarketCap(coin.market_cap)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                24h Volume
              </p>
              <p className="text-xl font-semibold text-gray-900 dark:text-white">
                {formatMarketCap(coin.total_volume)}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                Circulating Supply
              </p>
              <p className="text-xl font-semibold text-gray-900 dark:text-white">
                {coin.circulating_supply.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                24h High
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {formatPrice(coin.high_24h)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                24h Low
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {formatPrice(coin.low_24h)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                All Time High
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {formatPrice(coin.ath)}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                All Time Low
              </p>
              <p className="font-medium text-gray-900 dark:text-white">
                {formatPrice(coin.atl)}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last updated:{" "}
              {new Date(coin.last_updated).toLocaleString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "UTC",
              })}{" "}
              UTC
            </p>
            <a
              href={`${process.env.NEXT_PUBLIC_COINGECKO_WEBSITE}/en/coins/${coin.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm"
            >
              <span>View on CoinGecko</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
