<p align="center"><img src="src-tauri/icons/128x128.png" width="96" alt="Araç"></p>

<h1 align="center">Araç</h1>
<p align="center"><b>Convertisseur universel de fichiers</b> — Windows · Linux · Web<br>
Version 0.1 · GNU GPL v3 · <a href="LEGAL.md">Mentions légales (13 langues)</a></p>

[Français](#fr) · [English](#en) · [Türkçe](#tr)

---

<a id="fr"></a>

## Français

Araç convertit des vidéos, des sons, des images, des documents et des archives **sur votre appareil**. Aucun fichier n'est envoyé sur Internet : tout le travail se fait sur votre ordinateur (application de bureau) ou dans votre navigateur (version web).

### Ce qu'Araç sait faire

| Type de fichier | Application de bureau | Version web |
|---|---|---|
| **Vidéo** (MP4, WEBM, MKV, AVI, MOV, GIF…) | ✅ ffmpeg natif, gros fichiers acceptés | ✅ ffmpeg WebAssembly, fichiers jusqu'à 1,5 Go |
| **Son** (MP3, WAV, OGG, FLAC, AAC, M4A, OPUS…) | ✅ ffmpeg natif | ✅ ffmpeg WebAssembly, fichiers jusqu'à 1,5 Go |
| **Images** (JPG, PNG, WEBP, GIF, BMP, TIFF, ICO, SVG…) | ✅ | ✅ |
| **Images → PDF** | ✅ | ✅ |
| **Documents** (Word, Excel, PowerPoint, ODT, RTF, PDF, Markdown…) | ✅ avec LibreOffice | Markdown → HTML/TXT seulement |
| **Archives** (ZIP, 7Z, TAR, TAR.GZ/XZ/BZ2, CBZ ; lecture RAR, ISO…) | ✅ 7-Zip | ZIP, TAR, TAR.GZ, CBZ (jusqu'à 1 Go) |
| **Compresser** un fichier ou un dossier | ✅ fichier ou dossier | ✅ fichier seulement |

Formats proposés en sortie :
- vidéo → MP4, WEBM, MKV, AVI, MOV, GIF ; vidéo → son : MP3, M4A, WAV, OGG, FLAC ;
- son → MP3, WAV, OGG, FLAC, AAC, M4A, OPUS ;
- image → JPG, PNG, WEBP, GIF, BMP, TIFF, ICO ; image → PDF ;
- document texte → PDF, DOCX, DOC, ODT, RTF, TXT, HTML ;
- tableau → XLSX, XLS, ODS, CSV, PDF, HTML ; présentation → PPTX, PPT, ODP, PDF ;
- PDF → DOCX, ODT, TXT ; Markdown → HTML, TXT (et PDF, DOCX, ODT avec LibreOffice) ;
- archive → ZIP, 7Z, TAR, TAR.GZ, TAR.XZ, TAR.BZ2, CBZ ; dossier → ZIP, 7Z, TAR.GZ, TAR.XZ, TAR ;
- tout fichier peut aussi être compressé en ZIP, 7Z ou TAR.GZ.

Dans la liste « Convertir en », un format grisé n'est pas utilisable ici ; la raison est écrite à côté (« application de bureau », « LibreOffice requis », « outil manquant », « trop lourd pour le navigateur »).

### Utiliser l'application

1. **Ajoutez des fichiers** : glissez-les dans la fenêtre, ou cliquez sur la zone pour choisir des fichiers. Sur la version de bureau, vous pouvez aussi ajouter un dossier entier.
2. **Choisissez le format** de sortie pour chaque fichier dans la liste « Convertir en ». Un même fichier ne peut être ajouté qu'une fois.
3. **Aperçu** : le bouton « œil » ouvre une fenêtre d'aperçu du fichier d'origine (image, vidéo, son, PDF, texte, Markdown, HTML, CSV…). Depuis cette fenêtre, vous pouvez **télécharger** le fichier (version web) ou l'afficher dans son dossier (application de bureau). Sur la version web, après conversion, l'onglet « Converti » montre aussi un aperçu du résultat, avec son bouton de téléchargement. Les fichiers de plus de 300 Mo, les archives, les dossiers et les documents Word/Excel/PowerPoint n'ont pas d'aperçu : la fenêtre l'indique.
4. **Cliquez sur « Convertir »**. Les fichiers sont convertis l'un après l'autre. Chaque ligne montre l'avancement, puis le résultat ou l'erreur (avec un bouton « Réessayer »).
5. **Récupérez les fichiers convertis** :
   - application de bureau : ils sont enregistrés à côté des fichiers d'origine par défaut, ou toujours dans le dossier choisi dans les Paramètres. Un fichier existant n'est jamais écrasé : Araç ajoute « (1) », « (2) »… Le bouton « Afficher » ouvre le dossier ;
   - version web : le bouton « Télécharger » enregistre chaque résultat. Avec plusieurs résultats, « Tout télécharger (.zip) » les regroupe dans une archive ZIP.

Vous pouvez annuler un fichier ou tout annuler pendant la conversion. « Tout retirer » vide la liste.

### Langues et thèmes

- **13 langues** : français, anglais, espagnol, portugais, italien, turc, azéri, ouzbek, kazakh, turkmène, kirghiz, tatar et ouïghour (de droite à gauche). Chaque langue a son drapeau dans le menu de l'en-tête et dans les Paramètres. La langue choisie est retenue au prochain lancement.
- **12 thèmes intégrés** : Turquoise (par défaut), Noir, Sombre, Clair, Aigue-marine, Émeraude, Ambre, Rubis, Violet, Océan, Forêt et Sable.
- **Thèmes personnels** : dans les Paramètres, « Personnaliser » crée un thème à partir du thème actif. On règle chaque couleur, Araç signale les contrastes trop faibles, puis on enregistre. Un thème personnel peut être modifié, exporté en fichier `.arac-theme.json`, importé ou supprimé. Les thèmes personnels et tous les réglages restent sur votre appareil.

### Installer

Les fichiers sont sur la page [Releases](https://github.com/davidharputoglu/arac/releases/latest).

#### Windows (10 et 11, x64 ou ARM64)

Téléchargez `Arac_0.1_windows_x64-setup.exe` (ou `_arm64-setup.exe`) et lancez-le. L'installateur demande :
1. la langue ;
2. le dossier d'installation ;
3. s'il faut aussi **convertir des documents** — si vous répondez « Oui », il installe LibreOffice, inclus dans l'installateur (rien à télécharger).

Araç et ses outils (ffmpeg, 7-Zip, LibreOffice au choix) sont alors installés pour votre utilisateur.

#### Linux (x86_64, ARM64, ARM 32 bits)

Le plus simple, en une seule ligne (installe la dernière version publiée) :
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash
```
Le script pose les mêmes questions que ci-dessous (langue, licence, format, LibreOffice). Pour répondre sans question, ajoutez les options après `bash -s --`, par exemple :
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash -s -- --lang fr --docs yes --accept
```
Vous pouvez aussi télécharger `Arac_0.1_install.sh` depuis la page Releases et lancer :
```bash
bash Arac_0.1_install.sh
```
Le script reconnaît la distribution et le processeur. Il demande la langue, fait accepter la licence, puis propose le format :
- Debian, Ubuntu, Mint… → paquet **.deb**, **AppImage** ou **code source** ;
- Fedora, openSUSE, RHEL… → paquet **.rpm**, **AppImage** ou **code source** ;
- autres distributions → **AppImage** ou **code source**.

Le **code source** télécharge l'archive du code, installe les outils de compilation (Node.js, Rust, bibliothèques Tauri), compile Araç sur l'ordinateur puis l'installe comme une AppImage. Cela prend plusieurs minutes.

Il demande aussi le dossier de l'AppImage et s'il faut installer LibreOffice pour les documents.
Options sans question : `--lang fr|en|…`, `--format deb|rpm|appimage|source`, `--dir DOSSIER`, `--docs yes|no`, `--accept`.
Si les fichiers `.deb`, `.rpm` ou `.AppImage` sont à côté du script, il les utilise sans rien télécharger. Ces fichiers peuvent aussi être installés directement.

#### Version web, seule ou intégrée dans une page

1. Décompressez `Arac_0.1_web.zip` sur votre hébergement, par exemple dans `https://votre-site.fr/arac/`. La page s'ouvre alors à cette adresse.
2. Pour l'intégrer dans une page existante, collez à l'endroit voulu :
```html
<div id="arac"></div>
<script src="https://votre-site.fr/arac/embed.js" data-target="#arac" defer></script>
```
Options du script (attributs `data-…`) :
- `data-target` : sélecteur de l'élément qui reçoit Araç (sinon, juste après le script) ;
- `data-lang` : langue imposée (`fr`, `en`, `es`, `pt`, `it`, `tr`, `az`, `uz`, `kk`, `tk`, `ky`, `tt`, `ug`) ;
- `data-theme` : thème imposé (`turquoise`, `noir`, `sombre`, `clair`, `aigue-marine`, `emeraude`, `ambre`, `rubis`, `violet`, `ocean`, `foret`, `sable`) ;
- `data-height` : hauteur minimale en pixels (640 par défaut). La hauteur s'adapte ensuite au contenu.

Tout se passe dans le navigateur du visiteur : aucun fichier n'est envoyé au serveur. La version web lit aussi `?lang=` et `?theme=` dans l'adresse de la page.

### Mises à jour automatiques et silencieuses

Dans l'application de bureau (Windows et Linux), Araç se met à jour seul :
- au démarrage (10 secondes après l'ouverture) puis toutes les 6 heures, il lit le fichier `latest.json` de la dernière publication GitHub ;
- si une version plus récente existe, il la télécharge, vérifie sa signature, l'installe sans fenêtre et redémarre. Rien n'est demandé à l'utilisateur ;
- il ne coupe jamais une conversion : si des fichiers sont en cours, l'installation attend que la file soit vide ;
- sous Windows, l'application se ferme pendant l'installation silencieuse ; la nouvelle version s'utilise au prochain lancement ; sous Linux, cela fonctionne avec l'AppImage (les paquets .deb et .rpm dépendent des droits système ; en cas d'échec, Araç réessaie plus tard sans message) ;
- la version web se met à jour quand vous remplacez les fichiers sur votre hébergement ;
- les versions déjà installées avant l'arrivée de cette fonction ne se mettent pas à jour seules : réinstallez-les une fois à la main.

Pour publier une mise à jour (côté auteur) :
1. Augmentez le numéro de version : `package.json`, `src-tauri/Cargo.toml` et `src-tauri/tauri.conf.json` (trois nombres, par exemple `0.2.0`) ; pour l'affichage : `src/version.ts` et `src-tauri/windows/hooks.nsh` (par exemple `0.2`).
2. La clé privée de signature a été créée dans `src-tauri/.arac-updater.key` (non versionnée). Copiez son contenu dans GitHub : Settings → Secrets and variables → Actions → New repository secret, nom `TAURI_SIGNING_PRIVATE_KEY`. Si la clé a un mot de passe, ajoutez aussi `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. Sans cette clé, la fabrication des installateurs échoue. Si vous perdez la clé, les applications installées ne pourront plus se mettre à jour.
3. Poussez l'étiquette `v0.2` (ou lancez le workflow « Installateurs »). Le workflow fabrique les installateurs, leurs signatures `.sig` et `latest.json`, puis crée la publication en brouillon. **Publiez la publication** : c'est seulement après publication que les applications la voient.

La clé publique correspondante est dans `src-tauri/tauri.conf.json` (`plugins.updater.pubkey`). Ne la changez pas sans régénérer la clé privée.

### Construire depuis le code source

Prérequis : [Node.js 20 ou plus](https://nodejs.org), [Rust](https://rustup.rs) et, sous Linux, les [dépendances de Tauri](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run dev              # interface dans le navigateur : http://localhost:1420
npm run tauri dev        # application de bureau en développement
npm run build            # application de bureau → dist/
npm run build:web        # version web → dist-web/
```
En développement, l'application de bureau utilise ffmpeg, 7-Zip et LibreOffice du système s'ils existent.

Installateurs :
```powershell
# Windows (PowerShell)
powershell -ExecutionPolicy Bypass -File scripts\prepare-windows.ps1
npx tauri build --bundles nsis --config src-tauri/release-windows.json
```
```bash
# Linux
scripts/ci-build-linux.sh x86_64     # ou aarch64 / armhf → dossier out/
```
Sur GitHub, l'étiquette `v0.1` lance `.github/workflows/release.yml`, qui fabrique **tous** les fichiers (Windows x64/ARM64, Linux x86_64/ARM64/armhf, version web, script d'installation, code source) dans une publication en brouillon.

Tests :
```bash
cargo test --manifest-path src-tauri/Cargo.toml      # conversions réelles (ffmpeg, 7-Zip, LibreOffice)
npm run build:web && npm test                        # version web de bout en bout (Playwright)
node tests/run-desktop-tests.mjs                     # application de bureau réelle (tauri-driver, Linux)
```

La **version affichée** (« 0.1 ») est définie dans `src/version.ts` et `src-tauri/windows/hooks.nsh` ; `package.json`, `Cargo.toml` et `tauri.conf.json` portent `0.1.0` (format imposé par ces outils).

### Organisation du projet

| Dossier | Contenu |
|---|---|
| `src/` | Interface (React, TypeScript, Tailwind) |
| `src/formats/catalog.ts` | Quelles conversions sont proposées, et par quel moteur |
| `src/engines/` | Moteurs : bureau (appels Rust) et web (ffmpeg.wasm, canvas, pdf-lib, fflate, marked) |
| `src/i18n/locales/` | Les 13 langues (le français est la référence) |
| `src/components/` | Éléments d'interface : liste des fichiers, aperçu, drapeaux, paramètres, thèmes, aide, mentions légales |
| `src-tauri/src/` | Partie bureau (Rust) : ffmpeg, 7-Zip, LibreOffice, annulation, noms de fichiers |
| `src-tauri/windows/` | Installateur Windows : question LibreOffice, langues, page de licence |
| `scripts/` | Préparation des outils, script d'installation Linux, textes légaux générés |
| `tests/` | Tests de bout en bout (web et bureau) et fichiers d'essai |

`LEGAL.md`, `THIRD-PARTY-NOTICES.md`, `scripts/install.sh` et la page de licence de l'installateur sont **générés** à partir des traductions :
```bash
node --experimental-strip-types scripts/generate-legal.mts
```

### Licence

Araç est un logiciel libre sous **GNU GPL v3 ou ultérieure** ([LICENSE](LICENSE)). Il est fourni sans aucune garantie : voir [LEGAL.md](LEGAL.md). Logiciels tiers : [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Créé par **David HARPUTOGLU**, aidé par IA — contact : kasparof57@gmail.com

---

<a id="en"></a>

## English

Araç converts videos, sounds, images, documents and archives **on your device**. No file is sent over the Internet: all work happens on your computer (desktop app) or in your browser (web version).

### What Araç can do

| File type | Desktop app | Web version |
|---|---|---|
| **Video** (MP4, WEBM, MKV, AVI, MOV, GIF…) | ✅ native ffmpeg, large files accepted | ✅ ffmpeg WebAssembly, files up to 1.5 GB |
| **Audio** (MP3, WAV, OGG, FLAC, AAC, M4A, OPUS…) | ✅ native ffmpeg | ✅ ffmpeg WebAssembly, files up to 1.5 GB |
| **Images** (JPG, PNG, WEBP, GIF, BMP, TIFF, ICO, SVG…) | ✅ | ✅ |
| **Images → PDF** | ✅ | ✅ |
| **Documents** (Word, Excel, PowerPoint, ODT, RTF, PDF, Markdown…) | ✅ with LibreOffice | Markdown → HTML/TXT only |
| **Archives** (ZIP, 7Z, TAR, TAR.GZ/XZ/BZ2, CBZ; read RAR, ISO…) | ✅ 7-Zip | ZIP, TAR, TAR.GZ, CBZ (up to 1 GB) |
| **Compress** a file or folder | ✅ file or folder | ✅ file only |

Output formats offered:
- video → MP4, WEBM, MKV, AVI, MOV, GIF; video → audio: MP3, M4A, WAV, OGG, FLAC;
- audio → MP3, WAV, OGG, FLAC, AAC, M4A, OPUS;
- image → JPG, PNG, WEBP, GIF, BMP, TIFF, ICO; image → PDF;
- text document → PDF, DOCX, DOC, ODT, RTF, TXT, HTML;
- spreadsheet → XLSX, XLS, ODS, CSV, PDF, HTML; presentation → PPTX, PPT, ODP, PDF;
- PDF → DOCX, ODT, TXT; Markdown → HTML, TXT (and PDF, DOCX, ODT with LibreOffice);
- archive → ZIP, 7Z, TAR, TAR.GZ, TAR.XZ, TAR.BZ2, CBZ; folder → ZIP, 7Z, TAR.GZ, TAR.XZ, TAR;
- any file can also be compressed to ZIP, 7Z or TAR.GZ.

In the “Convert to” list, a greyed-out format cannot be used here; the reason is written next to it (“desktop app”, “LibreOffice required”, “tool missing”, “too large for the browser”).

### Using the app

1. **Add files**: drag them into the window, or click the drop area to choose files. In the desktop app you can also add a whole folder.
2. **Choose the output format** for each file in the “Convert to” list. The same file can only be added once.
3. **Preview**: the eye button opens a preview of the original file (image, video, audio, PDF, text, Markdown, HTML, CSV…). From this window you can **download** the file (web version) or show it in its folder (desktop app). In the web version, after conversion, the “Converted” tab also shows a preview of the result, with its download button. Files over 300 MB, archives, folders and Word/Excel/PowerPoint documents have no preview: the window says so.
4. **Click “Convert”**. Files are converted one after the other. Each row shows progress, then the result or the error (with a “Retry” button).
5. **Get the converted files**:
   - desktop app: they are saved next to the original files by default, or always in the folder chosen in Settings. An existing file is never overwritten: Araç adds “(1)”, “(2)”… The “Show” button opens the folder;
   - web version: the “Download” button saves each result. With several results, “Download all (.zip)” packs them into one ZIP archive.

You can cancel one file or cancel all during conversion. “Remove all” empties the list.

### Languages and themes

- **13 languages**: French, English, Spanish, Portuguese, Italian, Turkish, Azerbaijani, Uzbek, Kazakh, Turkmen, Kyrgyz, Tatar and Uyghur (right to left). Each language has its flag in the header menu and in Settings. The chosen language is kept for the next start.
- **12 built-in themes**: Turquoise (default), Noir, Sombre, Clair, Aigue-marine, Émeraude, Ambre, Rubis, Violet, Océan, Forêt and Sable.
- **Custom themes**: in Settings, “Customize” creates a theme from the active one. You set each colour; Araç warns about low contrast, then you save. A custom theme can be edited, exported as a `.arac-theme.json` file, imported or deleted. Custom themes and all settings stay on your device.

### Install

The files are on the [Releases](https://github.com/davidharputoglu/arac/releases/latest) page.

#### Windows (10 and 11, x64 or ARM64)

Download `Arac_0.1_windows_x64-setup.exe` (or `_arm64-setup.exe`) and run it. The installer asks:
1. the language;
2. the install folder;
3. whether you also want to **convert documents** — if you answer “Yes”, it installs LibreOffice, included in the installer (nothing to download).

Araç and its tools (ffmpeg, 7-Zip, LibreOffice if chosen) are then installed for your user.

#### Linux (x86_64, ARM64, ARM 32-bit)

The simplest way, in one line (installs the latest published version):
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash
```
The script asks the same questions as below (language, licence, format, LibreOffice). To answer without questions, add the options after `bash -s --`, for example:
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash -s -- --lang en --docs yes --accept
```
You can also download `Arac_0.1_install.sh` from the Releases page and run:
```bash
bash Arac_0.1_install.sh
```
The script detects your distribution and processor. It asks for the language, asks you to accept the licence, then offers the format:
- Debian, Ubuntu, Mint… → **.deb** package, **AppImage** or **source code**;
- Fedora, openSUSE, RHEL… → **.rpm** package, **AppImage** or **source code**;
- other distributions → **AppImage** or **source code**.

**Source code** downloads the source archive, installs the build tools (Node.js, Rust, Tauri libraries), builds Araç on the computer, then installs it like an AppImage. This takes several minutes.

It also asks for the AppImage folder and whether to install LibreOffice for documents.
Options without questions: `--lang fr|en|…`, `--format deb|rpm|appimage|source`, `--dir FOLDER`, `--docs yes|no`, `--accept`.
If the `.deb`, `.rpm` or `.AppImage` files are next to the script, it uses them without downloading anything. These files can also be installed directly.

#### Web version, alone or embedded in a page

1. Unzip `Arac_0.1_web.zip` on your hosting, for example at `https://your-site.com/arac/`. The page then opens at that address.
2. To embed it in an existing page, paste this where you want it:
```html
<div id="arac"></div>
<script src="https://your-site.com/arac/embed.js" data-target="#arac" defer></script>
```
Script options (`data-…` attributes):
- `data-target`: selector of the element that receives Araç (otherwise, right after the script);
- `data-lang`: forced language (`fr`, `en`, `es`, `pt`, `it`, `tr`, `az`, `uz`, `kk`, `tk`, `ky`, `tt`, `ug`);
- `data-theme`: forced theme (`turquoise`, `noir`, `sombre`, `clair`, `aigue-marine`, `emeraude`, `ambre`, `rubis`, `violet`, `ocean`, `foret`, `sable`);
- `data-height`: minimum height in pixels (default 640). The height then follows the content.

Everything happens in the visitor's browser: no file is sent to the server. The web version also reads `?lang=` and `?theme=` in the page address.

### Automatic silent updates

In the desktop app (Windows and Linux), Araç updates itself:
- at start (10 seconds after opening) and then every 6 hours, it reads the `latest.json` file of the latest GitHub release;
- if a newer version exists, it downloads it, checks its signature, installs it with no window, and restarts. The user is not asked anything;
- it never cuts a conversion: if files are being converted, installation waits until the list is idle;
- on Windows, the app closes during the silent install; the new version is used at the next start; on Linux, this works with the AppImage (the .deb and .rpm packages depend on system rights; on failure, Araç tries again later with no message);
- the web version updates when you replace the files on your hosting;
- versions installed before this feature do not update themselves: reinstall them once by hand.

To publish an update (author side):
1. Raise the version number: `package.json`, `src-tauri/Cargo.toml` and `src-tauri/tauri.conf.json` (three numbers, for example `0.2.0`); for the display: `src/version.ts` and `src-tauri/windows/hooks.nsh` (for example `0.2`).
2. The private signing key was created at `src-tauri/.arac-updater.key` (not versioned). Copy its content to GitHub: Settings → Secrets and variables → Actions → New repository secret, name `TAURI_SIGNING_PRIVATE_KEY`. If the key has a password, also add `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. Without this key, building the installers fails. If you lose the key, installed apps can no longer update.
3. Push the `v0.2` tag (or run the “Installateurs” workflow). The workflow builds the installers, their `.sig` signatures and `latest.json`, then creates the release as a draft. **Publish the release**: apps only see it after it is published.

The matching public key is in `src-tauri/tauri.conf.json` (`plugins.updater.pubkey`). Do not change it without generating a new private key.

### Build from source

Prerequisites: [Node.js 20 or later](https://nodejs.org), [Rust](https://rustup.rs) and, on Linux, the [Tauri dependencies](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run dev              # interface in the browser: http://localhost:1420
npm run tauri dev        # desktop app in development
npm run build            # desktop app → dist/
npm run build:web        # web version → dist-web/
```
In development, the desktop app uses the system's ffmpeg, 7-Zip and LibreOffice if they exist.

Installers:
```powershell
# Windows (PowerShell)
powershell -ExecutionPolicy Bypass -File scripts\prepare-windows.ps1
npx tauri build --bundles nsis --config src-tauri/release-windows.json
```
```bash
# Linux
scripts/ci-build-linux.sh x86_64     # or aarch64 / armhf → out/ folder
```
On GitHub, the `v0.1` tag runs `.github/workflows/release.yml`, which builds **all** the files (Windows x64/ARM64, Linux x86_64/ARM64/armhf, web version, install script, source code) in a draft release.

Tests:
```bash
cargo test --manifest-path src-tauri/Cargo.toml      # real conversions (ffmpeg, 7-Zip, LibreOffice)
npm run build:web && npm test                        # web version end to end (Playwright)
node tests/run-desktop-tests.mjs                     # real desktop app (tauri-driver, Linux)
```

The **displayed version** (“0.1”) is set in `src/version.ts` and `src-tauri/windows/hooks.nsh`; `package.json`, `Cargo.toml` and `tauri.conf.json` use `0.1.0` (format required by these tools).

### Project layout

| Folder | Content |
|---|---|
| `src/` | Interface (React, TypeScript, Tailwind) |
| `src/formats/catalog.ts` | Which conversions are offered, and by which engine |
| `src/engines/` | Engines: desktop (Rust calls) and web (ffmpeg.wasm, canvas, pdf-lib, fflate, marked) |
| `src/i18n/locales/` | The 13 languages (French is the reference) |
| `src/components/` | Interface parts: file list, preview, flags, settings, themes, help, legal notices |
| `src-tauri/src/` | Desktop part (Rust): ffmpeg, 7-Zip, LibreOffice, cancel, file names |
| `src-tauri/windows/` | Windows installer: LibreOffice question, languages, licence page |
| `scripts/` | Tool preparation, Linux install script, generated legal texts |
| `tests/` | End-to-end tests (web and desktop) and sample files |

`LEGAL.md`, `THIRD-PARTY-NOTICES.md`, `scripts/install.sh` and the installer licence page are **generated** from the translations:
```bash
node --experimental-strip-types scripts/generate-legal.mts
```

### Licence

Araç is free software under **GNU GPL v3 or later** ([LICENSE](LICENSE)). It comes with no warranty: see [LEGAL.md](LEGAL.md). Third-party software: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Created by **David HARPUTOGLU**, assisted by AI — contact: kasparof57@gmail.com

---

<a id="tr"></a>

## Türkçe

Araç; videoları, sesleri, görselleri, belgeleri ve arşivleri **cihazınızda** dönüştürür. Hiçbir dosya İnternet'e gönderilmez: tüm işlem bilgisayarınızda (masaüstü uygulaması) veya tarayıcınızda (web sürümü) yapılır.

### Araç neler yapabilir?

| Dosya türü | Masaüstü uygulaması | Web sürümü |
|---|---|---|
| **Video** (MP4, WEBM, MKV, AVI, MOV, GIF…) | ✅ yerel ffmpeg, büyük dosyalar kabul edilir | ✅ ffmpeg WebAssembly, 1,5 GB'a kadar dosyalar |
| **Ses** (MP3, WAV, OGG, FLAC, AAC, M4A, OPUS…) | ✅ yerel ffmpeg | ✅ ffmpeg WebAssembly, 1,5 GB'a kadar dosyalar |
| **Görseller** (JPG, PNG, WEBP, GIF, BMP, TIFF, ICO, SVG…) | ✅ | ✅ |
| **Görseller → PDF** | ✅ | ✅ |
| **Belgeler** (Word, Excel, PowerPoint, ODT, RTF, PDF, Markdown…) | ✅ LibreOffice ile | Yalnızca Markdown → HTML/TXT |
| **Arşivler** (ZIP, 7Z, TAR, TAR.GZ/XZ/BZ2, CBZ; RAR, ISO okuma…) | ✅ 7-Zip | ZIP, TAR, TAR.GZ, CBZ (1 GB'a kadar) |
| Bir dosyayı veya klasörü **sıkıştırma** | ✅ dosya veya klasör | ✅ yalnızca dosya |

Sunulan çıktı biçimleri:
- video → MP4, WEBM, MKV, AVI, MOV, GIF; videodan ses → MP3, M4A, WAV, OGG, FLAC;
- ses → MP3, WAV, OGG, FLAC, AAC, M4A, OPUS;
- görsel → JPG, PNG, WEBP, GIF, BMP, TIFF, ICO; görsel → PDF;
- metin belgesi → PDF, DOCX, DOC, ODT, RTF, TXT, HTML;
- tablo → XLSX, XLS, ODS, CSV, PDF, HTML; sunum → PPTX, PPT, ODP, PDF;
- PDF → DOCX, ODT, TXT; Markdown → HTML, TXT (LibreOffice ile ayrıca PDF, DOCX, ODT);
- arşiv → ZIP, 7Z, TAR, TAR.GZ, TAR.XZ, TAR.BZ2, CBZ; klasör → ZIP, 7Z, TAR.GZ, TAR.XZ, TAR;
- her dosya ayrıca ZIP, 7Z veya TAR.GZ olarak sıkıştırılabilir.

“Dönüştürme hedefi” listesinde gri görünen biçim burada kullanılamaz; nedeni yanında yazar (“masaüstü uygulaması”, “LibreOffice gerekli”, “araç eksik”, “tarayıcı için çok büyük”).

### Uygulamayı kullanma

1. **Dosya ekleyin**: dosyaları pencereye sürükleyin ya da dosya seçmek için alana tıklayın. Masaüstü uygulamasında bütün bir klasörü de ekleyebilirsiniz.
2. **Her dosya için çıktı biçimini seçin** (“Hedef biçim” listesi). Aynı dosya yalnızca bir kez eklenebilir.
3. **Önizleme**: göz düğmesi asıl dosyanın önizlemesini açar (görsel, video, ses, PDF, metin, Markdown, HTML, CSV…). Bu pencereden dosyayı **indirebilirsiniz** (web sürümü) veya klasöründe gösterebilirsiniz (masaüstü uygulaması). Web sürümünde dönüştürmeden sonra “Dönüştürülen” sekmesi sonucun önizlemesini ve indirme düğmesini de gösterir. 300 MB'tan büyük dosyaların, arşivlerin, klasörlerin ve Word/Excel/PowerPoint belgelerinin önizlemesi yoktur: pencere bunu belirtir.
4. **“Dönüştür”e tıklayın**. Dosyalar sırayla dönüştürülür. Her satır ilerlemeyi, ardından sonucu veya hatayı (“Yeniden dene” düğmesiyle) gösterir.
5. **Dönüştürülen dosyaları alın**:
   - masaüstü uygulaması: varsayılan olarak asıl dosyaların yanına kaydedilir; ya da Ayarlar'da seçilen klasöre her zaman kaydedilir. Var olan bir dosyanın üzerine asla yazılmaz: Araç “(1)”, “(2)”… ekler. “Göster” düğmesi klasörü açar;
   - web sürümü: “İndir” düğmesi her sonucu kaydeder. Birden çok sonuç varsa “Tümünü indir (.zip)” hepsini tek bir ZIP arşivinde birleştirir.

Dönüştürme sırasında bir dosyayı veya tümünü iptal edebilirsiniz. “Tümünü kaldır” listeyi boşaltır.

### Diller ve temalar

- **13 dil**: Fransızca, İngilizce, İspanyolca, Portekizce, İtalyanca, Türkçe, Azerbaycan dili, Özbekçe, Kazakça, Türkmence, Kırgızca, Tatarca ve Uygurca (sağdan sola). Her dilin bayrağı üst çubuktaki menüde ve Ayarlar'da bulunur. Seçilen dil sonraki açılışta korunur.
- **12 yerleşik tema**: Turkuaz (varsayılan), Siyah, Koyu, Açık, Akuamarin, Zümrüt, Kehribar, Yakut, Mor, Okyanus, Orman ve Kum.
- **Kişisel temalar**: Ayarlar'da “Özelleştir” etkin temadan yeni bir tema oluşturur. Her rengi siz ayarlarsınız; Araç düşük kontrastı uyarır, sonra kaydedersiniz. Kişisel bir tema düzenlenebilir, `.arac-theme.json` dosyası olarak dışa aktarılabilir, içe aktarılabilir veya silinebilir. Kişisel temalar ve tüm ayarlar cihazınızda kalır.

### Kurulum

Dosyalar [Releases](https://github.com/davidharputoglu/arac/releases/latest) sayfasındadır.

#### Windows (10 ve 11, x64 veya ARM64)

`Arac_0.1_windows_x64-setup.exe` (veya `_arm64-setup.exe`) dosyasını indirip çalıştırın. Yükleyici şunları sorar:
1. dili;
2. kurulum klasörünü;
3. **belgeleri de dönüştürmek** isteyip istemediğinizi — “Evet” derseniz yükleyicinin içinde bulunan LibreOffice kurulur (indirilecek bir şey yoktur).

Araç ve araçları (ffmpeg, 7-Zip, seçtiyseniz LibreOffice) kullanıcınız için kurulur.

#### Linux (x86_64, ARM64, 32 bit ARM)

En kolay yol, tek satırda (yayımlanan son sürümü kurar):
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash
```
Betik aşağıdaki soruların aynısını sorar (dil, lisans, biçim, LibreOffice). Sorusuz yanıtlamak için seçenekleri `bash -s --` arkasına ekleyin, örneğin:
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash -s -- --lang tr --docs yes --accept
```
`Arac_0.1_install.sh` dosyasını Releases sayfasından indirip şunu da çalıştırabilirsiniz:
```bash
bash Arac_0.1_install.sh
```
Betik dağıtımınızı ve işlemcinizi tanır. Dili sorar, lisansı kabul ettirir, ardından biçimi önerir:
- Debian, Ubuntu, Mint… → **.deb** paketi, **AppImage** veya **kaynak kodu**;
- Fedora, openSUSE, RHEL… → **.rpm** paketi, **AppImage** veya **kaynak kodu**;
- diğer dağıtımlar → **AppImage** veya **kaynak kodu**.

**Kaynak kodu** seçeneği kaynak arşivini indirir, derleme araçlarını (Node.js, Rust, Tauri kitaplıkları) kurar, Araç'ı bilgisayarda derler ve AppImage gibi kurar. Bu işlem birkaç dakika sürer.

Ayrıca AppImage klasörünü ve belgeler için LibreOffice kurulup kurulmayacağını sorar.
Sorusuz seçenekler: `--lang fr|en|…`, `--format deb|rpm|appimage|source`, `--dir KLASÖR`, `--docs yes|no`, `--accept`.
`.deb`, `.rpm` veya `.AppImage` dosyaları betiğin yanındaysa hiçbir şey indirmeden onları kullanır. Bu dosyalar doğrudan da kurulabilir.

#### Web sürümü, tek başına veya bir sayfaya gömülü

1. `Arac_0.1_web.zip` dosyasını barındırma alanınıza açın, örneğin `https://siteniz.com/arac/` adresine. Sayfa bu adreste açılır.
2. Var olan bir sayfaya gömmek için istediğiniz yere şunu yapıştırın:
```html
<div id="arac"></div>
<script src="https://siteniz.com/arac/embed.js" data-target="#arac" defer></script>
```
Betik seçenekleri (`data-…` öznitelikleri):
- `data-target`: Araç'ı alacak öğenin seçicisi (yoksa betiğin hemen ardına gelir);
- `data-lang`: zorunlu dil (`fr`, `en`, `es`, `pt`, `it`, `tr`, `az`, `uz`, `kk`, `tk`, `ky`, `tt`, `ug`);
- `data-theme`: zorunlu tema (`turquoise`, `noir`, `sombre`, `clair`, `aigue-marine`, `emeraude`, `ambre`, `rubis`, `violet`, `ocean`, `foret`, `sable`);
- `data-height`: piksel cinsinden en az yükseklik (varsayılan 640). Yükseklik sonra içeriğe uyar.

Her şey ziyaretçinin tarayıcısında olur: sunucuya hiçbir dosya gönderilmez. Web sürümü sayfa adresindeki `?lang=` ve `?theme=` değerlerini de okur.

### Otomatik ve sessiz güncellemeler

Masaüstü uygulamasında (Windows ve Linux) Araç kendini günceller:
- açılıştan 10 saniye sonra ve ardından her 6 saatte bir GitHub'daki son sürümün `latest.json` dosyasını okur;
- daha yeni bir sürüm varsa indirir, imzasını doğrular, pencere göstermeden kurar ve yeniden başlar. Kullanıcıya hiçbir şey sorulmaz;
- süren bir dönüştürmeyi asla kesmez: dosyalar dönüştürülüyorsa kurulum listenin boşalmasını bekler;
- Windows'ta uygulama sessiz kurulum sırasında kapanır; yeni sürüm bir sonraki açılışta kullanılır; Linux'ta bu AppImage ile çalışır (.deb ve .rpm paketleri sistem yetkilerine bağlıdır; hata olursa Araç daha sonra sessizce yeniden dener);
- web sürümü, dosyaları barındırma alanınızda değiştirdiğinizde güncellenir;
- bu özellikten önce kurulmuş sürümler kendini güncellemez: bir kez elle yeniden kurun.

Güncelleme yayımlamak için (geliştirici tarafı):
1. Sürüm numarasını artırın: `package.json`, `src-tauri/Cargo.toml` ve `src-tauri/tauri.conf.json` (üç sayı, örneğin `0.2.0`); görünen sürüm için `src/version.ts` ve `src-tauri/windows/hooks.nsh` (örneğin `0.2`).
2. İmza için özel anahtar `src-tauri/.arac-updater.key` dosyasında oluşturuldu (sürüm kontrolüne eklenmez). İçeriğini GitHub'a kopyalayın: Settings → Secrets and variables → Actions → New repository secret, ad `TAURI_SIGNING_PRIVATE_KEY`. Anahtarın parolası varsa `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` değerini de ekleyin. Bu anahtar olmadan yükleyiciler derlenemez. Anahtarı kaybederseniz kurulu uygulamalar artık güncellenemez.
3. `v0.2` etiketini gönderin (ya da “Installateurs” iş akışını çalıştırın). İş akışı yükleyicileri, `.sig` imzalarını ve `latest.json` dosyasını üretir, sonra sürümü taslak olarak oluşturur. **Sürümü yayımlayın**: uygulamalar onu ancak yayımlandıktan sonra görür.

Eşleşen açık anahtar `src-tauri/tauri.conf.json` dosyasındadır (`plugins.updater.pubkey`). Yeni özel anahtar üretmeden onu değiştirmeyin.

### Kaynak koddan derleme

Gereksinimler: [Node.js 20 veya üstü](https://nodejs.org), [Rust](https://rustup.rs) ve Linux'ta [Tauri bağımlılıkları](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run dev              # tarayıcıda arayüz: http://localhost:1420
npm run tauri dev        # geliştirme için masaüstü uygulaması
npm run build            # masaüstü uygulaması → dist/
npm run build:web        # web sürümü → dist-web/
```
Geliştirmede masaüstü uygulaması, sistemde varsa ffmpeg, 7-Zip ve LibreOffice'i kullanır.

Yükleyiciler:
```powershell
# Windows (PowerShell)
powershell -ExecutionPolicy Bypass -File scripts\prepare-windows.ps1
npx tauri build --bundles nsis --config src-tauri/release-windows.json
```
```bash
# Linux
scripts/ci-build-linux.sh x86_64     # veya aarch64 / armhf → out/ klasörü
```
GitHub'da `v0.1` etiketi `.github/workflows/release.yml` iş akışını başlatır; bu iş akışı **tüm** dosyaları (Windows x64/ARM64, Linux x86_64/ARM64/armhf, web sürümü, kurulum betiği, kaynak kodu) taslak bir sürümde üretir.

Testler:
```bash
cargo test --manifest-path src-tauri/Cargo.toml      # gerçek dönüştürmeler (ffmpeg, 7-Zip, LibreOffice)
npm run build:web && npm test                        # web sürümü uçtan uca (Playwright)
node tests/run-desktop-tests.mjs                     # gerçek masaüstü uygulaması (tauri-driver, Linux)
```

**Görünen sürüm** (“0.1”) `src/version.ts` ve `src-tauri/windows/hooks.nsh` dosyalarında tanımlıdır; `package.json`, `Cargo.toml` ve `tauri.conf.json` ise `0.1.0` yazar (bu araçların zorunlu biçimi).

### Proje düzeni

| Klasör | İçerik |
|---|---|
| `src/` | Arayüz (React, TypeScript, Tailwind) |
| `src/formats/catalog.ts` | Hangi dönüştürmelerin sunulduğu ve hangi motorla yapıldığı |
| `src/engines/` | Motorlar: masaüstü (Rust çağrıları) ve web (ffmpeg.wasm, canvas, pdf-lib, fflate, marked) |
| `src/i18n/locales/` | 13 dil (Fransızca başvuru dilidir) |
| `src/components/` | Arayüz parçaları: dosya listesi, önizleme, bayraklar, ayarlar, temalar, yardım, yasal bilgiler |
| `src-tauri/src/` | Masaüstü bölümü (Rust): ffmpeg, 7-Zip, LibreOffice, iptal, dosya adları |
| `src-tauri/windows/` | Windows yükleyicisi: LibreOffice sorusu, diller, lisans sayfası |
| `scripts/` | Araçların hazırlanması, Linux kurulum betiği, üretilen yasal metinler |
| `tests/` | Uçtan uca testler (web ve masaüstü) ile deneme dosyaları |

`LEGAL.md`, `THIRD-PARTY-NOTICES.md`, `scripts/install.sh` ve yükleyicinin lisans sayfası çevirilerden **üretilir**:
```bash
node --experimental-strip-types scripts/generate-legal.mts
```

### Lisans

Araç, **GNU GPL v3 veya sonrası** altında özgür bir yazılımdır ([LICENSE](LICENSE)). Hiçbir garanti verilmez: bkz. [LEGAL.md](LEGAL.md). Üçüncü taraf yazılımlar: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

**David HARPUTOGLU** tarafından, yapay zekâ desteğiyle oluşturuldu — iletişim: kasparof57@gmail.com
