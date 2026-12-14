import { useEffect, useState } from 'react'
import { astroPhotos } from '../../data/astro'
import type { AstroPhoto } from '../../data/astro'

function AstroFigure({ photo }: { photo: AstroPhoto }): JSX.Element {
  const images = [
    { label: 'Main', src: photo.src, alt: photo.alt },
    ...(photo.variants ?? []),
  ]
  const [active, setActive] = useState(0)
  const image = images[active]

  return (
    <figure
      id={photo.slug}
      className="scroll-mt-8 rounded-2xl bg-gradient-to-b from-black to-zinc-800/70 p-4 pb-6 sm:p-5 sm:pb-7"
    >
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        decoding="async"
        width={1000}
        height={1000}
        title={photo.title}
        className="aspect-square w-full bg-black object-cover"
      />
      {images.length > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              title={img.label}
              aria-label={img.label}
              aria-pressed={i === active}
              className={`h-12 w-12 cursor-pointer md:h-20 md:w-20 overflow-hidden rounded-md ring-1 transition ${
                i === active
                  ? 'ring-zinc-300'
                  : 'ring-transparent opacity-50 hover:opacity-100'
              }`}
            >
              <img
                src={img.src}
                alt=""
                width={80}
                height={80}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
      <figcaption className="mt-4 pb-1 text-center [text-wrap:balance]">
        <h3 className="text-xl md:text-2xl font-semibold text-zinc-50">
          <a
            href={`#astrophoto/${photo.slug}`}
            title={`Link to ${photo.title}`}
            className="hover:text-zinc-300"
          >
            {photo.title}
          </a>
        </h3>
        <ul className="mt-2 space-y-0.5 text-sm leading-relaxed text-zinc-400">
          {photo.specs.map((line) => (
            <li key={line}>
              {line.split(' · ').map((part, i, parts) => (
                <span key={part}>
                  <span className="whitespace-nowrap">
                    {part}
                    {i < parts.length - 1 && ' ·'}
                  </span>{' '}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}

export default function AstroPage({
  anchor,
}: {
  anchor?: string
}): JSX.Element {
  useEffect(() => {
    const originalTitle = document.title
    document.title = 'Astrophoto — esajuhana.com'
    if (!anchor) window.scrollTo(0, 0)
    return () => {
      document.title = originalTitle
    }
  }, [anchor])

  useEffect(() => {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'Astrophoto',
      url: 'https://esajuhana.com/#astrophoto',
      author: { '@id': 'https://esajuhana.com/#person' },
      image: astroPhotos.map((photo) => ({
        '@type': 'ImageObject',
        name: photo.title,
        contentUrl: `https://esajuhana.com${photo.src}`,
        description: photo.alt,
        dateCreated: photo.specs[0].slice(0, 10),
        creator: { '@id': 'https://esajuhana.com/#person' },
      })),
    })
    document.head.appendChild(script)
    return () => script.remove()
  }, [])

  useEffect(() => {
    if (anchor) document.getElementById(anchor)?.scrollIntoView()
  }, [anchor])

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-16 pt-4 sm:px-6 md:pb-24 md:pt-8">
      <h1 className="text-center text-3xl sm:text-4xl md:text-6xl font-black text-zinc-50 leading-[0.95]">
        Astrophoto
      </h1>
      <div className="mt-16 flex flex-col gap-12">
        {astroPhotos.map((photo) => (
          <AstroFigure key={photo.slug} photo={photo} />
        ))}
      </div>
    </main>
  )
}
