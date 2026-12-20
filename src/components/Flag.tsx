// Drapeaux dessinés en SVG (aucune image externe, fonctionne hors ligne).

import type { LanguageCode } from '../i18n/languages'

const R = { className: 'pointer-events-none select-none', 'aria-hidden': true, viewBox: '0 0 24 16', preserveAspectRatio: 'xMidYMid slice' } as const

function Svg({ children, className }: { children: React.ReactNode; className?: string }) {
    return <svg {...R} className={`${R.className} ${className ?? ''}`}>{children}</svg>
}

/** Petite étoile à 5 branches (centre cx, cy, rayon r). */
function star(cx: number, cy: number, r: number) {
    const pts: string[] = []
    for (let i = 0; i < 10; i++) {
        const a = (Math.PI / 5) * i - Math.PI / 2
        const rad = i % 2 === 0 ? r : r * 0.4
        pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`)
    }
    return pts.join(' ')
}

const FLAGS: Record<LanguageCode, () => JSX.Element> = {
    fr: () => <Svg><rect width="8" height="16" fill="#0055A4" /><rect x="8" width="8" height="16" fill="#ffffff" /><rect x="16" width="8" height="16" fill="#EF4135" /></Svg>,
    en: () => (
        <Svg>
            <rect width="24" height="16" fill="#012169" />
            <path d="M0 0 L24 16 M24 0 L0 16" stroke="#ffffff" strokeWidth="3.2" />
            <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.3" />
            <rect x="9.5" width="5" height="16" fill="#ffffff" />
            <rect y="5.5" width="24" height="5" fill="#ffffff" />
            <rect x="10.5" width="3" height="16" fill="#C8102E" />
            <rect y="6.5" width="24" height="3" fill="#C8102E" />
        </Svg>
    ),
    es: () => <Svg><rect width="24" height="16" fill="#AA151B" /><rect y="4" width="24" height="8" fill="#F1BF00" /></Svg>,
    pt: () => (
        <Svg>
            <rect width="9.6" height="16" fill="#006600" /><rect x="9.6" width="14.4" height="16" fill="#FF0000" />
            <circle cx="9.6" cy="8" r="3.4" fill="#FFD700" /><circle cx="9.6" cy="8" r="2" fill="#ffffff" /><circle cx="9.6" cy="8" r="1.1" fill="#006600" />
        </Svg>
    ),
    it: () => <Svg><rect width="8" height="16" fill="#009246" /><rect x="8" width="8" height="16" fill="#ffffff" /><rect x="16" width="8" height="16" fill="#CE2B37" /></Svg>,
    tr: () => (
        <Svg>
            <rect width="24" height="16" fill="#E30A17" />
            <circle cx="9.4" cy="8" r="3.7" fill="#ffffff" /><circle cx="10.7" cy="8" r="3" fill="#E30A17" />
            <polygon points={star(15.7, 8, 2.2)} fill="#ffffff" />
        </Svg>
    ),
    az: () => (
        <Svg>
            <rect width="24" height="5.34" fill="#00B5E2" /><rect y="5.33" width="24" height="5.34" fill="#E4002B" /><rect y="10.66" width="24" height="5.34" fill="#009C5B" />
            <circle cx="10.8" cy="8" r="2.7" fill="#ffffff" /><circle cx="11.8" cy="8" r="2.15" fill="#E4002B" />
            <polygon points={star(14.8, 8, 1.3)} fill="#ffffff" />
        </Svg>
    ),
    uz: () => (
        <Svg>
            <rect width="24" height="5" fill="#0099B5" /><rect y="5" width="24" height="0.7" fill="#CE1126" />
            <rect y="5.7" width="24" height="4.6" fill="#ffffff" />
            <rect y="10.3" width="24" height="0.7" fill="#CE1126" /><rect y="11" width="24" height="5" fill="#1EB53A" />
            <circle cx="5.4" cy="2.6" r="1.95" fill="#ffffff" /><circle cx="6.35" cy="2.6" r="1.55" fill="#0099B5" />
            {[[8.9, 1.5], [10, 2.6], [8.9, 3.7]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.35" fill="#ffffff" />)}
        </Svg>
    ),
    kk: () => (
        <Svg>
            <rect width="24" height="16" fill="#00AFCA" />
            <g stroke="#FEC50C" strokeWidth="0.8">
                {Array.from({ length: 12 }, (_, i) => {
                    const a = (Math.PI / 6) * i
                    return <line key={i} x1={12 + 2.9 * Math.cos(a)} y1={7.6 + 2.9 * Math.sin(a)} x2={12 + 4.2 * Math.cos(a)} y2={7.6 + 4.2 * Math.sin(a)} />
                })}
            </g>
            <circle cx="12" cy="7.6" r="2.4" fill="#FEC50C" />
            <rect x="2.4" y="1.2" width="1.3" height="13.6" fill="#FEC50C" />
            <polygon points="3.05,3.2 4.4,4.2 3.05,5.2 1.7,4.2" fill="#00AFCA" />
            <polygon points="3.05,7 4.4,8 3.05,9 1.7,8" fill="#00AFCA" />
            <polygon points="3.05,10.8 4.4,11.8 3.05,12.8 1.7,11.8" fill="#00AFCA" />
        </Svg>
    ),
    tk: () => (
        <Svg>
            <rect width="24" height="16" fill="#00843D" />
            <rect width="4.6" height="16" fill="#C8102E" />
            <circle cx="2.1" cy="4.4" r="1.35" fill="#ffffff" /><circle cx="2.6" cy="4.4" r="1.1" fill="#C8102E" />
            {[7, 9.2, 11.4].map((y, i) => <polygon key={i} points={star(2.3, y, 0.8)} fill="#ffffff" />)}
            <polygon points={star(3.4, 13.4, 0.7)} fill="#ffffff" />
        </Svg>
    ),
    ky: () => (
        <Svg>
            <rect width="24" height="16" fill="#E8112D" />
            <g stroke="#FFEF00" strokeWidth="0.9">
                {Array.from({ length: 16 }, (_, i) => {
                    const a = (Math.PI / 8) * i
                    return <line key={i} x1={12 + 2.7 * Math.cos(a)} y1={8 + 2.7 * Math.sin(a)} x2={12 + 4.4 * Math.cos(a)} y2={8 + 4.4 * Math.sin(a)} />
                })}
            </g>
            <circle cx="12" cy="8" r="2.6" fill="#FFEF00" />
        </Svg>
    ),
    tt: () => <Svg><rect width="24" height="6.4" fill="#009384" /><rect y="6.4" width="24" height="2.2" fill="#ffffff" /><rect y="8.6" width="24" height="7.4" fill="#F21B2D" /></Svg>,
    ug: () => (
        <Svg>
            <rect width="24" height="16" fill="#65BDE5" />
            <circle cx="8" cy="8" r="3.3" fill="#ffffff" /><circle cx="9.2" cy="8" r="2.7" fill="#65BDE5" />
            <polygon points={star(13.6, 8, 2.1)} fill="#ffffff" />
        </Svg>
    ),
}

export function Flag({ code, className = 'h-3.5 w-5' }: { code: LanguageCode; className?: string }) {
    const F = FLAGS[code]
    return (
        <span className={`inline-flex overflow-hidden rounded-[2px] ring-1 ring-black/10 shrink-0 ${className}`} aria-hidden="true">
            <F />
        </span>
    )
}
