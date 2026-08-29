import { PageHeader } from "@/components/page-header";
import { UserManager } from "@/components/user-manager";
import { getUsers } from "@/lib/api/admin";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function AdminUsersPage() {
  const current = await requireRole([UserRole.Admin, UserRole.ContentManager]);
  const users = await getUsers().catch(() => []);
  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage platform roles. Backend authorization remains authoritative."
      />
      <div className="mt-8">
        <UserManager users={users} currentUserId={current.id} />
      </div>
    </div>
  );
}
