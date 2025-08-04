'use client'

import Link from 'next/link'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

const Button = ({ 
  className,
  variant = 'default',
  size = 'default',
  href,
  children,
  ...props 
}) => {
  const baseClasses = cn(
    'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background',
    {
      'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'default',
      'bg-secondary text-primary hover:bg-secondary-foreground': variant === 'secondary',
      'border border-primary bg-transparent text-primary hover:bg-primary/10': variant === 'outline',
      'hover:bg-primary/10 hover:text-primary': variant === 'ghost',
      'underline-offset-4 hover:underline text-primary': variant === 'link',
      'bg-gradient-to-r from-secondary to-secondary-foreground text-primary': variant === 'premium'
    },
    {
      'h-10 py-2 px-4': size === 'default',
      'h-9 px-3 rounded-md': size === 'sm',
      'h-11 px-8 rounded-lg text-base': size === 'lg',
      'h-14 px-10 rounded-xl text-lg': size === 'xl'
    },
    className
  )

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={baseClasses} {...props}>
          {children}
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
      <button className={baseClasses} {...props}>
        {children}
      </button>
    </motion.div>
  )
}

export { Button }