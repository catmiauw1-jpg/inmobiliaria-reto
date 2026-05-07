import { Building2, CalendarCheck, KeyRound, MapPin } from 'lucide-react'
import { Button } from './Button'
import { featuredProperties } from '../data/realEstate'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function PricingSection() {
  const { ref, isInView } = useInViewAnimation<HTMLElement>()
  const animationClass = isInView ? 'animate-fade-in-up' : 'opacity-0'

  return (
    <section ref={ref} id="propiedades" className="w-full px-6 py-12">
      <div className="mx-auto mb-10 max-w-[1200px]">
        <p
          className={`font-mono text-xs uppercase text-[#273C46] ${animationClass}`}
          style={{ animationDelay: '0.1s' }}
        >
          Propiedades disponibles
        </p>
        <h2
          className={`mt-2 text-[32px] leading-[1.1] tracking-tight text-[#0D212C] md:text-[40px] lg:text-[44px] ${animationClass}`}
          style={{ animationDelay: '0.2s' }}
        >
          Opciones listas para <span className="font-serif">visitar.</span>
        </h2>
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 md:grid-cols-3">
        {featuredProperties.map((property, index) => (
          <article
            key={property.name}
            className={`overflow-hidden rounded-[40px] bg-white shadow-card ${animationClass}`}
            style={{ animationDelay: `${0.2 + index * 0.1}s` }}
          >
            <img src={property.image} alt={property.name} className="h-72 w-full object-cover" />
            <div className="px-7 pb-8 pt-6">
              <div className="mb-4 flex items-center justify-between gap-3">
                <span className="rounded-full bg-[#051A24] px-4 py-1.5 text-xs font-medium text-white">
                  {property.type}
                </span>
                <span className="text-2xl font-medium text-[#0D212C]">{property.price}</span>
              </div>
              <h3 className="font-serif text-3xl font-semibold text-[#051A24]">{property.name}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-[#273C46]">
                <MapPin className="h-4 w-4" />
                {property.location}
              </p>
              <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-[#051A24]">
                {property.specs.map((spec) => (
                  <span key={spec} className="rounded-full bg-[#F6FCFF] px-3 py-2 text-center shadow-soft">
                    {spec}
                  </span>
                ))}
              </div>
              <Button href="#contacto" variant="tertiary" className="mt-7 w-full">
                Coordinar visita
              </Button>
            </div>
          </article>
        ))}
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-8 md:ml-auto md:grid-cols-2 md:justify-end">
        <div
          className={`rounded-[40px] bg-[#051A24] pb-10 pl-10 pr-10 pt-8 text-[#F6FCFF] shadow-[inset_0_2px_20px_rgba(255,255,255,0.12)] md:pr-24 ${animationClass}`}
          style={{ animationDelay: '0.4s' }}
        >
          <Building2 className="mb-8 h-6 w-6" />
          <h3 className="text-[22px] font-medium">Venta guiada</h3>
          <p className="mt-4 text-[#E0EBF0]">Casas, departamentos y terrenos con analisis de precio real.</p>
          <p className="mt-8 text-2xl text-[#F6FCFF]">2.5%</p>
          <p className="mt-1 text-sm text-[#E0EBF0]">Comision al cierre</p>
          <div className="mt-8 flex flex-col gap-3">
            <Button href="#contacto">Contactar asesor</Button>
            <Button href="#como-funciona" variant="darkSoft">
              Como funciona
            </Button>
          </div>
        </div>
        <div
          className={`rounded-[40px] bg-white pb-10 pl-10 pr-10 pt-8 shadow-card md:pr-24 ${animationClass}`}
          style={{ animationDelay: '0.5s' }}
        >
          <CalendarCheck className="mb-8 h-6 w-6 text-[#051A24]" />
          <h3 className="text-[22px] font-medium text-[#0D212C]">Alquiler express</h3>
          <p className="mt-4 text-[#273C46]">Visitas coordinadas, filtros claros y contrato acompanado.</p>
          <p className="mt-8 text-2xl text-[#0D212C]">Desde $980</p>
          <p className="mt-1 text-sm text-[#273C46]">Mensual</p>
          <Button href="#contacto" variant="tertiary" className="mt-8">
            <KeyRound className="h-4 w-4" />
            Buscar alquiler
          </Button>
        </div>
      </div>
    </section>
  )
}
