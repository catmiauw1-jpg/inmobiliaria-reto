import { showcaseProperties } from '../data/realEstate'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

function ProjectItem({ item, index }: { item: (typeof showcaseProperties)[number]; index: number }) {
  const { ref, isInView } = useInViewAnimation<HTMLElement>()
  const animationClass = isInView ? 'animate-fade-in-up' : 'opacity-0'

  return (
    <article ref={ref} className={`group ${animationClass}`} style={{ animationDelay: `${0.1 + index * 0.1}s` }}>
      <div className="ml-10 max-w-lg md:ml-28">
        <h3 className="font-serif text-2xl font-semibold text-[#051A24] md:text-3xl">{item.title}</h3>
        <p className="mt-2 text-sm text-[#051A24]/70 md:text-base">{item.description}</p>
      </div>
      <img
        src={item.image}
        alt={item.title}
        className="mt-6 h-[360px] w-full rounded-2xl object-cover shadow-lg transition duration-700 group-hover:scale-[1.01] md:h-[560px]"
      />
    </article>
  )
}

export function ProjectsSection() {
  return (
    <section id="como-funciona" className="mx-auto flex max-w-[1200px] flex-col gap-16 px-6 py-12 md:gap-20">
      {showcaseProperties.map((item, index) => (
        <ProjectItem key={item.title} item={item} index={index} />
      ))}
    </section>
  )
}
