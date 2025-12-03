export default function Loading() {
  return (
    <div className="space-y-3 p-4 animate-pulse">
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          className="p-4 rounded-xl shadow flex justify-between items-center bg-white"
        >
          <div className="flex items-center space-x-4">
            {/* Photo Skeleton */}
            <div className="w-16 h-16 rounded-full bg-gray-300"></div>

            <div className="space-y-2">
              {/* Name Skeleton */}
              <div className="w-32 h-4 bg-gray-300 rounded"></div>

              {/* Roll Skeleton */}
              <div className="w-20 h-4 bg-gray-200 rounded"></div>
            </div>
          </div>

          {/* Calendar icon Skeleton */}
          <div className="w-10 h-10 bg-gray-300 rounded-full"></div>

          {/* Phone icon Skeleton */}
          <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
        </div>
      ))}
    </div>
  );
}
