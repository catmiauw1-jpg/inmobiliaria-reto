import { MessageCircle } from 'lucide-react'
import { useRef, useState } from 'react'
import { propertyImages } from '../data/realEstate'
import { Button } from './Button'

type TrailImage = {
  id: number
  x: number
  y: number
  src: string
  rotation: number
}

export function PartnerSection() {
  const [trail, setTrail] = useState<TrailImage[]>([])
  const lastSpawn = useRef(0)
  const id = useRef(0)

  const handleMove = (event: React.MouseEvent<HTMLElement>) => {
    const now = Date.now()

    if (now - lastSpawn.current < 80) {
      return
    }

    lastSpawn.current = now
    const rect = event.currentTarget.getBoundingClientRect()
    const nextId = id.current++
    const image = {
      id: nextId,
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      src: propertyImages[nextId % propertyImages.length],
      rotation: Math.random() * 20 - 10,
    }

    setTrail((current) => [...current.slice(-12), image])
    window.setTimeout(() => {
      setTrail((current) => current.filter((item) => item.id !== nextId))
    }, 1000)
  }

  return (
    <section id="contacto" className="w-full px-6 py-12">
      <div
        className="relative mx-auto flex max-w-7xl flex-col items-center justify-center overflow-hidden rounded-[40px] bg-white py-32 text-center shadow-soft md:py-48"
        onMouseMove={handleMove}
      >
        {trail.map((item) => (
          <img
            key={item.id}
            src={item.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute h-28 w-40 animate-[fadeInUp_1s_ease-out_reverse_forwards] rounded-2xl object-cover shadow-lg"
            style={{
              left: item.x - 80,
              top: item.y - 56,
              transform: `rotate(${item.rotation}deg)`,
            }}
          />
        ))}
        <h2 className="relative z-10 mb-12 font-serif text-[48px] leading-none text-[#0D212C] md:text-[64px] lg:text-[80px]">
          Hablemos de tu proxima propiedad
        </h2>
        <Button href="https://wa.me/59170000000" target="_blank" rel="noreferrer" className="relative z-10">
          <img
            src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120"
            alt="Asesora inmobiliaria"
            className="-ml-4 h-10 w-10 rounded-full object-cover"
          />
          <MessageCircle className="h-4 w-4" />
          Chatear con un asesor
        </Button>
      </div>
    </section>
  )
}
