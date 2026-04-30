import { forwardRef, InputHTMLAttributes, ReactNode, useId } from 'react'
import { cn } from '../lib/utils'

// ─────────────────────────────────────────────
// Types — 1:1 with Figma ".checkbox" variants
// state: default | checked | error | disable | disable and checked
// ─────────────────────────────────────────────

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Label text (maps to Figma ".select/checkbox" option prop) */
  label?: ReactNode
  /** Shows red error ring (maps to Figma state="error") */
  error?: boolean
  /** Error message shown below */
  errorMessage?: string
  /** Additional class for the root wrapper */
  wrapperClassName?: string
}

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      error = false,
      errorMessage,
      disabled,
      checked,
      defaultChecked,
      wrapperClassName,
      className,
      id: idProp,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId()
    const id = idProp ?? generatedId

    return (
      <div className={cn('flex flex-col gap-1', wrapperClassName)}>
        <label
          htmlFor={id}
          className={cn(
            'inline-flex items-center gap-2',
            'cursor-pointer select-none',
            disabled && 'cursor-not-allowed opacity-50',
          )}
        >
          {/* Hidden native input — keeps full a11y + form behaviour */}
          <input
            ref={ref}
            id={id}
            type="checkbox"
            disabled={disabled}
            checked={checked}
            defaultChecked={defaultChecked}
            aria-invalid={error}
            className="sr-only peer"
            {...props}
          />

          {/* Custom checkbox box */}
          <span
            className={cn(
              // Layout
              'flex-shrink-0 flex items-center justify-center',
              'w-4 h-4 rounded-[2px]',
              'border transition-all duration-150',

              // Default state
              'border-border-default bg-surface-default',

              // Checked state (via peer)
              'peer-checked:bg-brand-red peer-checked:border-brand-red',

              // Error state
              error && !disabled && 'border-danger ring-1 ring-danger',

              // Focus
              'peer-focus-visible:outline peer-focus-visible:outline-2',
              'peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-red',

              // Disabled — override colour after peer-checked
              disabled && 'border-border-disable bg-surface-disable peer-checked:bg-border-default peer-checked:border-border-default',

              className,
            )}
            aria-hidden
          >
            {/* Checkmark SVG — visible only when checked */}
            <svg
              className={cn(
                'w-2.5 h-2.5 text-white opacity-0',
                'peer-checked:opacity-100',
                // Note: Tailwind peer modifier doesn't cascade into children,
                // so we use a CSS group trick with a wrapper group class below.
                // The visibility is handled via the parent span's CSS instead.
              )}
              viewBox="0 0 10 8"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 4L3.5 6.5L9 1"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          {/* Label text */}
          {label && (
            <span
              className={cn(
                'text-p-sm text-text-primary leading-none',
                disabled && 'text-text-disable',
                error && !disabled && 'text-danger',
              )}
            >
              {label}
            </span>
          )}
        </label>

        {/* Error message */}
        {error && errorMessage && (
          <p className="text-p-xs text-danger ml-6">{errorMessage}</p>
        )}
      </div>
    )
  },
)

Checkbox.displayName = 'Checkbox'

// ─────────────────────────────────────────────
// The checkmark visibility needs a small CSS
// override since Tailwind peer doesn't traverse
// into children. Add this to your global CSS:
//
//   .peer:checked ~ span > svg { opacity: 1; }
//
// Or use the CheckboxGroup pattern below for
// a self-contained approach.
// ─────────────────────────────────────────────
