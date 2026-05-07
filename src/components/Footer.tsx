import { ArrowUpRight } from 'lucide-react'
import { Button } from './Button'

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1200px] flex-col justify-between gap-10 px-6 py-12 md:flex-row">
      <Button href="#contacto">Contactar asesor</Button>
      <div className="flex gap-12 text-[#051A24]">
        <ArrowUpRight className="mt-1 h-5 w-5" />
        <nav className="grid grid-cols-2 gap-12">
          <div className="flex flex-col gap-3">
            <a href="#propiedades" className="text-base transition hover:opacity-70">
              Propiedades
            </a>
            <a href="#como-funciona" className="text-base transition hover:opacity-70">
              Zonas
            </a>
            <a href="#contacto" className="text-base transition hover:opacity-70">
              Asesores
            </a>
          </div>
          <div className="flex flex-col gap-3">
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="text-base transition hover:opacity-70">
              Instagram
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-base transition hover:opacity-70">
              LinkedIn
            </a>
          </div>
        </nav>
      </div>
    </footer>
  )
}
