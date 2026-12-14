export type AstroPhoto = {
  slug: string
  title: string
  src: string
  still?: string
  variants?: { label: string; src: string; alt: string }[]
  alt: string
  specs: string[]
}

const rig = '40 cm f/8.5 · STX-16803'

export const astroPhotos: AstroPhoto[] = [
  {
    slug: 'comet-bok',
    title: 'C/2026 A2 (Bok)',
    src: '/astro/comet-bok-motion.webp',
    still: '/astro/comet-bok.png',
    variants: [
      {
        label: 'Still',
        src: '/astro/comet-bok.png',
        alt: 'Comet coma in the centre, stars drawn into short trails by its motion',
      },
      {
        label: 'Orbit',
        src: '/astro/comet-bok-orbit.png',
        alt: 'Orbit of comet Bok in the inner solar system, steeply inclined to the planets, near perihelion',
      },
    ],
    alt: 'Animation: a small comet moves slowly past fixed stars over 23 minutes',
    specs: [
      '2026-12-14 17:12–17:35 UTC · 22h23m38s +23°45′',
      `${rig} · B V R · 18 × 60 s`,
    ],
  },
  {
    slug: 'comet-161p',
    title: '161P/Hartley-IRAS',
    src: '/astro/comet-161p.png',
    alt: 'Round green comet coma on a dark background',
    variants: [
      {
        label: 'Deep',
        src: '/astro/comet-161p-bw.png',
        alt: 'Black and white deep stretch showing the faint outer coma',
      },
      {
        label: 'Isophotes',
        src: '/astro/comet-161p-isophotes.png',
        alt: 'Contour bands of equal brightness around the comet nucleus',
      },
      {
        label: 'Single frame',
        src: '/astro/comet-161p-single.png',
        alt: 'One unprocessed 30 second black and white frame: faint round coma among sharp stars',
      },
    ],
    specs: [
      '2026-10-07 19:21–20:03 UTC · 22h12m38s +00°15′',
      `${rig} · L V R B · 42 × 30 s`,
    ],
  },
  {
    slug: 'neptune-triton',
    title: 'Neptune · Triton',
    src: '/astro/neptune-triton.png',
    alt: 'Neptune as a soft blue blob with its moon Triton as a faint grey point to the west',
    specs: [
      '2026-09-27 19:10–19:37 UTC · 00h11m41s −00°17′',
      `${rig} · L R B · 35 × 10–20 s`,
    ],
  },
]
