import { Badge } from "@/components/ui/badge";
import { roleLabel } from "@/lib/permissions";
import type { BlogStatus, UserRole } from "@/types";
export function RoleBadge({ role }: { role: UserRole }) {
  return <Badge variant="secondary">{roleLabel(role)}</Badge>;
}
export function StatusBadge({ status }: { status: BlogStatus }) {
  return (
    <Badge variant={status === "published" ? "success" : "warning"}>
      {status === "published" ? "Published" : "Draft"}
    </Badge>
  );
}
