import Link from "next/link";

export default function DashboardHomePage() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-white/70">
        Kelola katalog film indie kamu, atur harga koin, dan pantau performa
        tayangan.
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/dashboard/films"
          className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm hover:border-primary/80"
        >
          <h2 className="text-base font-semibold">Katalog Film</h2>
          <p className="mt-1 text-white/70">
            Lihat semua film yang kamu upload dan tambah film baru.
          </p>
        </Link>
        <Link
          href="/wallet"
          className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm hover:border-accent/80"
        >
          <h2 className="text-base font-semibold">Dompet Koin</h2>
          <p className="mt-1 text-white/70">
            (Nanti) pantau saldo koin dan transaksi penonton.
          </p>
        </Link>
      </div>
    </div>
  );
}

