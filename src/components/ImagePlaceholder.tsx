import { ImgHTMLAttributes } from 'react'
import { cn } from '../lib/utils'

// ─────────────────────────────────────────────
// Types — 1:1 with Figma "image placeholder" variants
// Ratio: 16:9 | 1:1 | 4:3
// Radius: N/A | md | xl
// ─────────────────────────────────────────────

export type ImageRatio = '16:9' | '1:1' | '4:3'
export type ImageRadius = 'none' | 'md' | 'xl'

export interface ImagePlaceholderProps {
  /** Maps to Figma "Ratio" variant */
  ratio?: ImageRatio
  /** Maps to Figma "Radius" variant (N/A → none) */
  radius?: ImageRadius
  /** If provided, renders a real <img>; otherwise renders the placeholder skeleton */
  src?: string
  alt?: string
  /** Additional className */
  className?: string
  /** Forwarded to <img> when src is provided */
  imgProps?: ImgHTMLAttributes<HTMLImageElement>
}

// ─────────────────────────────────────────────
// Style maps
// ─────────────────────────────────────────────

const radiusStyles: Record<ImageRadius, string> = {
  none: 'rounded-none',
  md:   'rounded-md',    // 16px
  xl:   'rounded-full',  // 9999px (pill / fully round for square images)
}

// Aspect ratio via Tailwind's aspect-* utilities (requires @tailwindcss/aspect-ratio or Tailwind v3.2+)
const ratioStyles: Record<ImageRatio, string> = {
  '16:9': 'aspect-video',      // 16/9
  '1:1':  'aspect-square',     // 1/1
  '4:3':  'aspect-[4/3]',      // 4/3
}

// ─────────────────────────────────────────────
// Placeholder SVG icon (camera/image icon)
// ─────────────────────────────────────────────

function PlaceholderIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      {/* Camera body */}
      <rect x="4" y="10" width="32" height="24" rx="3" stroke="#CFCFCF" strokeWidth="2" />
      {/* Lens circle */}
      <circle cx="20" cy="22" r="7" stroke="#CFCFCF" strokeWidth="2" />
      {/* Viewfinder bump */}
      <path d="M14 10V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2" stroke="#CFCFCF" strokeWidth="2" />
      {/* Inner lens dot */}
      <circle cx="20" cy="22" r="3" fill="#CFCFCF" />
    </svg>
  )
}

// ─────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────

export function ImagePlaceholder({
  ratio = '16:9',
  radius = 'none',
  src,
  alt = '',
  className,
  imgProps,
}: ImagePlaceholderProps) {
  const containerClass = cn(
    'relative overflow-hidden w-full',
    'bg-surface-subtle-gray',
    ratioStyles[ratio],
    radiusStyles[radius],
    className,
  )

  if (src) {
    return (
      <div className={containerClass}>
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          {...imgProps}
        />
      </div>
    )
  }

  // Placeholder state — grey bg + centered icon
  return (
    <div
      className={containerClass}
      role="img"
      aria-label={alt || 'Image placeholder'}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
        <PlaceholderIcon />
        {alt && (
          <span className="text-p-xs text-text-tertiary px-4 text-center line-clamp-2">
            {alt}
          </span>
        )}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// Lazy-loading image with placeholder fallback
// ─────────────────────────────────────────────

export interface LazyImageProps extends ImagePlaceholderProps {
  /** Show a loading skeleton before the image loads */
  showSkeleton?: boolean
}

import { useState } from 'react'

export function LazyImage({ showSkeleton = true, src, ...props }: LazyImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  if (!src || error) {
    return <ImagePlaceholder {...props} src={undefined} />
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden w-full',
        'bg-surface-subtle-gray',
        ratioStyles[props.ratio ?? '16:9'],
        radiusStyles[props.radius ?? 'none'],
        props.className,
      )}
    >
      {/* Skeleton shimmer */}
      {showSkeleton && !loaded && (
        <div className="absolute inset-0 animate-pulse bg-gray-200" aria-hidden />
      )}

      <img
        src={src}
        alt={props.alt ?? ''}
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={cn(
          'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0',
        )}
        {...props.imgProps}
      />
    </div>
  )
}
