import { forwardRef, InputHTMLAttributes, ReactNode, useId } from 'react'
import { cn } from '../lib/utils'

// ─────────────────────────────────────────────
// Types — 1:1 with Figma "radio" variants
// State: default | checked | error | disabled | disabled and checked
// ─────────────────────────────────────────────

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Label text (maps to Figma ".select/radio" option prop) */
  label?: ReactNode
  /** Shows red error ring (maps to Figma State="error") */
  error?: boolean
  /** Error message shown below */
  errorMessage?: string
  /** Additional class for the root wrapper */
  wrapperClassName?: string
}

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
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
          {/* Hidden native input */}
          <input
            ref={ref}
            id={id}
            type="radio"
            disabled={disabled}
            checked={checked}
            defaultChecked={defaultChecked}
            aria-invalid={error}
            className="sr-only peer"
            {...props}
          />

          {/* Custom radio circle */}
          <span
            className={cn(
              // Layout
              'flex-shrink-0 flex items-center justify-center',
              'w-4 h-4 rounded-full',
              'border-[1.5px] transition-all duration-150',

              // Default
              'border-border-default bg-surface-default',

              // Checked — outer ring becomes red, inner dot appears
              'peer-checked:border-brand-red peer-checked:bg-surface-default',

              // Error
              error && !disabled && 'border-danger ring-1 ring-danger',

              // Focus ring
              'peer-focus-visible:outline peer-focus-visible:outline-2',
              'peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-red',

              // Disabled
              disabled && 'border-border-disable bg-surface-disable peer-checked:border-border-default',

              className,
            )}
            aria-hidden
          >
            {/* Inner filled dot — shown when checked */}
            <span
              className={cn(
                'w-2 h-2 rounded-full bg-brand-red',
                'scale-0 transition-transform duration-150',
                // Visibility handled via global CSS (see note below)
                disabled && 'bg-border-default',
              )}
            />
          </span>

          {/* Label */}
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

Radio.displayName = 'Radio'

// ─────────────────────────────────────────────
// Add to your global CSS for checked dot:
//
//   .peer:checked ~ span > span { transform: scale(1); }
//
// ─────────────────────────────────────────────

// ─────────────────────────────────────────────
// RadioGroup — manages name + value binding
// ─────────────────────────────────────────────

export interface RadioGroupProps {
  name: string
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  options: Array<{
    value: string
    label: ReactNode
    disabled?: boolean
    error?: boolean
  }>
  className?: string
  direction?: 'vertical' | 'horizontal'
}

export function RadioGroup({
  name,
  value,
  defaultValue,
  onChange,
  options,
  className,
  direction = 'vertical',
}: RadioGroupProps) {
  return (
    <div
      role="radiogroup"
      className={cn(
        'flex',
        direction === 'vertical' ? 'flex-col gap-3' : 'flex-row gap-6 flex-wrap',
        className,
      )}
    >
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name={name}
          value={opt.value}
          label={opt.label}
          disabled={opt.disabled}
          error={opt.error}
          checked={value !== undefined ? value === opt.value : undefined}
          defaultChecked={
            defaultValue !== undefined ? defaultValue === opt.value : undefined
          }
          onChange={() => onChange?.(opt.value)}
        />
      ))}
    </div>
  )
}
