import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { astroPhotos } from './src/data/astro'

const SITE = 'https://esajuhana.com'
const ASTRO_URL = `${SITE}/astrophoto/`
const ASTRO_TITLE = 'Astrophoto — esajuhana.com'
const ASTRO_DESCRIPTION =
  'Comets and planets imaged remotely with a 40 cm telescope in Hankasalmi, Finland: ' +
  astroPhotos.map((photo) => photo.title).join(', ') +
  '.'

const galleryJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'Astrophoto',
  url: ASTRO_URL,
  description: ASTRO_DESCRIPTION,
  author: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Esa Lahikainen' },
  image: astroPhotos.map((photo) => ({
    '@type': 'ImageObject',
    name: photo.title,
    contentUrl: `${SITE}${photo.still ?? photo.src}`,
    url: `${ASTRO_URL}#${photo.slug}`,
    description: photo.alt,
    dateCreated: photo.specs[0].slice(0, 10),
    creator: { '@id': `${SITE}/#person` },
  })),
}

// GitHub Pages serves static files only: emit /astrophoto/index.html with its own head
function astrophotoPage(): Plugin {
  return {
    name: 'astrophoto-page',
    apply: 'build',
    closeBundle() {
      const ogImage = `${SITE}${astroPhotos[0].still ?? astroPhotos[0].src}`
      const html = readFileSync('dist/index.html', 'utf8')
        .replace(/<title>.*?<\/title>/, `<title>${ASTRO_TITLE}</title>`)
        .replace(/(<meta name="description" content=")[^"]*/, `$1${ASTRO_DESCRIPTION}`)
        .replace(/(<link rel="canonical" href=")[^"]*/, `$1${ASTRO_URL}`)
        .replace(/(<meta property="og:title" content=")[^"]*/, `$1${ASTRO_TITLE}`)
        .replace(/(<meta property="og:description" content=")[^"]*/, `$1${ASTRO_DESCRIPTION}`)
        .replace(/(<meta property="og:url" content=")[^"]*/, `$1${ASTRO_URL}`)
        .replace(/(<meta name="twitter:card" content=")[^"]*/, '$1summary_large_image')
        .replace(
          '</head>',
          `  <meta property="og:image" content="${ogImage}" />\n` +
            `    <meta property="og:image:width" content="1000" />\n` +
            `    <meta property="og:image:height" content="1000" />\n` +
            `    <meta property="og:image:alt" content="${astroPhotos[0].alt}" />\n` +
            `    <script type="application/ld+json">${JSON.stringify(galleryJsonLd)}</script>\n` +
            '  </head>'
        )
      mkdirSync('dist/astrophoto', { recursive: true })
      writeFileSync('dist/astrophoto/index.html', html)
    },
  }
}

export default defineConfig({
  plugins: [react(), astrophotoPage()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: undefined,
      },
    },
  },
})
