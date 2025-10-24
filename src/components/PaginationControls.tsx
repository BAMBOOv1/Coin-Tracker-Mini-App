"use client";

import React, { useEffect, useState } from "react";

type Props = Readonly<{
  page: number;
  setPage: (n: number) => void;
  lastPage: number;
}>;

export default function PaginationControls({ page, setPage, lastPage }: Props) {
  const [windowSize, setWindowSize] = useState<number>(5);

  useEffect(() => {
    const m = globalThis.matchMedia?.("(max-width: 425px)");
    const update = () => setWindowSize(m?.matches ? 3 : 5);
    update();
    if (m?.addEventListener) {
      m.addEventListener("change", update);
      return () => {
        m.removeEventListener("change", update);
      };
    }
    return () => {};
  }, []);

  return (
    <div className="mt-6 flex items-center justify-center space-x-2">
      <button
        onClick={() => setPage(1)}
        disabled={page === 1}
        className={`px-3 py-1 rounded-md border bg-white dark:bg-gray-800 text-sm ${
          page === 1
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-gray-100 dark:hover:bg-gray-700"
        }`}
      >
        First
      </button>

      {(() => {
        const size = Math.min(windowSize, lastPage);
        let start = page - Math.floor(size / 2);
        if (start < 1) start = 1;
        if (page === lastPage) start = Math.max(1, lastPage - size + 1);
        if (start + size - 1 > lastPage)
          start = Math.max(1, lastPage - size + 1);
        return Array.from({ length: size }, (_, i) => start + i).map((n) => (
          <button
            key={`page-btn-${n}`}
            onClick={() => setPage(n)}
            className={`px-3 py-1 rounded-md border text-sm ${
              n === page
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          >
            {n}
          </button>
        ));
      })()}

      <button
        onClick={() => setPage(lastPage)}
        disabled={page === lastPage}
        className={`px-3 py-1 rounded-md border bg-white dark:bg-gray-800 text-sm ${
          page === lastPage
            ? "opacity-50 cursor-not-allowed"
            : "hover:bg-gray-100 dark:hover:bg-gray-700"
        }`}
      >
        Last
      </button>
    </div>
  );
}
