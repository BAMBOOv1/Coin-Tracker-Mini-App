export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
}

export function CoinCardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          <div>
            <div className="h-4 w-20 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
            <div className="h-3 w-12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        </div>
        <div className="text-right">
          <div className="h-6 w-16 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
          <div className="h-4 w-12 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i}>
            <div className="h-3 w-16 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
            <div className="h-4 w-20 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between">
          <div className="h-3 w-24 bg-gray-300 dark:bg-gray-600 rounded"></div>
          <div className="h-3 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
        </div>
      </div>
    </div>
  );
}
