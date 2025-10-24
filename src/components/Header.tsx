import React, { useEffect, useState } from "react";

export default function Header() {
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => setCurrentTime(new Date().toLocaleTimeString());
    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Crypto Tracker
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Real-time cryptocurrency prices and market data
            </p>
          </div>

          <div className="hidden sm:flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Last updated
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {currentTime || "--:--:--"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
