export default function SkeletonLoader() {
    return (
        <div className="max-w-[600px] mx-auto px-5 pb-28 pt-2">
            {/* Category skeleton */}
            <div className="flex gap-2.5 mb-6 overflow-hidden">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="skeleton h-[44px] w-24 rounded-full shrink-0" />
                ))}
            </div>

            {/* Card skeletons */}
            <div className="grid grid-cols-2 gap-4 max-[360px]:grid-cols-1">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="bg-[var(--color-surface)] rounded-[32px] overflow-hidden shadow-sm">
                        <div className="skeleton w-full aspect-square" />
                        <div className="p-4 pb-5 space-y-2">
                            <div className="skeleton h-5 w-3/4 rounded-lg" />
                            <div className="skeleton h-3 w-1/2 rounded-lg" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
