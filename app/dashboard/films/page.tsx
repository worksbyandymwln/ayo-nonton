import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function DashboardFilmsPage() {
  const films = await prisma.film.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Film Kamu</h2>
          <p className="text-sm text-white/70">
            Daftar film yang sudah kamu upload ke Ayo Nonton.
          </p>
        </div>
        <Link
          href="/dashboard/films/new"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium hover:bg-red-500"
        >
          Tambah Film
        </Link>
      </div>
      {films.length === 0 ? (
        <p className="text-sm text-white/60">
          Belum ada film. Mulai dengan menambahkan film pertama kamu.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {films.map((film) => (
            <article
              key={film.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm"
            >
              <h3 className="text-base font-semibold">{film.title}</h3>
              <p className="mt-1 text-xs text-white/60">
                {film.genre} • {film.durationMin} menit
              </p>
              <p className="mt-1 text-xs text-accent">
                {film.priceCoins} Koin • Sewa 48 Jam
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

