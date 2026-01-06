export default function SkeletonCard() {
  return (
    <div className="border rounded-lg p-4 animate-pulse">
      {/* Title */}
      <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>

      {/* Subtitle */}
      <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>

      {/* Footer */}
      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
    </div>
  );
}
