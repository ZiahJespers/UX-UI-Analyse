export default function ArticleNavigation({ prev, next }: { prev?: string; next?: string }) {
  return (
    <div className="flex justify-between items-center mt-12 pt-6 border-t border-zinc-300">

      {prev ? (
        <a
          href={prev}
          className="text-blue-700 hover:underline flex items-center gap-2"
        >
          ← Vorig artikel
        </a>
      ) : (
        <span></span>
      )}

      {next ? (
        <a
          href={next}
          className="text-blue-700 hover:underline flex items-center gap-2"
        >
          Volgend artikel →
        </a>
      ) : (
        <span></span>
      )}

    </div>
  )
}
