export default function NotesSkeleton({ count = 3 }) {
  return (
    <div className="grid gap-4 auto-rows-max">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="relative bg-white border rounded-xl p-4 pr-24 shadow-sm animate-pulse"
        >
          {/* TOP-RIGHT ACTIONS */}
          <div className="absolute top-3 right-3 flex gap-2">
            <div className="h-7 w-14 bg-gray-200 rounded-lg"></div>
            <div className="h-7 w-16 bg-gray-200 rounded-lg"></div>
          </div>

          {/* Title (restricted width, no overlap) */}
          <div className="h-5 w-full bg-gray-200 rounded mb-2"></div>

          {/* Date */}
          <div className="h-3 w-1/3 bg-gray-200 rounded mb-3"></div>

          {/* Content */}
          <div className="space-y-2 mt-2">
            <div className="h-3 bg-gray-200 rounded"></div>
            <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
