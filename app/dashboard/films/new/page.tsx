"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function NewFilmPage() {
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
      synopsis: formData.get("synopsis"),
      durationMin: Number(formData.get("durationMin")),
      genre: formData.get("genre"),
      priceCoins: Number(formData.get("priceCoins")),
      videoUrl: formData.get("videoUrl"),
      thumbnailUrl: formData.get("thumbnailUrl")
    };

    const res = await fetch("/api/films", {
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

    router.push("/dashboard/films");
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold">Tambah Film Baru</h2>
        <p className="text-sm text-white/70">
          Masukkan informasi film dan link video (YouTube unlisted, Vimeo, atau
          file lain yang sudah kamu host).
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 text-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="title"
              className="mb-1 block text-xs text-white/70"
            >
              Judul Film
            </label>
            <input
              id="title"
              name="title"
              required
              className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div>
            <label
              htmlFor="genre"
              className="mb-1 block text-xs text-white/70"
            >
              Genre
            </label>
            <input
              id="genre"
              name="genre"
              required
              className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div>
            <label
              htmlFor="durationMin"
              className="mb-1 block text-xs text-white/70"
            >
              Durasi (menit)
            </label>
            <input
              id="durationMin"
              name="durationMin"
              type="number"
              min={1}
              required
              className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div>
            <label
              htmlFor="priceCoins"
              className="mb-1 block text-xs text-white/70"
            >
              Harga (koin)
            </label>
            <input
              id="priceCoins"
              name="priceCoins"
              type="number"
              min={1}
              required
              className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="synopsis"
            className="mb-1 block text-xs text-white/70"
          >
            Sinopsis
          </label>
          <textarea
            id="synopsis"
            name="synopsis"
            rows={4}
            required
            className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="videoUrl"
              className="mb-1 block text-xs text-white/70"
            >
              Link Video (YouTube/Vimeo/dll)
            </label>
            <input
              id="videoUrl"
              name="videoUrl"
              type="url"
              required
              className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div>
            <label
              htmlFor="thumbnailUrl"
              className="mb-1 block text-xs text-white/70"
            >
              Link Thumbnail
            </label>
            <input
              id="thumbnailUrl"
              name="thumbnailUrl"
              type="url"
              required
              className="w-full rounded-lg border border-white/20 bg-black/40 px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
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
          {loading ? "Menyimpan..." : "Simpan Film"}
        </button>
      </form>
    </div>
  );
}

