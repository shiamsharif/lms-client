import { DashboardNav } from "@/components/dashboard-nav";
import { logoutAction } from "@/lib/auth/actions";
import { requireUser } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
export default async function DashboardLayout({ children }: { children: React.ReactNode }) { const user = await requireUser(); return <div className="flex min-h-screen"><DashboardNav user={user} /><div className="min-w-0 flex-1"><header className="flex h-16 items-center justify-end border-b bg-card px-4 sm:px-6"><form action={logoutAction}><Button variant="ghost" size="sm">Log out</Button></form></header><main className="mx-auto max-w-7xl p-4 has-[.lesson-player]:max-w-none sm:p-6 lg:p-8">{children}</main></div></div>; }
