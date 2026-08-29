import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/api/blog";
import { formatDate } from "@/lib/utils";
export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  if (!post) notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-sm font-medium text-primary">
        {formatDate(post.publishedAt)}
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        {post.title}
      </h1>
      {post.author && (
        <p className="mt-4 text-sm text-muted-foreground">
          By {post.author.username}
        </p>
      )}
      <div className="mt-10 whitespace-pre-wrap text-base leading-8 text-foreground/85">
        {post.body}
      </div>
    </article>
  );
}
