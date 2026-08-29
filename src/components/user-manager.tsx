"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RoleBadge } from "@/components/badges";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { Button } from "@/components/ui/button";
import { browserApi } from "@/lib/api/browser";
import { getApiErrorMessage } from "@/lib/api/errors";
import { roleLabel } from "@/lib/permissions";
import { UserRole, type User } from "@/types";
export function UserManager({
  users,
  currentUserId,
}: {
  users: User[];
  currentUserId: string | number;
}) {
  const router = useRouter();
  const [selected, setSelected] = useState<Record<string, UserRole>>({});
  const [message, setMessage] = useState("");
  async function changeRole(user: User) {
    const role = selected[String(user.id)];
    if (!role || role === user.role) return;
    try {
      await browserApi(`/admin/users/${user.id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role: role.toLowerCase().replaceAll("_", "-") }),
      });
      setMessage(`Updated ${user.username} to ${roleLabel(role)}.`);
      router.refresh();
    } catch (e) {
      setMessage(getApiErrorMessage(e));
    }
  }
  return (
    <div>
      {message && (
        <p className="mb-4 rounded-lg bg-muted p-3 text-sm" role="status">
          {message}
        </p>
      )}
      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="border-b bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-5 py-3">User</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Current role</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-5 py-4 font-medium">
                  {user.username}
                  {String(user.id) === String(currentUserId) && (
                    <span className="ml-2 text-xs text-muted-foreground">
                      You
                    </span>
                  )}
                </td>
                <td className="px-5 py-4 text-muted-foreground">
                  {user.email}
                </td>
                <td className="px-5 py-4">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-5 py-4">
                  <div className="flex justify-end gap-2">
                    <select
                      aria-label={`New role for ${user.username}`}
                      className="h-9 rounded-lg border bg-background px-2"
                      value={selected[String(user.id)] ?? user.role}
                      onChange={(e) =>
                        setSelected((s) => ({
                          ...s,
                          [String(user.id)]: e.target.value as UserRole,
                        }))
                      }
                      disabled={String(user.id) === String(currentUserId)}
                    >
                      {Object.values(UserRole).map((role) => (
                        <option key={role} value={role}>
                          {roleLabel(role)}
                        </option>
                      ))}
                    </select>
                    <ConfirmDialog
                      trigger={
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={
                            !selected[String(user.id)] ||
                            selected[String(user.id)] === user.role
                          }
                        >
                          Apply
                        </Button>
                      }
                      title="Change user role?"
                      description={`This changes ${user.username} from ${roleLabel(user.role)} to ${roleLabel(selected[String(user.id)] ?? user.role)}. Their application access will change immediately.`}
                      confirmLabel="Change role"
                      onConfirm={() => changeRole(user)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
