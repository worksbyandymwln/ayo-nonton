import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { PurchaseButton } from "./PurchaseButton";

interface FilmPageProps {
  params: { id: string };
}

export default async function FilmDetailPage({ params }: FilmPageProps) {
  const film = await prisma.film.findUnique({
    where: { id: params.id }
  });

  if (!film) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm text-white/70">Film tidak ditemukan.</p>
      </main>
    );
  }

  const session = await getServerSession(authOptions);
  const userId = (session?.user as any)?.id as string | undefined;

  let hasAccess = false;

  if (userId) {
    const purchase = await prisma.transaction.findFirst({
      where: {
        userId,
        filmId: film.id,
        type: "PURCHASE"
      }
    });
    hasAccess = !!purchase;
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="grid gap-6 md:grid-cols-[2fr,1.2fr]">
          <div>
            <div className="aspect-video overflow-hidden rounded-2xl bg-black">
              {hasAccess ? (
                <iframe
                  src={film.videoUrl}
                  className="h-full w-full"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-slate-900 to-black text-sm text-white/70">
                  Beli akses untuk menonton film ini.
                </div>
              )}
            </div>
          </div>
          <aside className="space-y-3 text-sm">
            <p className="text-xs text-white/50">Film</p>
            <h1 className="text-xl font-semibold md:text-2xl">{film.title}</h1>
            <p className="text-xs text-white/60">
              {film.genre} • {film.durationMin} menit
            </p>
            <p className="mt-2 text-sm text-white/80">{film.synopsis}</p>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs text-white/60">Harga sewa</p>
              <p className="text-lg font-semibold text-accent">
                {film.priceCoins} koin
              </p>
              {!session?.user ? (
                <p className="mt-2 text-xs text-white/60">
                  Masuk terlebih dahulu untuk membeli akses.
                </p>
              ) : hasAccess ? (
                <p className="mt-2 text-xs text-accent">
                  Kamu sudah membeli film ini. Selamat menonton!
                </p>
              ) : (
                <div className="mt-3">
                  <PurchaseButton filmId={film.id} price={film.priceCoins} />
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

