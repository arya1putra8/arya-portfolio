export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-terracotta-dark/60 ${className}`}
    />
  );
}
