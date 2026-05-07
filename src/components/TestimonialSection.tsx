import { Quote } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { propertyImages } from '../data/realEstate'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function TestimonialSection() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>()
  const imageRef = useRef<HTMLImageElement | null>(null)
  const [offset, setOffset] = useState(0)
  const animationClass = isInView ? 'animate-fade-in-up' : 'opacity-0'

  useEffect(() => {
    let frame = 0

    const updateOffset = () => {
      if (!imageRef.current) {
        return
      }

      const rect = imageRef.current.getBoundingClientRect()
      const center = window.innerHeight / 2
      const progress = (center - rect.top) / window.innerHeight
      setOffset(Math.max(-80, Math.min(140, progress * 200)))
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateOffset)
    }

    updateOffset()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={ref} className="mx-auto max-w-2xl px-6 py-12 text-center">
      <Quote
        className={`mx-auto mb-5 h-6 w-6 text-slate-900 ${animationClass}`}
        style={{ animationDelay: '0.1s' }}
      />
      <blockquote
        className={`text-[32px] leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px] ${animationClass}`}
        style={{ animationDelay: '0.2s' }}
      >
        "Elegimos cada <span className="font-serif">propiedad</span> como si fuera para vivirla nosotros."
      </blockquote>
      <p
        className={`mt-5 text-sm italic text-[#273C46] ${animationClass}`}
        style={{ animationDelay: '0.3s' }}
      >
        Equipo Brava
      </p>
      <div
        className={`mx-auto mt-8 flex max-w-md items-center justify-between gap-6 text-2xl font-medium text-slate-900 ${animationClass}`}
        style={{ animationDelay: '0.4s' }}
      >
        <span className="w-20">Venta</span>
        <span className="w-[83px]">Renta</span>
        <span className="w-[110px]">Terrenos</span>
      </div>
      <img
        ref={imageRef}
        src={propertyImages[6]}
        alt="Interior luminoso de una propiedad premium"
        className={`mx-auto mt-10 w-full max-w-xs rounded-2xl object-cover shadow-lg ${animationClass}`}
        style={{
          animationDelay: '0.5s',
          transform: `translateY(${offset}px)`,
        }}
      />
    </section>
  )
}
