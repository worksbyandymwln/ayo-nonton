"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function NewBlogPostPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    const payload = {
      title: formData.get("title"),
      slug: formData.get("slug"),
      content: formData.get("content")
    };

    const res = await fetch("/api/blog", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Terjadi kesalahan.");
      return;
    }

    router.push("/blog");
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Tulis Artikel Blog Baru</h2>
        <p className="text-sm text-white/70">
          Berbagi berita, cerita, atau tips seputar film dan komunitas.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div>
          <label
            htmlFor="title"
            className="mb-1 block text-xs text-white/70"
          >
            Judul
          </label>
          <input
            id="title"
            name="title"
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <div>
          <label htmlFor="slug" className="mb-1 block text-xs text-white/70">
            Slug (untuk URL), contoh: perkembangan-film-indie
          </label>
          <input
            id="slug"
            name="slug"
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <div>
          <label
            htmlFor="content"
            className="mb-1 block text-xs text-white/70"
          >
            Konten
          </label>
          <textarea
            id="content"
            name="content"
            rows={8}
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        {error && (
          <p className="text-xs text-red-400" role="alert">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="rounded-full bg-primary px-5 py-2 text-sm font-medium hover:bg-red-500 disabled:opacity-60"
        >
          {loading ? "Menyimpan..." : "Terbitkan Artikel"}
        </button>
      </form>
    </div>
  );
}

