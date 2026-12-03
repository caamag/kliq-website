import { useEffect, useState } from 'react'
import { playClick, primeAudio } from '../lib/clickSound'

const pieces = [
  { c: '#B2E32A', a: [18, 18], b: [50, 18], cls: 'ix-p1' },
  { c: '#87C53A', a: [82, 18], b: [82, 50], cls: 'ix-p2' },
  { c: '#4E9A3A', a: [82, 82], b: [50, 82], cls: 'ix-p3' },
  { c: '#8FA5A5', a: [18, 82], b: [18, 50], cls: 'ix-p4' },
]

/**
 * Abertura: as peças do símbolo se encaixam, o lettering é desenhado
 * e o "q" chega de fora, recua e se encaixa com um clique.
 */
export function Intro({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [out, setOut] = useState(false)

  useEffect(() => {
    const total = 2700
    // o navegador só libera áudio depois de uma interação; tentamos já e também no 1º toque/tecla
    primeAudio()
    const unlock = () => primeAudio()
    addEventListener('pointerdown', unlock, { once: true })
    addEventListener('keydown', unlock, { once: true })
    const tClick = setTimeout(playClick, 1960) // momento em que o q se encaixa
    const t1 = setTimeout(() => { setOut(true); onReveal() }, total + 150)
    const t2 = setTimeout(onDone, total + 1250)
    return () => {
      clearTimeout(tClick); clearTimeout(t1); clearTimeout(t2)
      removeEventListener('pointerdown', unlock); removeEventListener('keydown', unlock)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className={`intro ${out ? 'out' : ''}`} role="status" aria-label="Carregando Kliq">
      <div className="intro-layer intro-lima" />
      <div className="intro-layer intro-dark">
        <div className="absolute inset-0 bg-grid-dark mask-fade opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-floresta/30 blur-[120px]" />
      </div>

      <div className="intro-stage">
        <div className="relative">
          <div className="ix-flash" />
          <svg className="ix-logo" viewBox="-10 -30 344 188" overflow="visible" aria-hidden="true">
            <g className="bump">
              <svg x="0" y="5" width="92" height="92" viewBox="0 0 100 100" overflow="visible">
                {pieces.map((p, i) => (
                  <g key={i} className={`ix-piece ${p.cls}`}>
                    <line x1={p.a[0]} y1={p.a[1]} x2={p.b[0]} y2={p.b[1]} stroke={p.c} strokeWidth={15} strokeLinecap="round" />
                    <circle cx={p.a[0]} cy={p.a[1]} r={12} fill={p.c} />
                    <circle cx={p.b[0]} cy={p.b[1]} r={12} fill={p.c} />
                  </g>
                ))}
                <circle className="ix-core" cx={50} cy={50} r={12} fill="#fff" />
              </svg>
              <svg x="120" y="0" width="194" height="128" viewBox="0 0 194 128" overflow="visible">
                <g fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">
                  <path className="ix-stroke ix-s1" d="M12 12V90" />
                  <path className="ix-stroke ix-s2" d="M14 68C26 62 36 52 44 40" />
                  <path className="ix-stroke ix-s2" d="M27 57C34 68 40 79 45 90" />
                  <path className="ix-stroke ix-s3" d="M68 12V74C68 85 73 90 82 90" />
                  <path className="ix-stroke ix-s4" d="M106 52V90" />
                  <g className="ix-q">
                    <circle cx="150" cy="67" r="22" />
                    <path d="M172 46V110C172 117 176 120 182 120" />
                  </g>
                </g>
                <circle className="ix-ring" cx="128" cy="67" r="16" fill="none" stroke="#B2E32A" />
                {Array.from({ length: 8 }).map((_, i) => (
                  <line key={i} className="ix-spark" x1="128" y1="40" x2="128" y2="30" stroke="#B2E32A" strokeWidth={4} strokeLinecap="round"
                    style={{ ['--a' as string]: `${i * 45}deg`, transformOrigin: '128px 67px', transformBox: 'view-box' }} />
                ))}
                <circle className="ix-dot" cx="106" cy="24" r="9" fill="#B2E32A" />
              </svg>
            </g>
          </svg>
          <span className="ix-click absolute -top-2 right-[6%] font-display text-sm font-semibold tracking-wide text-lima">clique!</span>
        </div>

        <p className="ix-tag font-display text-base font-light text-white/80 sm:text-lg">Aqui, todas as suas peças se encaixam.</p>

      </div>
    </div>
  )
}
