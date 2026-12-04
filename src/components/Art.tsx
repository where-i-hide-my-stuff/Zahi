import type { ArtType } from '../data/types'

const SHAPES: Record<ArtType, { body: string; detail?: string }> = {
  tee: { body: 'M30 20 L48 12 Q60 24 72 12 L90 20 L110 46 L94 56 L86 48 L86 124 L34 124 L34 48 L26 56 L10 46 Z', detail: 'M48 12 Q60 24 72 12' },
  shirt: { body: 'M30 20 L48 12 L60 26 L72 12 L90 20 L110 46 L94 56 L86 48 L86 126 L34 126 L34 48 L26 56 L10 46 Z', detail: 'M60 26 L60 126 M48 12 L60 26 L72 12 M44 52 h12 v12 h-12 z' },
  hoodie: { body: 'M32 30 L48 22 Q60 36 72 22 L88 30 L112 100 L96 106 L86 70 L86 128 L34 128 L34 70 L24 106 L8 100 Z', detail: 'M44 22 Q60 -4 76 22 M52 80 h16 v18 h-16 z M54 34 v14 M66 34 v14' },
  dress: { body: 'M44 12 L52 12 Q60 26 68 12 L76 12 L84 50 L74 56 L102 130 L18 130 L46 56 L36 50 Z', detail: 'M46 56 L74 56' },
  pants: { body: 'M34 12 L86 12 L94 130 L68 130 L60 62 L52 130 L26 130 Z', detail: 'M34 22 H86 M60 22 V62' },
  jacket: { body: 'M30 20 L48 12 L60 30 L72 12 L90 20 L112 48 L100 104 L88 102 L88 130 L32 130 L32 102 L20 104 L8 48 Z', detail: 'M60 30 L60 130 M44 70 h10 M66 70 h10' },
}

/** Flat self-made illustration. `fill` can be a hex from the catalog or a CSS variable. */
export function Art({ type, fill, label, className = '' }: { type: ArtType; fill: string; label?: string; className?: string }) {
  const s = SHAPES[type]
  return (
    <svg viewBox="0 0 120 140" className={`art ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <path d={s.body} fill={fill} stroke="var(--ink)" strokeOpacity="0.45" strokeWidth="2" strokeLinejoin="round" />
      {s.detail && <path d={s.detail} fill="none" stroke="var(--ink)" strokeOpacity="0.3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}
