import { useEffect } from 'react'
import { astroPhotos } from '../../data/astro'
import type { AstroPhoto } from '../../data/astro'

function AstroFigure({ photo }: { photo: AstroPhoto }): JSX.Element {
  return (
    <figure id={photo.slug}>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className="aspect-square w-full bg-black object-cover"
      />
      <figcaption className="pt-6">
        <h3 className="text-2xl md:text-3xl font-bold text-zinc-50">{photo.title}</h3>
        <p className="mt-2 text-base text-zinc-400">{photo.note}</p>
        <dl className="hairline mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 pt-6 text-sm">
          {photo.specs.map(({ label, value }) => (
            <div key={label} className="contents">
              <dt className="text-zinc-500">{label}</dt>
              <dd className="text-zinc-200">{value}</dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  )
}

export default function AstroPage(): JSX.Element {
  useEffect(() => {
    const originalTitle = document.title
    document.title = 'Side quests — esajuhana.com'
    window.scrollTo(0, 0)
    return () => {
      document.title = originalTitle
    }
  }, [])

  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-6 py-16 md:py-24">
      <a href="#" className="text-sm font-medium text-zinc-500 hover:text-zinc-50">
        ← esajuhana.com
      </a>
      <h1 className="mt-8 text-4xl md:text-6xl font-black text-zinc-50 leading-[0.95]">
        Side quests
      </h1>
      <h2 className="mt-12 text-sm font-medium uppercase tracking-widest text-zinc-500">
        Astronomy
      </h2>
      <p className="mt-2 text-lg text-zinc-400">
        Remote imaging with a 40 cm telescope in Hankasalmi, Finland.
      </p>
      <div className="mt-8 flex flex-col gap-12">
        {astroPhotos.map((photo) => (
          <AstroFigure key={photo.slug} photo={photo} />
        ))}
      </div>
    </main>
  )
}
