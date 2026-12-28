import type { CSSProperties } from 'react'

type Tone = 'dark' | 'light'

/** Cores do símbolo por fundo (manual de marca). */
const tones = {
  dark: { lima: '#B2E32A', folha: '#87C53A', floresta: '#4E9A3A', ardosia: '#8FA5A5', core: '#FFFFFF', ink: '#FFFFFF', dot: '#B2E32A' },
  light: { lima: '#B2E32A', folha: '#87C53A', floresta: '#195609', ardosia: '#435559', core: '#031C04', ink: '#031C04', dot: '#87C53A' },
}

const pieces = [
  { c: 'lima', a: [18, 18], b: [50, 18] },
  { c: 'folha', a: [82, 18], b: [82, 50] },
  { c: 'floresta', a: [82, 82], b: [50, 82] },
  { c: 'ardosia', a: [18, 82], b: [18, 50] },
] as const

export function KliqSymbol({ tone = 'light', className = '', pieceClass = '', pieceStyle, coreClass = '' }: {
  tone?: Tone; className?: string; pieceClass?: string; coreClass?: string
  pieceStyle?: (i: number) => CSSProperties
}) {
  const t = tones[tone]
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {pieces.map((p, i) => {
        const col = t[p.c]
        return (
          <g key={i} className={pieceClass} style={pieceStyle?.(i)}>
            <line x1={p.a[0]} y1={p.a[1]} x2={p.b[0]} y2={p.b[1]} stroke={col} strokeWidth={15} strokeLinecap="round" />
            <circle cx={p.a[0]} cy={p.a[1]} r={12} fill={col} />
            <circle cx={p.b[0]} cy={p.b[1]} r={12} fill={col} />
          </g>
        )
      })}
      <circle cx={50} cy={50} r={12} fill={t.core} className={coreClass} />
    </svg>
  )
}

/** Logo horizontal completo (símbolo + lettering), desenhado a partir do SVG oficial. */
export function Logo({ tone = 'light', className = '' }: { tone?: Tone; className?: string }) {
  const t = tones[tone]
  return (
    <svg viewBox="0 0 314 128" className={className} role="img" aria-label="kliq">
      <svg x="0" y="5" width="92" height="92" viewBox="0 0 100 100"><KliqSymbol tone={tone} /></svg>
      <svg x="120" y="0" width="194" height="128" viewBox="0 0 194 128">
        <g fill="none" stroke={t.ink} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 12V90" /><path d="M14 68C26 62 36 52 44 40" /><path d="M27 57C34 68 40 79 45 90" />
          <path d="M68 12V74C68 85 73 90 82 90" /><path d="M106 52V90" />
          <circle cx="150" cy="67" r="22" /><path d="M172 46V110C172 117 176 120 182 120" />
        </g>
        <circle cx="106" cy="24" r="9" fill={t.dot} />
      </svg>
    </svg>
  )
}

/** Logo do kliq sense: o logo da marca com o sufixo "sense" em Sora Light. */
export function SenseLogo({ tone = 'light', className = '' }: { tone?: Tone; className?: string }) {
  return (
    <svg viewBox="0 0 540 128" className={className} role="img" aria-label="kliq sense">
      <svg width="314" height="128" viewBox="0 0 314 128"><Logo tone={tone} /></svg>
      <text x="346" y="97" fontFamily="Sora, system-ui, sans-serif" fontWeight={300} fontSize={62} letterSpacing={1} fill={tone === 'dark' ? '#8FA5A5' : '#6B8383'}>sense</text>
    </svg>
  )
}
