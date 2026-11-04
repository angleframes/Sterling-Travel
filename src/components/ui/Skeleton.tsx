export function GridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div role="status" aria-label="Loading" className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-[20px] bg-line" />)}
    </div>
  );
}
