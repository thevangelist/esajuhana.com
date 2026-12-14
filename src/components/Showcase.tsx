import { GithubIcon, Linkedin01Icon, NewTwitterIcon } from 'hugeicons-react'
import { astroPhotos } from '../data/astro'

const tile =
  'group rounded-2xl bg-gradient-to-b from-black to-zinc-800/70 p-6 transition-colors duration-200 hover:to-zinc-700/70'

const socials = [
  { name: 'GitHub', href: 'https://github.com/thevangelist', Icon: GithubIcon },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/esajuhana',
    Icon: Linkedin01Icon,
  },
  { name: 'X', href: 'https://x.com/esajuhana', Icon: NewTwitterIcon },
]

export default function Showcase(): JSX.Element {
  const latest = astroPhotos[0]

  return (
    <section className="flex flex-1 items-center justify-center px-4 pb-16 pt-4 sm:px-6 md:pb-24">
      <div className="grid w-full max-w-4xl grid-cols-1 gap-4 md:grid-cols-3">
        <a
          href="https://dembrandt.com"
          target="_blank"
          rel="noopener noreferrer"
          title="Dembrandt, design intelligence platform"
          className={`${tile} flex flex-col justify-between gap-10 p-8 md:col-span-2 md:row-span-2 md:p-10`}
        >
          <img
            src="/dembrandt-logo.png"
            alt="Dembrandt"
            width={2104}
            height={311}
            className="h-9 w-auto self-start md:h-12"
          />
          <p className="text-lg font-medium leading-snug text-zinc-200 text-balance md:text-2xl">
            Design intelligence platform. Extract Design Systems from any URL,
            generate DESIGN.md in seconds and run it like CI/CD with Claude
            Code, Cursor, v0 or Figma Make.
          </p>
          <span className="text-lg font-medium text-zinc-400 transition-colors group-hover:text-zinc-50 md:text-xl">
            dembrandt.com
          </span>
        </a>

        <a
          href="/astrophoto/"
          title="Astrophoto"
          className={`${tile} flex flex-col gap-4 md:row-span-2`}
        >
          <img
            src={latest.still ?? latest.src}
            alt={latest.alt}
            width={500}
            height={500}
            loading="lazy"
            decoding="async"
            className="aspect-square w-full rounded-lg bg-black object-cover"
          />
          <div className="mt-auto">
            <h2 className="text-xl font-semibold text-zinc-50">Astrophoto</h2>
            <p className="mt-1 text-sm text-zinc-400">Most recent: {latest.title}</p>
          </div>
        </a>

        {socials.map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Esa Lahikainen on ${name}`}
            aria-label={name}
            className={`${tile} flex items-center justify-center text-zinc-300 hover:text-zinc-50`}
          >
            <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  )
}
