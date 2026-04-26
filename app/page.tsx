export default function Home() {
  return (
    <article className="space-y-10">

      {/* Hero sectie */}
      <section className="space-y-4">
        <h1 className="text-5xl md:text-6xl font-serif font-bold leading-tight">
          UX/UI Analyse
        </h1>

        <p className="text-lg text-zinc-700 max-w-prose">
          Een herwerking van drie artikels in een digitale krant‑stijl, met focus op typografie,
          hiërarchie, leesbaarheid en een rustige, journalistieke lay‑out.
        </p>

        <div className="h-px bg-zinc-300 w-full"></div>
      </section>

      {/* Artikellijst */}
      <section className="space-y-6">
        <h2 className="text-3xl font-serif font-semibold">Artikels</h2>

        <div className="space-y-8">

          {/* Artikel 1 */}
          <a href="/artikel-1" className="block group">
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src="/artikel-1/header.png"
                alt="Vibecoding header"
                className="w-full md:w-48 h-32 object-cover rounded border border-zinc-300"
              />
              <div>
                <h3 className="text-2xl font-serif font-bold group-hover:underline">
                  Vibecoding: hoe AI nieuwe vormen van creativiteit opent
                </h3>
                <p className="text-zinc-700 mt-1">
                  Jongeren bouwen spelletjes en apps zonder code te kennen — met AI als onzichtbare developer.
                </p>
              </div>
            </div>
          </a>

          {/* Artikel 2 */}
          <a href="/artikel-2" className="block group">
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src="/artikel-2/header.png"
                alt="Dario Amodei header"
                className="w-full md:w-48 h-32 object-cover rounded border border-zinc-300"
              />
              <div>
                <h3 className="text-2xl font-serif font-bold group-hover:underline">
                  De risico’s van AI volgens Dario Amodei
                </h3>
                <p className="text-zinc-700 mt-1">
                  De CEO van Anthropic waarschuwt voor een AI‑race die sneller gaat dan onze controle.
                </p>
              </div>
            </div>
          </a>

          {/* Artikel 3 */}
          <a href="/artikel-3" className="block group">
            <div className="flex flex-col md:flex-row gap-4">
              <img
                src="/artikel-3/header.png"
                alt="AI-slop header"
                className="w-full md:w-48 h-32 object-cover rounded border border-zinc-300"
              />
              <div>
                <h3 className="text-2xl font-serif font-bold group-hover:underline">
                  AI‑slop: waarom onze tijdlijnen volstromen met bizarre AI‑beelden
                </h3>
                <p className="text-zinc-700 mt-1">
                  Van katten op fietsen tot droomachtige scènes: AI‑beelden worden een nieuwe internettaal.
                </p>
              </div>
            </div>
          </a>

        </div>
      </section>
    </article>
  )
}
