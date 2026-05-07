import { MessageCircle } from 'lucide-react'
import { Button } from './Button'

export function BottomNav() {
  return (
    <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full bg-white px-5 py-2 shadow-[0_1px_2px_0_rgba(5,26,36,0.1),0_4px_4px_0_rgba(5,26,36,0.09),0_9px_6px_0_rgba(5,26,36,0.05),0_17px_7px_0_rgba(5,26,36,0.01),0_26px_7px_0_rgba(5,26,36,0),inset_0_2px_8px_0_rgba(255,255,255,0.5)] md:px-8">
      <span className="font-serif text-2xl font-semibold text-[#051A24]">B</span>
      <Button href="#contacto" className="px-5 py-2">
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Contactar asesor</span>
        <span className="sm:hidden">Asesor</span>
      </Button>
    </div>
  )
}
