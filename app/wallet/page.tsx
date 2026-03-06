import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function WalletPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="text-sm text-white/70">
          Silakan masuk untuk melihat dompet koin kamu.
        </p>
      </main>
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: { purchases: true }
  });

  if (!user) {
    return null;
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Dompet Koin</h1>
        <p className="mt-2 text-sm text-white/70">
          Saldo koin kamu digunakan untuk membeli akses menonton film.
        </p>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs text-white/60">Saldo koin</p>
          <p className="text-3xl font-bold text-accent">{user.coins}</p>
        </div>
        <p className="mt-4 text-xs text-white/60">
          Untuk sekarang, top-up koin dilakukan lewat tombol simulasi di
          dashboard atau API. Nanti bisa dihubungkan dengan payment gateway.
        </p>
      </section>
    </main>
  );
}

