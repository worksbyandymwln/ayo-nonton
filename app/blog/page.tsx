import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-white/10 bg-gradient-to-b from-black via-slate-950 to-black">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Blog Ayo Nonton
          </p>
          <h1 className="mt-2 text-2xl font-bold md:text-3xl">
            Berita &amp; Cerita Tentang Film
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            Baca wawancara dengan filmmaker, laporan festival, dan artikel
            seputar ekosistem film independen.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        {posts.length === 0 ? (
          <p className="text-sm text-white/60">
            Belum ada artikel. Tambahkan berita pertama kamu dari dashboard
            nanti.
          </p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm hover:border-accent/80"
              >
                <p className="text-xs text-white/50">
                  {post.createdAt.toLocaleDateString("id-ID")}
                </p>
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="mt-1 text-base font-semibold md:text-lg">
                    {post.title}
                  </h2>
                </Link>
                <p className="mt-1 text-xs text-white/70 md:text-sm line-clamp-2">
                  {post.content.slice(0, 140)}...
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

