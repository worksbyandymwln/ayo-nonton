import { prisma } from "@/lib/prisma";

interface BlogDetailProps {
  params: { slug: string };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const post = await prisma.blogPost.findUnique({
    where: { slug: params.slug }
  });

  if (!post || !post.published) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm text-white/70">Artikel tidak ditemukan.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <article className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-xs text-white/60">
          {post.createdAt.toLocaleDateString("id-ID")}
        </p>
        <h1 className="mt-2 text-2xl font-semibold md:text-3xl">
          {post.title}
        </h1>
        {post.author && (
          <p className="mt-1 text-xs text-white/60">Oleh {post.author}</p>
        )}
        <div className="prose prose-invert mt-6 max-w-none text-sm">
          <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
        </div>
      </article>
    </main>
  );
}

