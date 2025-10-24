import React from "react";

type Props = Readonly<{ query: string; onClear: () => void }>;

export default function NoResults({ query, onClear }: Props) {
  return (
    <div className="text-center py-12">
      <p className="text-gray-500 dark:text-gray-400 text-lg">
        No coins found matching "{query}"
      </p>
      <button
        onClick={onClear}
        className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
      >
        Clear search
      </button>
    </div>
  );
}
