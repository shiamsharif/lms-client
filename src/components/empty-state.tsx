import type { LucideIcon } from "lucide-react";
import { BookOpen } from "lucide-react";
export function EmptyState({
  title,
  description,
  icon: Icon = BookOpen,
  action,
}: {
  title: string;
  description: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 px-6 text-center">
      <div className="mb-4 rounded-xl bg-primary/10 p-3 text-primary">
        <Icon className="size-6" />
      </div>
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
