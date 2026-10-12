export default function Footer() {
  return (
    <footer className="px-6 pb-8 pt-6">
      <div className="hairline mx-auto max-w-4xl pt-6">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 md:gap-x-8">
          <a
            href="https://github.com/thevangelist"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/esajuhana"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com/esajuhana"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
          >
            X
          </a>
          <a
            href="#side-quests"
            className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
          >
            Side quests
          </a>
          <a
            href="#"
            className="text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-zinc-50"
          >
            {new Date().getFullYear()}
          </a>
        </div>
      </div>
    </footer>
  )
}
