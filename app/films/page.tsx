const dummyFilms = [
  {
    id: 1,
    title: "Suara di Gang Sempit",
    genre: "Dokumenter",
    duration: "74 menit",
    coins: 10
  },
  {
    id: 2,
    title: "Pagi Tanpa Matahari",
    genre: "Drama",
    duration: "102 menit",
    coins: 12
  },
  {
    id: 3,
    title: "Ruang Tunggu",
    genre: "Eksperimental",
    duration: "56 menit",
    coins: 8
  },
  {
    id: 4,
    title: "Sore di Atap Kota",
    genre: "Drama",
    duration: "88 menit",
    coins: 9
  }
];

export default function FilmsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="border-b border-white/10 bg-gradient-to-b from-black via-slate-950 to-black">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Katalog Film
          </p>
          <h1 className="mt-2 text-2xl font-bold md:text-3xl">
            Jelajahi Film Indie di Ayo Nonton
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            Temukan film-film dari filmmaker independen, dari berbagai kota dan
            genre. Gunakan koin untuk menyewa film dan dukung karya mereka.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 md:py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {dummyFilms.map((film) => (
            <article
              key={film.id}
              className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-3 hover:border-primary/80"
            >
              <div className="aspect-video rounded-xl bg-gradient-to-br from-slate-800 to-black group-hover:from-primary/40 group-hover:to-black" />
              <div className="mt-3 flex-1 space-y-1 text-sm">
                <h2 className="font-semibold">{film.title}</h2>
                <p className="text-xs text-white/60">
                  {film.genre} • {film.duration}
                </p>
                <p className="text-xs text-accent">
                  {film.coins} Koin • Sewa 48 Jam
                </p>
              </div>
              <button className="mt-3 rounded-full bg-primary px-4 py-1.5 text-xs font-medium hover:bg-red-500">
                Lihat Detail
              </button>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

