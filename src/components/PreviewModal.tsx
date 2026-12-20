import { useEffect, useState } from 'react'
import { Download, FolderOpen, LoaderCircle, TriangleAlert } from 'lucide-react'
import { Modal } from './Modal'
import { useI18n } from '../i18n'
import { extOf } from '../formats/catalog'
import { MIME } from '../engines/types'
import type { Job } from '../hooks/useJobs'
import * as desktop from '../engines/desktop'

type Kind = 'image' | 'video' | 'audio' | 'pdf' | 'text' | 'none'

/** Au-delà, l'aperçu demanderait trop de mémoire. */
const MAX_PREVIEW = 300 * 1024 * 1024
const MAX_TEXT = 200_000

const EXTRA_MIME: Record<string, string> = {
    svg: 'image/svg+xml', pdf: 'application/pdf', md: 'text/plain', markdown: 'text/plain', csv: 'text/plain',
    html: 'text/html', htm: 'text/html', txt: 'text/plain', json: 'text/plain', xml: 'text/plain', log: 'text/plain',
}
const TEXT_EXTS = new Set(['txt', 'md', 'markdown', 'csv', 'html', 'htm', 'json', 'xml', 'log', 'srt', 'vtt', 'yaml', 'yml', 'ini'])

function mimeOf(name: string): string {
    const e = extOf(name)
    return EXTRA_MIME[e] ?? MIME[e] ?? ''
}

function kindOf(name: string, isDir: boolean): Kind {
    if (isDir) return 'none'
    const e = extOf(name)
    const fam = familyOfExt(e)
    if (fam === 'image' || e === 'svg') return 'image'
    if (fam === 'video') return 'video'
    if (fam === 'audio') return 'audio'
    if (e === 'pdf') return 'pdf'
    if (TEXT_EXTS.has(e)) return 'text'
    return 'none'
}

function familyOfExt(e: string): 'video' | 'audio' | 'image' | 'none' {
    if (['mp4', 'm4v', 'webm', 'mkv', 'avi', 'mov', 'flv', 'wmv', 'mpeg', 'mpg', '3gp', 'ogv', 'ts', 'mts', 'm2ts', 'vob'].includes(e)) return 'video'
    if (['mp3', 'wav', 'ogg', 'oga', 'flac', 'aac', 'm4a', 'wma', 'opus', 'aiff', 'aif', 'amr', 'ac3'].includes(e)) return 'audio'
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp', 'tiff', 'tif', 'ico'].includes(e)) return 'image'
    return 'none'
}

interface Target {
    name: string
    size: number
    isDir: boolean
    blob?: Blob
    path?: string
}

type PreviewState =
    | { status: 'loading' }
    | { status: 'none' }
    | { status: 'toobig' }
    | { status: 'error' }
    | { status: 'ready'; kind: Kind; url?: string; text?: string }

