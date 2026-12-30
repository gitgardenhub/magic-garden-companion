import { useId } from 'react'

export function SparkleIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z" />
      <path d="M19 3v3M20.5 4.5h-3M5 18v2M6 19H4" />
    </svg>
  )
}

export function SproutIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21V11" />
      <path d="M12 11C12 6.8 15.2 4 20 4c0 4.8-2.8 8-8 7z" />
      <path d="M12 13C12 9.4 9.2 7 5 7c0 4.2 2.4 7 7 6z" />
      <path d="M7 21h10" />
    </svg>
  )
}

export function CoinsIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9.5" cy="9.5" r="5.5" />
      <path d="M14.8 10.2A5.5 5.5 0 1 1 10.2 14.8" />
      <path d="M9.5 7v5M8 8.5h3" />
    </svg>
  )
}

export function PawIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="6.5" cy="9" r="1.8" />
      <circle cx="10.2" cy="6.2" r="1.8" />
      <circle cx="14.2" cy="6.2" r="1.8" />
      <circle cx="17.5" cy="9" r="1.8" />
      <path d="M12 11.2c-3 0-5.4 2.4-5.4 5 0 1.7 1.3 2.8 3 2.8 1 0 1.6-.4 2.4-.4s1.4.4 2.4.4c1.7 0 3-1.1 3-2.8 0-2.6-2.4-5-5.4-5z" />
    </svg>
  )
}

export function WandIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 4l5 5L8 21l-5-5L15 4z" />
      <path d="M12.5 6.5l5 5" />
      <path d="M5 4v3M6.5 5.5h-3M19 15v3M20.5 16.5h-3" />
    </svg>
  )
}

