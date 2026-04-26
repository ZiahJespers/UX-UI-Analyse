import ArticleNavigation from "@/components/ArticleNavigation"


export default function Artikel2() {
  return (
    <article className="space-y-6">
      <img
        src="/artikel-2/header.png"
        alt="Dario Amodei tijdens een publiek gesprek over AI-ethiek"
        className="w-full rounded"
      />
      <p className="text-sm text-zinc-600">
        Dario Amodei tijdens een publiek gesprek over AI‑ethiek.
      </p>

      <h1 className="text-4xl md:text-5xl font-serif font-bold mt-4">
        De risico’s van AI volgens Dario Amodei
      </h1>

      <h2 className="text-xl md:text-2xl text-zinc-700 font-serif">
        De CEO van Anthropic waarschuwt voor een AI‑race die sneller gaat dan onze controle.
      </h2>

      <p>
        Dario Amodei, medeoprichter en CEO van Anthropic, staat bekend als een van de meest
        genuanceerde stemmen in het AI‑debat. Hij ziet de enorme mogelijkheden van kunstmatige
        intelligentie, maar benadrukt dat de risico’s minstens even groot zijn. Volgens hem is de
        huidige AI‑ontwikkeling een race die te snel gaat, met te weinig remmen.
      </p>

      <p>
        Amodei waarschuwt dat krachtige modellen onverwacht gedrag kunnen vertonen. Niet omdat ze
        “bewust” zijn, maar omdat het complexe systemen zijn die moeilijk te voorspellen blijven.
        Vooral het risico op misbruik — van deepfakes tot geautomatiseerde cyberaanvallen — baart
        hem zorgen.
      </p>

      <blockquote className="border-l-4 border-zinc-300 pl-4 italic text-zinc-700">
        “We bouwen systemen die slimmer worden dan wij, maar we begrijpen ze niet volledig.”
      </blockquote>

      <p>
        Met Anthropic probeert hij een alternatief pad te bewandelen. Het bedrijf werkt aan
        <em> constitutional AI</em>: modellen die zichzelf corrigeren op basis van vooraf
        vastgelegde principes. In plaats van enkel achteraf te filteren, wordt het gedrag van het
        model al tijdens de training gestuurd.
      </p>

      <p>
        Amodei pleit voor internationale samenwerking, duidelijke regels en transparantie. Zonder
        die basis vreest hij dat AI sneller zal evolueren dan onze capaciteit om ermee om te gaan.
        De vraag is niet of AI de wereld verandert — dat doet het al — maar of we die verandering
        in goede banen kunnen leiden.
      </p>

      <p>
        Zijn boodschap is dubbel: AI kan enorme maatschappelijke waarde creëren, maar alleen als
        we bereid zijn om er grenzen, structuren en verantwoordelijkheid rond te bouwen. Zonder
        dat kader wordt vooruitgang vooral een gok.
      </p>
      <ArticleNavigation prev="/artikel-1" next="/artikel-3" />

    </article>
  )
}
