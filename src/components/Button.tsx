import { forwardRef, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../lib/utils'

// ─────────────────────────────────────────────
// Types — 1:1 with Figma variants
// ─────────────────────────────────────────────

export type ButtonType =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'text-link'
  | 'bold-text-link'

export type ButtonSize = 'small' | 'medium' | 'large'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Maps to Figma "Type" variant */
  variant?: ButtonType
  /** Maps to Figma "Size" variant */
  size?: ButtonSize
  /** Icon rendered on the left (maps to Figma "Left icon=true") */
  leftIcon?: ReactNode
  /** Icon rendered on the right (maps to Figma "Right icon=true") */
  rightIcon?: ReactNode
  /** Icon-only button — renders square, no text (maps to Figma "Icon button=true") */
  iconOnly?: boolean
  /** Text content of the button */
  children?: ReactNode
  /** Full width */
  fullWidth?: boolean
}

// ─────────────────────────────────────────────
// Style maps
// ─────────────────────────────────────────────

const sizeStyles: Record<ButtonSize, string> = {
  small: 'h-8  px-4  gap-1.5 text-p-sm',
  medium: 'h-10 px-5  gap-2   text-p-sm',
  large: 'h-12 px-6  gap-2   text-p-md',
}

const iconOnlySizeStyles: Record<ButtonSize, string> = {
  small: 'h-8  w-8',
  medium: 'h-10 w-10',
  large: 'h-12 w-12',
}

const variantStyles: Record<ButtonType, string> = {
  // Filled red — brand primary
  primary: [
    'bg-brand-red text-white border border-transparent',
    'hover:bg-red-700',
    'active:bg-red-800',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red',
    'disabled:bg-surface-disable disabled:text-text-disable disabled:cursor-not-allowed',
  ].join(' '),

  // Outlined
  secondary: [
    'bg-transparent text-text-primary border border-border-default',
    'hover:border-border-darker hover:bg-surface-subtle-gray',
    'active:bg-gray-200',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red',
    'disabled:border-border-disable disabled:text-text-disable disabled:cursor-not-allowed',
  ].join(' '),

  // Ghost / no border
  tertiary: [
    'bg-transparent text-text-primary border border-transparent',
    'hover:bg-surface-subtle-gray',
    'active:bg-gray-200',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red',
    'disabled:text-text-disable disabled:cursor-not-allowed',
  ].join(' '),

  // Text link — underline style
  'text-link': [
    'bg-transparent text-text-primary border-none underline underline-offset-2 font-normal',
    'hover:text-brand-red',
    'active:text-red-700',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red',
    'disabled:text-text-disable disabled:no-underline disabled:cursor-not-allowed',
  ].join(' '),

  // Bold text link
  'bold-text-link': [
    'bg-transparent text-text-primary border-none underline underline-offset-2 font-semibold',
    'hover:text-brand-red',
    'active:text-red-700',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red',
    'disabled:text-text-disable disabled:no-underline disabled:cursor-not-allowed',
  ].join(' '),
}

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      leftIcon,
      rightIcon,
      iconOnly = false,
      fullWidth = false,
      children,
      className,
      disabled,
      ...props
    },
    ref,
  ) => {
    const isLink =
      variant === 'text-link' || variant === 'bold-text-link'

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          // Base
          'inline-flex items-center justify-center',
          'font-medium leading-none',
          'rounded-full',          // 4px — ViewSonic button radius
          'transition-colors duration-150',
          'cursor-pointer select-none',
          'whitespace-nowrap',

          // Size — icon-only uses square sizing
          iconOnly
            ? iconOnlySizeStyles[size]
            : isLink
              ? 'gap-1.5 px-0 h-auto'   // text links have no padding/height
              : sizeStyles[size],

          // Variant
          variantStyles[variant],

          // Width
          fullWidth && !iconOnly && 'w-full',

          className,
        )}
        {...props}
      >
        {/* Left icon slot */}
        {!iconOnly && leftIcon && (
          <span className="flex-shrink-0 flex items-center" aria-hidden>
            {leftIcon}
          </span>
        )}

        {/* Icon-only slot */}
        {iconOnly ? (
          <span className="flex items-center" aria-hidden>
            {children}
          </span>
        ) : (
          <span>{children}</span>
        )}

        {/* Right icon slot */}
        {!iconOnly && rightIcon && (
          <span className="flex-shrink-0 flex items-center" aria-hidden>
            {rightIcon}
          </span>
        )}
      </button>
    )
  },
)

Button.displayName = 'Button'