export function UsersIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 19.5c.6-3.2 3.2-5 6.5-5s5.9 1.8 6.5 5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17.5 14.2c2 .5 3.6 1.8 4 4.3" />
    </svg>
  )
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function GoldenStarCluster({ size = 'md', className = '' }) {
  const uniqueId = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const gradId = `gold-star-grad-${uniqueId}`

  const dimensions =
    size === 'lg'
      ? { width: 92, height: 54 }
      : size === 'sm'
        ? { width: 48, height: 30 }
        : { width: 68, height: 42 }

  return (
    <svg
      className={`golden-stars golden-stars-${size} ${className}`.trim()}
      width={dimensions.width}
      height={dimensions.height}
      viewBox="0 0 92 54"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbe0" />
          <stop offset="45%" stopColor="#f9d46b" />
          <stop offset="100%" stopColor="#cf8e22" />
        </linearGradient>
      </defs>

      {/* Main center star */}
      <path
        className="star-main"
        d="M46 4 L50.6 21.4 L68 26 L50.6 30.6 L46 48 L41.4 30.6 L24 26 L41.4 21.4 Z"
        fill={`url(#${gradId})`}
      />

      {/* Left medium star */}
      <path
        className="star-mid"
        d="M19 16 L21.7 26.3 L32 29 L21.7 31.7 L19 42 L16.3 31.7 L6 29 L16.3 26.3 Z"
        fill={`url(#${gradId})`}
      />

      {/* Right small star */}
      <path
        className="star-small"
        d="M73 10 L75 17.5 L82.5 19.5 L75 21.5 L73 29 L71 21.5 L63.5 19.5 L71 17.5 Z"
        fill={`url(#${gradId})`}
      />

      {/* Tiny glitter specks */}
      <circle className="glitter-dot dot-1" cx="32" cy="11" r="1.8" fill="#fff7cc" />
      <circle className="glitter-dot dot-2" cx="62" cy="39" r="1.6" fill="#ffe48f" />
      <circle className="glitter-dot dot-3" cx="81" cy="36" r="1.4" fill="#fff7cc" />
      <circle className="glitter-dot dot-4" cx="12" cy="14" r="1.3" fill="#ffe48f" />
    </svg>
  )
}
export function AnimatedCoinCluster({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const frontGrad = `coin-front-${uid}`
  const backGrad = `coin-back-${uid}`

  return (
    <svg
      className={`page-hero-icon icon-coins ${className}`.trim()}
      width="78"
      height="50"
      viewBox="0 0 88 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={frontGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbe0" />
          <stop offset="48%" stopColor="#f9d46b" />
          <stop offset="100%" stopColor="#cf8e22" />
        </linearGradient>
        <linearGradient id={backGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f7df94" />
          <stop offset="100%" stopColor="#a86d14" />
        </linearGradient>
      </defs>

      {/* Back coin */}
      <g className="coin-back">
        <circle cx="54" cy="23" r="13.5" fill={`url(#${backGrad})`} />
        <circle cx="54" cy="23" r="10" stroke="#fff6c7" strokeOpacity="0.45" strokeWidth="1.4" />
      </g>

      {/* Front coin */}
      <g className="coin-front">
        <circle cx="37" cy="31" r="15.5" fill={`url(#${frontGrad})`} />
        <circle cx="37" cy="31" r="11.5" stroke="#fffbe8" strokeOpacity="0.6" strokeWidth="1.5" />
        <path
          d="M37 23.5 L38.8 29.2 L44.5 31 L38.8 32.8 L37 38.5 L35.2 32.8 L29.5 31 L35.2 29.2 Z"
          fill="#fffbe8"
        />
      </g>

      {/* Twinkling sparkles */}
      <path
        className="spark-1"
        d="M17 13 L18.4 17.6 L23 19 L18.4 20.4 L17 25 L15.6 20.4 L11 19 L15.6 17.6 Z"
        fill="#fff7cc"
      />
      <path
        className="spark-2"
        d="M73 34 L74.1 37.9 L78 39 L74.1 40.1 L73 44 L71.9 40.1 L68 39 L71.9 37.9 Z"
        fill="#ffe48f"
      />
      <circle className="spark-3" cx="70" cy="14" r="1.8" fill="#fff7cc" />
    </svg>
  )
}

export function AnimatedSprout({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const leafGrad = `leaf-grad-${uid}`

  return (
    <svg
      className={`page-hero-icon icon-sprout ${className}`.trim()}
      width="78"
      height="50"
      viewBox="0 0 88 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={leafGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dcffea" />
          <stop offset="50%" stopColor="#82e0a5" />
          <stop offset="100%" stopColor="#3c9b66" />
        </linearGradient>
      </defs>

      {/* Soft soil arc */}
      <path
        d="M27 48 Q44 43 61 48"
        stroke="#82e0a5"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Swaying sprout */}
      <g className="sprout-stem">
        <path
          d="M44 46 L44 23"
          stroke={`url(#${leafGrad})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M44 27 C44 15 55 10 66 13 C64 24 55 30 44 27 Z"
          fill={`url(#${leafGrad})`}
        />
        <path
          d="M44 32 C44 21 34 16 23 19 C25 29 34 35 44 32 Z"
          fill={`url(#${leafGrad})`}
        />
        <path
          d="M46 25 Q54 19 61 16"
          stroke="#ebfff2"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M42 30 Q35 25 28 22"
          stroke="#ebfff2"
          strokeOpacity="0.6"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>

      {/* Rising dew / pollen motes */}
      <circle className="mote-1" cx="28" cy="13" r="1.9" fill="#d9ffe8" />
      <circle className="mote-2" cx="44" cy="9" r="1.6" fill="#fff7cc" />
      <circle className="mote-3" cx="62" cy="31" r="1.7" fill="#9bf0ba" />
    </svg>
  )
}

export function AnimatedPaw({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pawGrad = `paw-grad-${uid}`

  return (
    <svg
      className={`page-hero-icon icon-paw ${className}`.trim()}
      width="78"
      height="50"
      viewBox="0 0 88 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={pawGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffe8f4" />
          <stop offset="50%" stopColor="#f29bc6" />
          <stop offset="100%" stopColor="#c45893" />
        </linearGradient>
      </defs>

      {/* Bouncing paw print */}
      <g className="paw-body">
        <path
          d="M44 27 C36.5 27 30.5 33 30.5 39.5 C30.5 44 34 46.8 38.2 46.8 C40.6 46.8 42.1 45.6 44 45.6 C45.9 45.6 47.4 46.8 49.8 46.8 C54 46.8 57.5 44 57.5 39.5 C57.5 33 51.5 27 44 27 Z"
          fill={`url(#${pawGrad})`}
        />
        <ellipse cx="27.5" cy="24.5" rx="4.2" ry="5.6" transform="rotate(-22 27.5 24.5)" fill={`url(#${pawGrad})`} />
        <ellipse cx="38" cy="17.5" rx="4.3" ry="5.8" transform="rotate(-8 38 17.5)" fill={`url(#${pawGrad})`} />
        <ellipse cx="50" cy="17.5" rx="4.3" ry="5.8" transform="rotate(8 50 17.5)" fill={`url(#${pawGrad})`} />
        <ellipse cx="60.5" cy="24.5" rx="4.2" ry="5.6" transform="rotate(22 60.5 24.5)" fill={`url(#${pawGrad})`} />
      </g>

      {/* Twinkling accents */}
      <path
        className="spark-1"
        d="M17 14 L18.3 18.2 L22.5 19.5 L18.3 20.8 L17 25 L15.7 20.8 L11.5 19.5 L15.7 18.2 Z"
        fill="#ffd6ec"
      />
      <path
        className="spark-2"
        d="M72 13 L73.1 16.4 L76.5 17.5 L73.1 18.6 L72 22 L70.9 18.6 L67.5 17.5 L70.9 16.4 Z"
        fill="#fff2cc"
      />
      <circle className="spark-3" cx="69" cy="39" r="1.7" fill="#ffd6ec" />
    </svg>
  )
}

export function AnimatedMagicWand({ className = '' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const wandGrad = `wand-grad-${uid}`
  const starGrad = `wand-star-${uid}`

  return (
    <svg
      className={`page-hero-icon icon-wand ${className}`.trim()}
      width="78"
      height="50"
      viewBox="0 0 88 56"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={wandGrad} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6f46c9" />
          <stop offset="55%" stopColor="#b68cff" />
          <stop offset="100%" stopColor="#efe2ff" />
        </linearGradient>
        <linearGradient id={starGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fffbe0" />
          <stop offset="50%" stopColor="#f9d46b" />
          <stop offset="100%" stopColor="#cf8e22" />
        </linearGradient>
      </defs>

      {/* Floating wand */}
      <g className="wand-body">
        <line
          x1="24"
          y1="46"
          x2="50"
          y2="22"
          stroke={`url(#${wandGrad})`}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1="44.5"
          y1="27"
          x2="49.5"
          y2="22.4"
          stroke="#f9d46b"
          strokeWidth="5.4"
          strokeLinecap="round"
        />
        <path
          className="wand-tip"
          d="M55 5 L58.4 15.6 L69 19 L58.4 22.4 L55 33 L51.6 22.4 L41 19 L51.6 15.6 Z"
          fill={`url(#${starGrad})`}
        />
      </g>

      {/* Magic sparks */}
      <path
        className="spark-1"
        d="M34 11 L35.2 14.8 L39 16 L35.2 17.2 L34 21 L32.8 17.2 L29 16 L32.8 14.8 Z"
        fill="#e3cfff"
      />
      <path
        className="spark-2"
        d="M72 28 L73.1 31.4 L76.5 32.5 L73.1 33.6 L72 37 L70.9 33.6 L67.5 32.5 L70.9 31.4 Z"
        fill="#fff2b8"
      />
      <circle className="spark-3" cx="69" cy="10" r="1.7" fill="#e3cfff" />
      <circle className="spark-1" cx="43" cy="37" r="1.5" fill="#f9d46b" />
    </svg>
  )
}