import type { AnchorHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'darkSoft'

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode
  variant?: ButtonVariant
}

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-[#051A24] text-white shadow-primary',
  secondary: 'bg-white text-[#051A24] shadow-soft',
  tertiary: 'bg-white text-[#051A24] shadow-[0_1px_2px_rgba(5,26,36,0.08),0_12px_30px_rgba(5,26,36,0.08),inset_0_1px_0_rgba(255,255,255,0.9)]',
  darkSoft:
    'bg-[#0D212C] text-[#F6FCFF] shadow-[inset_0_1px_12px_rgba(255,255,255,0.24),0_16px_40px_rgba(5,26,36,0.18)]',
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium transition duration-300 hover:-translate-y-0.5 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#051A24]/20 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}
