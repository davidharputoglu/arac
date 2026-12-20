import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { LANGUAGES, type LanguageCode } from '../i18n/languages'
import { Flag } from './Flag'

interface Props {
    value: LanguageCode
    onChange: (code: LanguageCode) => void
    ariaLabel: string
    testId?: string
    optionTestPrefix?: string
    full?: boolean
}

/** Liste des langues avec le drapeau de chacune. */
export function LanguageSelect({ value, onChange, ariaLabel, testId, optionTestPrefix = 'language-option', full = false }: Props) {
    const [open, setOpen] = useState(false)
    const box = useRef<HTMLDivElement>(null)
    const current = LANGUAGES.find((l) => l.code === value) ?? LANGUAGES[0]

    useEffect(() => {
        if (!open) return
        const onDown = (e: MouseEvent) => {
            if (box.current && !box.current.contains(e.target as Node)) setOpen(false)
        }
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false)
        }
        document.addEventListener('mousedown', onDown)
        document.addEventListener('keydown', onKey)
        return () => {
            document.removeEventListener('mousedown', onDown)
            document.removeEventListener('keydown', onKey)
        }
    }, [open])

    return (
        <div ref={box} className={`relative ${full ? 'w-full' : ''}`}>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={ariaLabel}
                title={ariaLabel}
                data-testid={testId}
                className={`flex items-center gap-2 rounded-lg border border-line bg-raised text-fg text-sm outline-none focus:ring-2 focus:ring-accent hover:border-accent/50 ${full ? 'w-full px-3 py-2' : 'px-2 py-1.5'}`}
            >
                <Flag code={current.code} className="h-4 w-6" />
                <span className="flex-1 min-w-0 truncate text-start" dir={current.dir}>{current.name}</span>
                <ChevronDown size={16} className="text-muted shrink-0" />
            </button>
            {open && (
                <ul
                    role="listbox"
                    aria-label={ariaLabel}
                    className={`absolute z-40 mt-1 end-0 min-w-full max-h-72 overflow-auto rounded-xl border border-line bg-surface p-1 shadow-2xl ${full ? 'start-0' : 'w-56'}`}
                >
                    {LANGUAGES.map((l) => {
                        const active = l.code === value
                        return (
                            <li key={l.code} role="option" aria-selected={active}>
                                <button
                                    type="button"
                                    data-testid={`${optionTestPrefix}-${l.code}`}
                                    onClick={() => { onChange(l.code); setOpen(false) }}
                                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-start hover:bg-raised ${active ? 'text-accent font-medium' : 'text-fg'}`}
                                >
                                    <Flag code={l.code} className="h-4 w-6" />
                                    <span className="flex-1 min-w-0 truncate" dir={l.dir}>{l.name}</span>
                                    {active && <Check size={14} className="shrink-0" />}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
        </div>
    )
}
