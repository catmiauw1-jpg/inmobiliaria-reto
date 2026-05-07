import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { testimonials } from '../data/realEstate'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function TestimonialCarousel() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const loopedTestimonials = useMemo(() => [...testimonials, ...testimonials, ...testimonials], [])
  const animationClass = isInView ? 'animate-fade-in-up' : 'opacity-0'

  useEffect(() => {
    if (paused) {
      return
    }

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % testimonials.length)
    }, 3000)

    return () => window.clearInterval(interval)
  }, [paused])

  const move = (direction: number) => {
    setIndex((current) => (current + direction + testimonials.length) % testimonials.length)
  }

  return (
    <section
      ref={ref}
      className="w-full py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 md:max-w-4xl md:ml-auto md:flex-row md:items-end md:justify-between">
        <h2
          className={`text-[32px] leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px] ${animationClass}`}
          style={{ animationDelay: '0.1s' }}
        >
          Lo que dicen quienes <span className="font-serif">compraron.</span>
        </h2>
        <div
          className={`flex items-center gap-3 text-sm font-medium text-[#051A24] ${animationClass}`}
          style={{ animationDelay: '0.2s' }}
        >
          <span className="flex">
            {Array.from({ length: 5 }).map((_, starIndex) => (
              <Star key={starIndex} className="h-5 w-5 fill-black text-black" />
            ))}
          </span>
          Clientes 5/5
        </div>
      </div>

      <div className={`mt-10 overflow-hidden ${animationClass}`} style={{ animationDelay: '0.3s' }}>
        <div
          className="flex gap-6 px-6 transition-transform duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{ transform: `translateX(calc(-${index} * min(427.5px, calc(100vw - 48px))))` }}
        >
          {loopedTestimonials.map((testimonial, cardIndex) => (
            <article
              key={`${testimonial.name}-${cardIndex}`}
              className="w-[calc(100vw-48px)] shrink-0 rounded-[32px] bg-white px-6 py-8 shadow-card md:w-[427.5px] md:rounded-[40px] md:pl-10 md:pr-24"
            >
              <svg className="mb-8 h-8 w-8 text-[#051A24]" viewBox="0 0 48 48" fill="none">
                <path
                  d="M18.6 8C10.4 12.7 6 18.8 6 26.4C6 34 10 40 16.8 40C22.1 40 25.6 36.6 25.6 31.8C25.6 27.4 22.6 24.4 18.2 24.4C17 24.4 15.8 24.6 14.8 25C15.5 20.8 18.3 17.2 23.2 14.2L18.6 8ZM39.2 8C31 12.7 26.6 18.8 26.6 26.4C26.6 34 30.6 40 37.4 40C42.7 40 46.2 36.6 46.2 31.8C46.2 27.4 43.2 24.4 38.8 24.4C37.6 24.4 36.4 24.6 35.4 25C36.1 20.8 38.9 17.2 43.8 14.2L39.2 8Z"
                  fill="currentColor"
                />
              </svg>
              <p className="min-h-32 text-base leading-relaxed text-[#0D212C]">{testimonial.quote}</p>
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-[#051A24]">{testimonial.name}</p>
                  <p className="text-sm text-[#273C46]">- {testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-[1200px] justify-end gap-3 px-6">
        <button
          type="button"
          aria-label="Testimonio anterior"
          onClick={() => move(-1)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0D212C]/20 bg-white transition hover:-translate-y-0.5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Siguiente testimonio"
          onClick={() => move(1)}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0D212C]/20 bg-white transition hover:-translate-y-0.5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  )
}
