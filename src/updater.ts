// Mises à jour automatiques et silencieuses (application de bureau uniquement).
// L'application vérifie au démarrage puis toutes les 6 heures si une version
// plus récente est publiée sur GitHub. Si oui, elle télécharge, installe et
// redémarre sans rien demander. Une conversion en cours n'est jamais coupée :
// l'installation attend que la file soit vide.

import { isDesktop } from './engines/desktop'

const FIRST_CHECK_MS = 10_000
const CHECK_EVERY_MS = 6 * 60 * 60 * 1000
const BUSY_RETRY_MS = 15_000

/** Retourne une fonction pour arrêter la surveillance. */
export function startAutoUpdate(isBusy: () => boolean): () => void {
    if (!isDesktop || import.meta.env.DEV) return () => {}

    let stopped = false
    let working = false
    let timer: number | undefined

    const schedule = (ms: number) => {
        if (stopped) return
        window.clearTimeout(timer)
        timer = window.setTimeout(() => void run(), ms)
    }

    const run = async () => {
        if (stopped || working) return
        if (isBusy()) { schedule(BUSY_RETRY_MS); return }
        working = true
        try {
            const [{ check }, { relaunch }] = await Promise.all([
                import('@tauri-apps/plugin-updater'),
                import('@tauri-apps/plugin-process'),
            ])
            const update = await check()
            if (stopped) return
            if (!update) { schedule(CHECK_EVERY_MS); return }
            // Ne pas interrompre une conversion qui aurait commencé entre-temps.
            if (isBusy()) { schedule(BUSY_RETRY_MS); return }
            await update.downloadAndInstall()
            if (stopped) return
            await relaunch()
        } catch {
            // Silencieux : pas de message. On réessaiera plus tard.
            schedule(CHECK_EVERY_MS)
        } finally {
            working = false
        }
    }

    schedule(FIRST_CHECK_MS)
    return () => {
        stopped = true
        window.clearTimeout(timer)
    }
}
