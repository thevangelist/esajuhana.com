export type AstroPhoto = {
  slug: string
  title: string
  src: string
  alt: string
  note: string
  specs: { label: string; value: string }[]
}

export const astroPhotos: AstroPhoto[] = [
  {
    slug: 'neptune-triton',
    title: 'Neptune and Triton',
    src: '/astro/neptune-triton.png',
    alt: 'Neptune as a soft blue blob with its moon Triton as a faint grey point to the west',
    note: 'Neptune’s disc is 2.3″; the blur is seeing. Triton sits 10″ west, 5.3 mag fainter.',
    specs: [
      { label: 'Captured', value: '2026-09-27, Hankasalmi, Finland' },
      { label: 'Optics', value: '40 cm f/8.5, mono CCD, 0.55″/px' },
      { label: 'Exposure', value: 'L 15×20 s, R 10×10 s, B 10×10 s' },
      { label: 'Conditions', value: 'Altitude 20°, seeing 4.4″, full Moon' },
    ],
  },
]
