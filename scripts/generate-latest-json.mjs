// Génère out/latest.json, le fichier lu par les applications installées pour
// les mises à jour automatiques.
//
//   node scripts/generate-latest-json.mjs <version> [dossier] [dépôt]
//   exemple : node scripts/generate-latest-json.mjs 0.1.1 out davidharputoglu/arac
//
// Le dossier doit contenir les fichiers d'installation et leurs signatures
// (.sig) produits par « tauri build » avec createUpdaterArtifacts.

import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const rawVersion = process.argv[2]
const dir = process.argv[3] ?? 'out'
const repo = process.argv[4] ?? 'davidharputoglu/arac'
if (!rawVersion) {
    console.error('usage : node scripts/generate-latest-json.mjs <version> [dossier] [dépôt]')
    process.exit(1)
}

// Le format des mises à jour exige trois nombres (0.2 → 0.2.0).
const parts = rawVersion.replace(/^v/, '').split('.')
const version = [parts[0] || '0', parts[1] || '0', parts[2] || '0'].join('.')

const base = `https://github.com/${repo}/releases/download/v${rawVersion}/`
const assets = {
    'windows-x86_64': `Arac_${rawVersion}_windows_x64-setup.exe`,
    'windows-aarch64': `Arac_${rawVersion}_windows_arm64-setup.exe`,
    'linux-x86_64': `Arac_${rawVersion}_linux_x86_64.AppImage`,
    'linux-aarch64': `Arac_${rawVersion}_linux_aarch64.AppImage`,
    'linux-armv7': `Arac_${rawVersion}_linux_armhf.AppImage`,
}

const platforms = {}
for (const [platform, asset] of Object.entries(assets)) {
    const file = join(dir, asset)
    const sig = `${file}.sig`
    if (!existsSync(file) || !existsSync(sig)) {
        console.warn(`absent (ignoré) : ${platform} → ${asset}`)
        continue
    }
    platforms[platform] = { signature: readFileSync(sig, 'utf8').trim(), url: base + asset }
}

if (!Object.keys(platforms).length) {
    console.error('aucun fichier de mise à jour trouvé dans ' + dir)
    process.exit(1)
}

const manifest = {
    version,
    notes: `Araç ${rawVersion} — https://github.com/${repo}/releases/tag/v${rawVersion}`,
    pub_date: new Date().toISOString().replace(/\.\d{3}Z$/, 'Z'),
    platforms,
}
writeFileSync(join(dir, 'latest.json'), JSON.stringify(manifest, null, 2) + '\n')
console.log(`latest.json : version ${version}, ${Object.keys(platforms).length} plateforme(s)`)
