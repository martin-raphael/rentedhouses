import { cn } from '@/lib/utils'

const Container = ({
  className,
  as: Component = 'div',
  padded = true,
  constrained = true,
  ...props
}) => {
  return (
    <Component
      className={cn(
        'w-full',
        padded && 'px-4 sm:px-6 lg:px-8',
        constrained && 'mx-auto max-w-7xl',
        className
      )}
      {...props}
    />
  )
}

const SectionContainer = ({
  className,
  as: Component = 'section',
  padded = true,
  constrained = true,
  ...props
}) => {
  return (
    <Component
      className={cn(
        'w-full py-12 md:py-20 lg:py-24',
        padded && 'px-4 sm:px-6 lg:px-8',
        constrained && 'mx-auto max-w-7xl',
        className
      )}
      {...props}
    />
  )
}

export { Container, SectionContainer }