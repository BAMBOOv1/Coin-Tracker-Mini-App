"use client";

import React from "react";

type Props = Readonly<{
  title?: string;
  message?: string;
  onRetry?: () => void;
}>;

export default function FailedDataModal({
  title = "Failed to load data",
  message = "Please check your internet connection and try again.",
  onRetry,
}: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-40" />
      <div className="relative z-10 w-full max-w-lg mx-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
            {message}
          </p>
          <div className="flex gap-2 justify-end">
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
