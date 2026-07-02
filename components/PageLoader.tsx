'use client';

import { useEffect, useState } from 'react';

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 bg-space z-50 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 cinematic-halo loader-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 cinematic-halo loader-pulse"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      {/* Loader content */}
      <div className="relative z-10 text-center">
        <div className="flex justify-center items-center mb-8">
          <div className="relative w-20 h-20">
            {/* Outer rotating ring */}
            <div className="absolute inset-0 rounded-full border-4 border-transparent theme-ring loader-spinner" />
            
            {/* Inner rotating ring */}
            <div
              className="absolute inset-4 rounded-full border-3 border-transparent theme-ring-alt loader-spinner"
              style={{ animationDirection: "reverse", animationDuration: "2s" }}
            />

            {/* Center dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full loader-pulse bg-white/80" />
            </div>
          </div>
        </div>

        <p className="text-xl font-semibold text-white mb-2">Loading Portfolio</p>
        <p className="text-white/60 text-sm">Preparing something amazing...</p>

        {/* Loading bar */}
        <div className="mt-8 w-48 h-1 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full theme-underline rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
