import { BlogManager } from "@/components/blog-manager";
import { PageHeader } from "@/components/page-header";
import { getAllPosts } from "@/lib/api/blog";
import { requireRole } from "@/lib/auth/session";
import { UserRole } from "@/types";
export default async function ContentBlogsPage() {
  await requireRole([UserRole.ContentManager]);
  const posts = await getAllPosts().catch(() => []);
  return (
    <div>
      <PageHeader
        title="Blog posts"
        description="Create, review, and publish articles."
      />
      <div className="mt-8">
        <BlogManager posts={posts} />
      </div>
    </div>
  );
}
