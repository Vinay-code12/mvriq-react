import { cn } from '../../utils/cn'

const variants = {
  primary:   'btn btn-primary',
  secondary: 'btn btn-secondary',
  ghost:     'btn btn-ghost',
  danger:    'btn btn-danger',
  success:   'btn btn-success',
}

export default function Button({
  variant = 'primary',
  size,
  full,
  children,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        variants[variant] || variants.primary,
        size === 'sm' && 'btn-sm',
        full && 'btn-full',
        disabled && 'opacity-50 cursor-not-allowed',
        className,
      )}
    >
      {children}
    </button>
  )
}
