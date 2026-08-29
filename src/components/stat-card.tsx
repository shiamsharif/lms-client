import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
export function StatCard({
  label,
  value,
  icon: Icon,
  hint,
}: {
  label: string;
  value: number | string;
  icon: LucideIcon;
  hint?: string;
}) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">
              {value}
            </p>
            {hint && (
              <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
            )}
          </div>
          <span className="rounded-xl bg-primary/10 p-2.5 text-primary">
            <Icon className="size-5" />
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
