import React from "react";
import { CoinCardSkeleton } from "@/components/LoadingSpinner";

export default function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 12 }, (_, i) => (
        <CoinCardSkeleton key={`loading-skeleton-item-${i}`} />
      ))}
    </div>
  );
}
