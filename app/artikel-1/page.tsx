import ArticleNavigation from "@/components/ArticleNavigation"


export default function Artikel1() {
  return (
    <article className="space-y-6">
      <img
        src="/artikel-1/header.png"
        alt="Voorbeeld van een eenvoudig AI-gegenereerd spel"
        className="w-full rounded"
      />
      <p className="text-sm text-zinc-600">
        Voorbeeld van een eenvoudig AI‑gegenereerd spel.
      </p>

      <h1 className="text-4xl md:text-5xl font-serif font-bold mt-4">
        Vibecoding: hoe AI nieuwe vormen van creativiteit opent
      </h1>

      <h2 className="text-xl md:text-2xl text-zinc-700 font-serif">
        Jongeren bouwen spelletjes en apps zonder code te kennen – met AI als onzichtbare developer.
      </h2>

      <p>
        Steeds meer jongeren ontdekken dat ze geen programmeertaal hoeven te leren om digitale
        projecten te bouwen. Dankzij AI‑tools zoals ChatGPT, Claude en Gemini kunnen ze ideeën
        omzetten in werkende spelletjes, websites of apps door simpelweg te beschrijven wat ze
        willen. Die manier van werken wordt ook wel <strong>vibecoding</strong> genoemd: je bouwt
        niet vanuit code, maar vanuit gevoel, richting en iteratie.
      </p>

      <p>
        Waar klassieke programmeurs beginnen met structuur, logica en syntax, starten vibecoders
        met een sfeer: “Ik wil een dinosaurus die springt over obstakels”, of “Maak een website die
        eruitziet als een oude krant”. De AI vult de technische details in. Dat maakt creativiteit
        belangrijker dan technische kennis.
      </p>

      <blockquote className="border-l-4 border-zinc-300 pl-4 italic text-zinc-700">
        “Het voelt alsof je met een onzichtbare developer samenwerkt die je ideeën begrijpt.”
      </blockquote>

      <p>
        Voor eenvoudige projecten volstaat vaak één prompt. De chatbot genereert HTML, CSS en
        JavaScript die je lokaal kunt opslaan en openen in je browser. Maar naarmate projecten
        complexer worden, wordt ook de samenwerking met AI complexer: je moet leren bijsturen,
        testen, fouten lezen en itereren.
      </p>

      <p>
        Vibecoding verandert niet alleen hoe jongeren leren, maar ook hoe ze denken. Ze
        experimenteren sneller, durven meer en zien technologie minder als iets afstandelijks.
        De drempel om te beginnen is bijna verdwenen. Een idee is genoeg om te starten.
      </p>

      <p>
        Toch blijft kritisch denken belangrijk. AI genereert niet altijd correcte of veilige code,
        en wie verder wil bouwen, moet nog steeds begrijpen hoe dingen werken. Maar als
        startpunt is vibecoding een revolutie: technologie wordt iets om mee te spelen, niet
        iets om bang voor te zijn.
      </p>

   <ArticleNavigation next="/artikel-2" />

 </article>
  )
}
