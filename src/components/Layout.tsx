import { ReactNode } from 'react'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="relative flex min-h-screen flex-col text-zinc-100">
      <header className="flex h-16 shrink-0 items-center px-4 sm:h-20 sm:px-6">
        <a
          href="#"
          aria-label="esajuhana.com"
          title="esajuhana.com"
          className="opacity-80 transition-opacity hover:opacity-100"
        >
          <img
            src="/favicon-white.png"
            alt=""
            width={32}
            height={32}
            className="h-8 w-8"
          />
        </a>
      </header>
      {children}
    </div>
  )
}
