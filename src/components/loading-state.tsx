export function LoadingState({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4" aria-label="Loading">
      <div className="h-8 w-52 animate-pulse rounded bg-muted" />
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="h-28 animate-pulse rounded-2xl border bg-muted/50"
        />
      ))}
    </div>
  );
}
