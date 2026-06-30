function Skeleton({ className = '', rows = 1, height = 'h-4' }) {
  if (rows > 1) {
    return (
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className={`skeleton ${height} ${i === rows - 1 ? 'w-3/4' : 'w-full'} ${className}`}
          />
        ))}
      </div>
    );
  }

  return <div className={`skeleton ${height} ${className}`} />;
}

export function CardSkeleton() {
  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full" height="h-10" />
        <div className="flex-1 space-y-2">
          <Skeleton className="w-32" />
          <Skeleton className="w-20" />
        </div>
        <Skeleton className="w-20" />
      </div>
      <Skeleton rows={3} />
    </div>
  );
}

export function TableRowSkeleton({ cols = 6 }) {
  return (
    <tr className="border-b border-card-border/50">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="py-4 px-4">
          <div className="skeleton h-4 rounded" style={{ width: `${60 + Math.random() * 40}%` }} />
        </td>
      ))}
    </tr>
  );
}

export function ChartSkeleton({ height = 'h-64' }) {
  return (
    <div className={`skeleton ${height} rounded-xl`} />
  );
}

export default Skeleton;
