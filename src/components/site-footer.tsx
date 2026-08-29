import Link from "next/link";
export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Northstar Learning.</p>
        <div className="flex gap-5">
          <Link href="/courses">Courses</Link>
          <Link href="/blog">Blog</Link>
        </div>
      </div>
    </footer>
  );
}
