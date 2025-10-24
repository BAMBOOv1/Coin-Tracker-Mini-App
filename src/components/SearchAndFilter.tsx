"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";

interface SearchAndFilterProps {
  onSearch: (query: string) => void;
  onSort: (sortBy: string) => void;
  searchQuery: string;
  sortBy: string;
}

export default function SearchAndFilter({
  onSearch,
  onSort,
  searchQuery,
  sortBy,
}: Readonly<SearchAndFilterProps>) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const sortOptions = [
    { value: "market_cap_desc", label: "Market Cap (High to Low)" },
    { value: "market_cap_asc", label: "Market Cap (Low to High)" },
    { value: "price_desc", label: "Price (High to Low)" },
    { value: "price_asc", label: "Price (Low to High)" },
    { value: "change_desc", label: "24h Change (High to Low)" },
    { value: "change_asc", label: "24h Change (Low to High)" },
  ];

  return (
    <div className="mb-6 space-y-4 lg:space-y-0 lg:flex lg:items-center lg:justify-between">
      <div className="relative flex-1 max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search coins..."
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <Filter className="h-4 w-4 mr-2" />
            Sort
          </button>

          {isFilterOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-gray-700 ring-1 ring-black ring-opacity-5 z-10">
              <div className="py-1">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      onSort(option.value);
                      setIsFilterOpen(false);
                    }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 ${
                      sortBy === option.value
                        ? "bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                        : "text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-sm text-gray-500 dark:text-gray-400">
          Refreshes every 30s
        </div>
      </div>
    </div>
  );
}
