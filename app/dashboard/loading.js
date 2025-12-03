"use client";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 p-4 pt-20 space-y-6">

      {/* Title Skeleton */}
      <div className="w-1/2 h-6 bg-gray-300 rounded-full animate-pulse mb-4"></div>

      {/* Quick stats skeleton cards */}
      <div className="grid grid-cols-2 gap-4 w-full">
        <div className="h-24 bg-gray-300 rounded-xl animate-pulse"></div>
        <div className="h-24 bg-gray-300 rounded-xl animate-pulse"></div>
        <div className="h-24 bg-gray-300 rounded-xl animate-pulse"></div>
        <div className="h-24 bg-gray-300 rounded-xl animate-pulse"></div>
      </div>

      {/* Recent Activity skeleton */}
      <div className="w-full mt-6">
        <div className="w-1/3 h-5 bg-gray-300 rounded-full animate-pulse mb-2"></div>
        <div className="space-y-2">
          <div className="h-12 bg-gray-300 rounded-xl animate-pulse w-full"></div>
          <div className="h-12 bg-gray-300 rounded-xl animate-pulse w-full"></div>
          <div className="h-12 bg-gray-300 rounded-xl animate-pulse w-full"></div>
        </div>
      </div>
    </div>
  );
}
