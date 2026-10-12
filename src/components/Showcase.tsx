export default function Showcase(): JSX.Element {
  return (
    <section
      className="relative flex flex-1 items-center justify-center px-6 py-16 md:py-24"
    >
      <div className="w-full max-w-2xl text-center">
        <img
          src="/dembrandt-logo.png"
          alt="Dembrandt"
          className="mx-auto h-9 md:h-12 w-auto"
        />

        <p className="mx-auto mt-8 md:mt-10 max-w-xl text-lg md:text-2xl font-medium text-zinc-200 leading-snug text-balance">
          Design intelligence platform. Extract Design Systems from any URL, generate DESIGN.md in
          seconds and run it like CI/CD with Claude Code, Cursor, v0 or Figma Make.
        </p>

        <a
          href="https://dembrandt.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 md:mt-10 inline-flex items-center gap-2 text-lg md:text-2xl font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
        >
          dembrandt.com
        </a>
      </div>
    </section>
  )
}
