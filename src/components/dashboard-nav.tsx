"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  ChartNoAxesCombined,
  FileText,
  Gauge,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Newspaper,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { cn, initials } from "@/lib/utils";
import { UserRole, type User } from "@/types";
import { RoleBadge } from "@/components/badges";
import { Button } from "@/components/ui/button";

const roleNav = {
  [UserRole.Student]: [
    ["Dashboard", "/dashboard", Gauge],
    ["Browse courses", "/courses", BookOpen],
    ["My courses", "/dashboard/my-courses", BookMarked],
    ["Quiz results", "/dashboard/quiz-results", BarChart3],
    ["Blog", "/blog", FileText],
  ],
  [UserRole.Instructor]: [
    ["Dashboard", "/dashboard", Gauge],
    ["My courses", "/dashboard/instructor/courses", BookMarked],
    ["Students & progress", "/dashboard/instructor", Users],
  ],
  [UserRole.ContentManager]: [
    ["Dashboard", "/dashboard", LayoutDashboard],
    ["Users & roles", "/dashboard/admin/users", UserCog],
    ["Courses", "/dashboard/content/courses", BookOpenCheck],
    ["Blog posts", "/dashboard/content/blogs", Newspaper],
    ["Student progress", "/dashboard/content", ChartNoAxesCombined],
  ],
  [UserRole.Admin]: [
    ["Dashboard", "/dashboard/admin", Gauge],
    ["Users", "/dashboard/admin/users", Users],
    ["Courses", "/dashboard/admin/courses", GraduationCap],
    ["Blog posts", "/dashboard/admin/blogs", FileText],
    ["Progress", "/dashboard/admin", BarChart3],
  ],
} satisfies Record<UserRole, [string, string, typeof Gauge][]>;

export function DashboardNav({ user }: { user: User }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const content = (
    <>
      <Link
        href="/"
        className="flex h-16 items-center gap-2 border-b px-5 font-semibold"
        onClick={() => setOpen(false)}
      >
        <span className="rounded-lg bg-primary p-1.5 text-primary-foreground">
          <BookOpen className="size-5" />
        </span>
        Northstar
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {roleNav[user.role].map(([label, href, Icon]) => {
          const active =
            pathname === href ||
            (href !== "/dashboard" && pathname.startsWith(`${href}/`));
          return (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                active && "bg-primary/10 text-primary",
              )}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            {initials(user.username)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{user.username}</p>
            <RoleBadge role={user.role} />
          </div>
        </div>
      </div>
    </>
  );
  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="fixed left-4 top-3 z-50 bg-background lg:hidden"
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
      >
        <Menu className="size-5" />
      </Button>
      <aside className="hidden w-64 shrink-0 border-r bg-card lg:flex lg:flex-col">
        {content}
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-black/40"
            onClick={() => setOpen(false)}
            aria-label="Close navigation"
          />
          <aside className="relative flex h-full w-72 flex-col bg-card shadow-xl">
            {content}
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-3 top-3"
              onClick={() => setOpen(false)}
            >
              <X className="size-5" />
            </Button>
          </aside>
        </div>
      )}
    </>
  );
}
