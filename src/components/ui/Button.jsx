'use client'
import Link from 'next/link'
import { cva } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90 shadow hover:shadow-md',
        secondary: 'bg-secondary text-primary hover:bg-secondary-foreground shadow-lg hover:shadow-xl',
        outline: 'border border-primary bg-transparent text-primary hover:bg-primary/10',
        ghost: 'hover:bg-primary/10 hover:text-primary',
        link: 'underline-offset-4 hover:underline text-primary',
        premium: 'bg-gradient-to-r from-secondary to-secondary-foreground text-primary shadow-lg hover:shadow-xl hover:opacity-90'
      },
      size: {
        default: 'h-10 py-2 px-4',
        sm: 'h-9 px-3 rounded-md',
        lg: 'h-11 px-8 rounded-lg text-base',
        xl: 'h-14 px-10 rounded-xl text-lg'
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

const Button = ({ 
  className, 
  variant, 
  size, 
  asChild = false,
  hoverScale = false,
  hoverShadow = false,
  ...props 
}) => {
  const Comp = asChild ? Slot : 'button'
  
  const baseClasses = cn(
    buttonVariants({ variant, size, className }),
    hoverScale && 'hover:scale-[1.03]',
    hoverShadow && 'hover:shadow-lg'
  )

  return (
    <motion.div whileHover={hoverScale ? { scale: 1.03 } : {}} whileTap={{ scale: 0.98 }}>
      <Comp
        className={baseClasses}
        {...props}
      />
    </motion.div>
  )
}

export { Button }