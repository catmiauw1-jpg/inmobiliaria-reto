import { ArrowDown, Home, MapPin } from 'lucide-react'
import { BottomNav } from './components/BottomNav'
import { Button } from './components/Button'
import { CopyrightBar } from './components/CopyrightBar'
import { Footer } from './components/Footer'
import { PartnerSection } from './components/PartnerSection'
import { PricingSection } from './components/PricingSection'
import { ProjectsSection } from './components/ProjectsSection'
import { TestimonialCarousel } from './components/TestimonialCarousel'
import { TestimonialSection } from './components/TestimonialSection'
import { propertyImages } from './data/realEstate'
import { useInViewAnimation } from './hooks/useInViewAnimation'

function HeroSection() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>()
  const animationClass = isInView ? 'animate-fade-in-up' : 'opacity-0'

  return (
    <section
      ref={ref}
      className="mx-auto max-w-[440px] px-6 pt-12 text-center md:pt-16"
    >
      <p
        className={`mb-4 font-serif text-[32px] font-semibold tracking-tight text-[#051A24] md:text-[40px] lg:text-[44px] ${animationClass}`}
        style={{ animationDelay: '0.1s' }}
      >
        Brava Propiedades
      </p>
      <p
        className={`mb-2 font-mono text-xs text-[#051A24] md:text-sm ${animationClass}`}
        style={{ animationDelay: '0.2s' }}
      >
        Inmobiliaria boutique de casas, departamentos y terrenos
      </p>
      <h1
        className={`text-[32px] leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px] ${animationClass}`}
        style={{ animationDelay: '0.3s' }}
      >
        Encuentra tu proximo <span className="font-serif">hogar,</span>
        <br />
        con una busqueda <span className="font-serif">brillante.</span>
      </h1>
      <div
        className={`mt-5 flex flex-col gap-6 text-sm leading-relaxed text-[#051A24] md:mt-6 md:text-base ${animationClass}`}
        style={{ animationDelay: '0.4s' }}
      >
        <p>
          Seleccionamos propiedades con criterio, fotos cuidadas y precios claros para que no pierdas tiempo
          comparando opciones que no encajan contigo.
        </p>
        <p>
          Te acompana un asesor en cada visita, negociacion y documento. Venta o alquiler, casa o terreno,
          todo queda ordenado desde el primer mensaje.
        </p>
        <p>Propiedades disponibles desde $980 al mes y terrenos desde $118,500.</p>
      </div>
      <div
        className={`mt-5 flex flex-col gap-3 md:mt-6 md:gap-4 sm:flex-row sm:justify-center ${animationClass}`}
        style={{ animationDelay: '0.5s' }}
      >
        <Button href="#contacto">
          <Home className="h-4 w-4" />
          Contactar asesor
        </Button>
        <Button href="#propiedades" variant="secondary">
          Ver propiedades
          <ArrowDown className="h-4 w-4" />
        </Button>
      </div>
      <div
        className={`mx-auto mt-6 flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-xs text-[#273C46] shadow-soft ${animationClass}`}
        style={{ animationDelay: '0.6s' }}
      >
        <MapPin className="h-3.5 w-3.5" />
        Santa Cruz, La Paz y zonas premium
      </div>
    </section>
  )
}

function InfiniteMarquee() {
  const images = [...propertyImages, ...propertyImages]

  return (
    <section className="mt-16 mb-16 w-full overflow-hidden md:mt-20">
      <div className="flex w-max animate-marquee">
        {images.map((image, index) => (
          <img
            key={`${image}-${index}`}
            src={image}
            alt="Propiedad inmobiliaria destacada"
            className="mx-3 h-[280px] w-[360px] rounded-2xl object-cover shadow-lg md:h-[500px] md:w-[680px]"
          />
        ))}
      </div>
    </section>
  )
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-white pb-28 text-[#051A24]">
      <HeroSection />
      <InfiniteMarquee />
      <TestimonialSection />
      <PricingSection />
      <TestimonialCarousel />
      <ProjectsSection />
      <PartnerSection />
      <Footer />
      <CopyrightBar />
      <BottomNav />
    </main>
  )
}

export default App
