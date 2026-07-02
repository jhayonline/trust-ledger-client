import { useTheme } from "../../context/ThemeContext";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`animate-pulse rounded ${isDark ? "bg-white/10" : "bg-gray-200"} ${className}`}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="rounded-xl p-6 border border-white/10">
      <Skeleton className="h-3 w-24 mb-2" />
      <Skeleton className="h-8 w-32" />
    </div>
  );
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-10 w-full" />
      ))}
    </div>
  );
}