function usePreview(target: Target | null): PreviewState {
    const [state, setState] = useState<PreviewState>({ status: 'loading' })
    const name = target?.name
    const size = target?.size
    const isDir = target?.isDir
    const blob = target?.blob
    const path = target?.path

    useEffect(() => {
        if (!target || !name) return
        const kind = kindOf(name, isDir ?? false)
        if (kind === 'none') { setState({ status: 'none' }); return }
        if ((size ?? 0) > MAX_PREVIEW) { setState({ status: 'toobig' }); return }
        let cancelled = false
        let url: string | undefined
        setState({ status: 'loading' })
        void (async () => {
            try {
                let data: Blob
                if (blob) data = blob
                else if (path) {
                    if (!desktop.isDesktop) { setState({ status: 'none' }); return }
                    const bytes = await desktop.readFile(path)
                    data = new Blob([bytes as BlobPart], { type: mimeOf(name) })
                } else { setState({ status: 'none' }); return }
                if (kind === 'text') {
                    const text = (await data.text()).slice(0, MAX_TEXT)
                    if (!cancelled) setState({ status: 'ready', kind, text })
                    return
                }
                const type = kind === 'image' && extOf(name) === 'svg' ? 'image/svg+xml' : (data.type || mimeOf(name))
                const typed = data.type === type ? data : new Blob([data], { type })
                url = URL.createObjectURL(typed)
                if (cancelled) { URL.revokeObjectURL(url); return }
                setState({ status: 'ready', kind, url })
            } catch {
                if (!cancelled) setState({ status: 'error' })
            }
        })()
        return () => {
            cancelled = true
            if (url) URL.revokeObjectURL(url)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [name, size, isDir, blob, path])

    return state
}

function Preview({ state, name }: { state: PreviewState; name: string }) {
    const { t } = useI18n()
    if (state.status === 'loading') {
        return (
            <div className="flex items-center justify-center gap-2 h-48 text-sm text-muted">
                <LoaderCircle size={16} className="animate-spin text-accent" /> {t('previewLoading')}
            </div>
        )
    }
    if (state.status === 'toobig') {
        return <p className="flex items-center justify-center gap-2 h-48 text-sm text-muted"><TriangleAlert size={16} /> {t('previewTooBig')}</p>
    }
    if (state.status === 'error') {
        return <p className="flex items-center justify-center gap-2 h-48 text-sm text-danger"><TriangleAlert size={16} /> {t('previewFailed')}</p>
    }
    if (state.status === 'none') {
        return <p className="flex items-center justify-center h-48 text-sm text-muted text-center px-4">{t('previewUnavailable')}</p>
    }
    switch (state.kind) {
        case 'image':
            return <img src={state.url} alt={name} className="max-h-[55vh] max-w-full mx-auto rounded-lg object-contain" />
        case 'video':
            return <video src={state.url} controls className="max-h-[55vh] w-full rounded-lg bg-black" />
        case 'audio':
            return <audio src={state.url} controls className="w-full" />
        case 'pdf':
            return <iframe src={state.url} title={name} className="w-full h-[55vh] rounded-lg border border-line bg-white" />
        case 'text':
            return (
                <pre className="max-h-[55vh] overflow-auto rounded-lg border border-line bg-bg/70 p-3 text-xs leading-snug text-fg whitespace-pre-wrap break-words" dir="auto">
                    {state.text}
                </pre>
            )
        default:
            return <p className="flex items-center justify-center h-48 text-sm text-muted">{t('previewUnavailable')}</p>
    }
}

interface Props {
    open: boolean
    job: Job
    onClose: () => void
    onReveal: (path: string) => void
}

export function PreviewModal({ open, job, onClose, onReveal }: Props) {
    const { t } = useI18n()
    const [tab, setTab] = useState<'original' | 'converted'>('original')

    useEffect(() => {
        if (open) setTab('original')
    }, [open, job.id])

    const out = job.status === 'done' ? job.output : undefined
    const original: Target = job.source.kind === 'file'
        ? { name: job.name, size: job.size, isDir: job.isDir, blob: job.source.file }
        : { name: job.name, size: job.size, isDir: job.isDir, path: job.source.path }
    const converted: Target | null = out
        ? out.kind === 'blob'
            ? { name: out.name, size: out.blob.size, isDir: false, blob: out.blob }
            : { name: out.name, size: out.size, isDir: false, path: out.path }
        : null

    const active = tab === 'converted' && converted ? converted : original
    const state = usePreview(open ? active : null)

    // Téléchargement direct possible dans le navigateur (fichier ou résultat en mémoire).
    const canDownload = !desktop.isDesktop && !!active.blob
    const downloadUrl = canDownload && active.blob ? URL.createObjectURL(active.blob) : null
    useEffect(() => () => { if (downloadUrl) URL.revokeObjectURL(downloadUrl) }, [downloadUrl])

    const revealPath = desktop.isDesktop ? active.path : undefined

    return (
        <Modal open={open} onClose={onClose} title={`${t('preview')} — ${job.name}`} wide>
            <div className="space-y-4" data-testid="preview-modal">
                {converted && (
                    <div className="inline-flex rounded-lg border border-line bg-raised/60 p-0.5 text-sm">
                        {(['original', 'converted'] as const).map((k) => (
                            <button
                                key={k}
                                onClick={() => setTab(k)}
                                className={`px-3 py-1.5 rounded-md transition ${tab === k ? 'bg-accent text-onaccent font-medium' : 'text-muted hover:text-fg'}`}
                                data-testid={`preview-tab-${k}`}
                            >
                                {k === 'original' ? t('previewOriginal') : t('previewConverted')}
                            </button>
                        ))}
                    </div>
                )}
                <div className="rounded-xl border border-line bg-raised/40 p-3 min-h-[12rem] flex items-center justify-center">
                    <div className="w-full">
                        <Preview state={state} name={active.name} />
                    </div>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-2">
                    {revealPath ? (
                        <button
                            onClick={() => onReveal(revealPath)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent/15 text-accent hover:bg-accent/25 font-medium text-sm"
                            data-testid="preview-reveal"
                        >
                            <FolderOpen size={16} /> {t('showInFolder')}
                        </button>
                    ) : downloadUrl ? (
                        <a
                            href={downloadUrl}
                            download={active.name}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-accent/15 text-accent hover:bg-accent/25 font-medium text-sm"
                            data-testid="preview-download"
                        >
                            <Download size={16} /> {t('download')}
                        </a>
                    ) : null}
                </div>
            </div>
        </Modal>
    )
}
