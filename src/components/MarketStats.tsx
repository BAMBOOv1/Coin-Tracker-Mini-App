import React from "react";
import { TrendingUp, DollarSign, BarChart3 } from "lucide-react";

type Props = Readonly<{
  marketStats: {
    totalMarketCap: number;
    totalVolume: number;
    gainers: number;
    losers: number;
  };
  formatMarketCap: (v: number) => string;
}>;

export default function MarketStats({ marketStats, formatMarketCap }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Total Market Cap
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatMarketCap(marketStats.totalMarketCap)}
            </p>
          </div>
          <DollarSign className="w-8 h-8 text-blue-600" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              24h Volume
            </p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatMarketCap(marketStats.totalVolume)}
            </p>
          </div>
          <BarChart3 className="w-8 h-8 text-purple-600" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Gainers</p>
            <p className="text-2xl font-bold text-green-600">
              {marketStats.gainers}
            </p>
          </div>
          <TrendingUp className="w-8 h-8 text-green-600" />
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Losers</p>
            <p className="text-2xl font-bold text-red-600">
              {marketStats.losers}
            </p>
          </div>
          <TrendingUp className="w-8 h-8 text-red-600 rotate-180" />
        </div>
      </div>
    </div>
  );
}
