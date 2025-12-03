export default function Loadingcal() {
  return (
    <div className="max-w-4xl mx-auto p-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="h-6 w-48 bg-gray-300 rounded mb-6"></div>

      {/* Month Navigation Skeleton */}
      <div className="flex items-center justify-between mb-6">
        <div className="h-8 w-20 bg-gray-300 rounded"></div>
        <div className="h-6 w-32 bg-gray-300 rounded"></div>
        <div className="h-8 w-20 bg-gray-300 rounded"></div>
      </div>

      {/* Calendar Skeleton Grid */}
      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: 35 }).map((_, i) => (
          <div
            key={i}
            className="h-10 bg-gray-300 rounded"
          ></div>
        ))}
      </div>

      {/* Legend Skeleton */}
      <div className="mt-8 flex space-x-6">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-16 bg-gray-300 rounded"></div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-16 bg-gray-300 rounded"></div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 bg-gray-300 rounded"></div>
          <div className="h-4 w-16 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
}
