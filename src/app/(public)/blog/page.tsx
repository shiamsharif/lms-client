import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { getPublishedPosts } from "@/lib/api/blog";
import { formatDate } from "@/lib/utils";
export default async function BlogPage() {
  const posts = await getPublishedPosts().catch(() => []);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <PageHeader
        title="Ideas for better learning"
        description="Guides, perspectives, and practical notes from the Northstar team."
      />
      <div className="mt-9">
        {posts.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Card key={post.id} className="overflow-hidden">
                <div
                  className="aspect-[16/9] bg-gradient-to-br from-[#d7e7e1] to-[#eadfc8] bg-cover bg-center"
                  style={
                    post.coverImageUrl
                      ? {
                          backgroundImage: `url(${JSON.stringify(post.coverImageUrl).slice(1, -1)})`,
                        }
                      : undefined
                  }
                />
                <CardContent className="p-6">
                  <p className="text-xs text-muted-foreground">
                    {formatDate(post.publishedAt)}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold">{post.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {post.excerpt ?? post.body}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
                  >
                    Read article
                    <ArrowRight className="size-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Newspaper}
            title="No articles yet"
            description="Published stories and learning resources will appear here."
          />
        )}
      </div>
    </div>
  );
}
