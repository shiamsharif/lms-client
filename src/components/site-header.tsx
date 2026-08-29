import Link from "next/link";
import { BookOpen, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { currentUser } from "@/lib/auth/session";
import { logoutAction } from "@/lib/auth/actions";

export async function SiteHeader() {
  const user = await currentUser();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="rounded-lg bg-primary p-1.5 text-primary-foreground">
            <BookOpen className="size-5" />
          </span>
          Northstar
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
          <Link className="hover:text-foreground" href="/courses">
            Courses
          </Link>
          <Link className="hover:text-foreground" href="/blog">
            Blog
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/dashboard">
                  <LayoutDashboard className="size-4" />
                  Dashboard
                </Link>
              </Button>
              <form action={logoutAction}>
                <Button variant="outline" size="sm">
                  Log out
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm">
                <Link href="/login">Log in</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/signup">Start learning</Link>
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
