<p align="center">
  <img src="src-tauri/icons/128x128.png" width="104" alt="Araç">
</p>

<h1 align="center">Araç</h1>

<p align="center">
  <b>Universal file converter</b><br>
  Windows · Linux · Docker
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.1-2dd4bf?style=flat-square" alt="Version 0.1.1">
  <img src="https://img.shields.io/badge/license-GPL--3.0--or--later-2dd4bf?style=flat-square" alt="GNU GPL v3 or later">
  <a href="LEGAL.md"><img src="https://img.shields.io/badge/legal-13%20languages-2dd4bf?style=flat-square" alt="Legal notices"></a>
</p>

<p align="center">
  <a href="#en"><img src="docs/flags/en.svg" width="22" alt=""> <b>English</b></a>
  &nbsp;·&nbsp;
  <a href="#fr"><img src="docs/flags/fr.svg" width="22" alt=""> <b>Français</b></a>
  &nbsp;·&nbsp;
  <a href="#tr"><img src="docs/flags/tr.svg" width="22" alt=""> <b>Türkçe</b></a>
</p>

---

<a id="en"></a>

## <img src="docs/flags/en.svg" width="30" alt=""> English

Araç converts videos, sounds, images, documents and archives **on your device**. No file is sent over the Internet: everything runs on your computer (desktop app) or inside your own Docker container (web version).

### What Araç can do

| File type | Desktop app | Web version (Docker) |
|---|---|---|
| **Video** (MP4, WEBM, MKV, AVI, MOV, GIF…) | ✅ native ffmpeg, large files | ✅ ffmpeg WebAssembly, up to 1.5 GB |
| **Audio** (MP3, WAV, OGG, FLAC, AAC, M4A, OPUS…) | ✅ native ffmpeg | ✅ ffmpeg WebAssembly, up to 1.5 GB |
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

1. **Add files**: drag them into the window, or click the area to choose files. The desktop app also accepts a whole folder.
2. **Pick the output format** for each file in the “Convert to” list. The same file can only be added once.
3. **Preview**: the eye button opens a preview of the original file (image, video, audio, PDF, text, Markdown, HTML, CSV…). From this window you can **download** the file (web version) or show it in its folder (desktop app). In the web version, after conversion, the “Converted” tab also shows a preview of the result with its download button. Files over 300 MB, archives, folders and Word/Excel/PowerPoint documents have no preview: the window says so.
4. **Click “Convert”**. Files are converted one after the other. Each row shows progress, then the result or the error, with a “Retry” button.
5. **Get the converted files**:
   - desktop app: saved next to the original files by default, or always in the folder chosen in Settings. An existing file is never overwritten: Araç adds “(1)”, “(2)”… The “Show” button opens the folder;
   - web version: the “Download” button saves each result. With several results, “Download all (.zip)” packs them into one ZIP file.

You can cancel one file or cancel all during conversion. “Remove all” empties the list.

### Languages and themes

The interface speaks **13 languages**. Each one has its flag in the header menu and in Settings.

<p>
  <img src="docs/flags/en.svg" width="20" alt="English"> English ·
  <img src="docs/flags/fr.svg" width="20" alt="Français"> Français ·
  <img src="docs/flags/es.svg" width="20" alt="Español"> Español ·
  <img src="docs/flags/pt.svg" width="20" alt="Português"> Português ·
  <img src="docs/flags/it.svg" width="20" alt="Italiano"> Italiano ·
  <img src="docs/flags/tr.svg" width="20" alt="Türkçe"> Türkçe ·
  <img src="docs/flags/az.svg" width="20" alt="Azərbaycanca"> Azərbaycanca ·
  <img src="docs/flags/uz.svg" width="20" alt="Oʻzbekcha"> Oʻzbekcha ·
  <img src="docs/flags/kk.svg" width="20" alt="Қазақша"> Қазақша ·
  <img src="docs/flags/tk.svg" width="20" alt="Türkmençe"> Türkmençe ·
  <img src="docs/flags/ky.svg" width="20" alt="Кыргызча"> Кыргызча ·
  <img src="docs/flags/tt.svg" width="20" alt="Татарча"> Татарча ·
  <img src="docs/flags/ug.svg" width="20" alt="ئۇيغۇرچە"> ئۇيغۇرچە (right to left)
</p>

**12 built-in themes**: Turquoise (default), Noir, Sombre, Clair, Aigue-marine, Émeraude, Ambre, Rubis, Violet, Océan, Forêt and Sable.

**Custom themes**: in Settings, “Customize” creates a theme from the active one. You set each colour; Araç warns about low contrast, then you save. A custom theme can be edited, exported as a `.arac-theme.json` file, imported or deleted. Custom themes and all settings stay on your device.

### Install on Windows (10 and 11, x64 or ARM64)

Download `Arac_0.1.1_windows_x64-setup.exe` (or `_arm64-setup.exe`) from [Releases](https://github.com/davidharputoglu/arac/releases/latest) and run it. The installer asks:
1. the language;
2. the install folder;
3. whether you also want to **convert documents** — if you answer “Yes”, it installs LibreOffice, included in the installer (nothing to download).

Araç and its tools (ffmpeg, 7-Zip, LibreOffice if chosen) are then installed for your user.

### Install on Linux (x86_64, ARM64, ARM 32-bit)

One line, always the latest published version:
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash
```

The script detects your distribution and processor. It asks for the language, asks you to accept the licence, then offers the format:
- **Debian, Ubuntu, Mint…**: `.deb` package, **AppImage**, or **source code**;
- **Fedora, openSUSE, RHEL, Rocky…**: `.rpm` package, **AppImage**, or **source code**;
- **other distributions**: **AppImage** or **source code**.

**Source code** downloads the source archive, installs the build tools (Node.js, Rust, Tauri libraries), builds Araç on the computer, then installs it like an AppImage. This takes several minutes.
**AppImage** is installed in `~/Applications` (or the folder you choose) and added to the applications menu. It asks whether to install LibreOffice for documents.

To answer without questions, pass options after `bash -s --`:
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash -s -- --lang en --docs yes --accept
```
Options: `--lang fr|en|…`, `--format deb|rpm|appimage|source`, `--dir FOLDER` (AppImage), `--docs yes|no`, `--accept`. `ARAC_VERSION=0.1.1` picks an exact version. `install.sh` shows the help with `--help`.

You can also download `Arac_0.1.1_install.sh` from the Releases page and run `bash Arac_0.1.1_install.sh`.

### Web version with Docker (Docker Compose, Portainer, Dockge…)

The web version runs entirely in the visitor's browser inside a small Nginx container. Nothing is sent to the server.

**Docker Compose** (from the project folder), with the new command or the old `docker-compose`:
```bash
docker compose up -d --build
# or, with older versions of Docker Compose:
docker-compose up -d --build
```
Araç is then available at `http://localhost:8080` (change the port in `docker-compose.yml` if needed).

**Docker only**:
```bash
docker build -t arac-web .
docker run -d --name arac --restart unless-stopped -p 8080:80 arac-web
```

**Portainer (and Dockge, Yacht…)**:
1. Stacks → **Add stack**.
2. Name: `arac`.
3. Choose **Repository**, URL: `https://github.com/davidharputoglu/arac`, reference: `refs/heads/main`, Compose path: `docker-compose.yml`.
4. Click **Deploy the stack**.

In these tools, you can also paste the content of `docker-compose.yml` in the Web editor and deploy.
To update the web version: pull the repository again (or `git pull`) and rebuild the stack. To change the port, edit `ports` in `docker-compose.yml` (for example `"3000:80"`).

The files of the web version are served at the root of the container. The script `embed.js` is available there to show Araç inside another page:
```html
<div id="arac"></div>
<script src="https://your-server/embed.js" data-target="#arac" defer></script>
```
Script options (`data-…` attributes):
- `data-target`: selector of the element that receives Araç (otherwise, right after the script);
- `data-lang`: forced language (`fr`, `en`, `es`, `pt`, `it`, `tr`, `az`, `uz`, `kk`, `tk`, `ky`, `tt`, `ug`);
- `data-theme`: forced theme (`turquoise`, `noir`, `sombre`, `clair`, `aigue-marine`, `emeraude`, `ambre`, `rubis`, `violet`, `ocean`, `foret`, `sable`);
- `data-height`: minimum height in pixels (default 640). The height then follows the content.

The page also reads `?lang=` and `?theme=` in its address.

### Automatic silent updates (desktop app)

The desktop app updates itself:
- 10 seconds after start, then every 6 hours, it reads the `latest.json` file of the latest GitHub release;
- when a newer version exists, it downloads it, checks its signature, installs it with no window, and restarts;
- it never cuts a conversion: if files are being converted, installation waits until the list is idle;
- on Windows, the app closes during the silent install; the new version is used at the next start. On Linux, this works with the AppImage (the .deb and .rpm packages depend on system rights; on failure, Araç tries again later with no message);
- the Docker web version updates when you rebuild the stack;
- versions installed before this feature do not update themselves: reinstall them once by hand.

### Publish a new version (author)

1. Raise the version in `package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, `src-tauri/tauri.conf.json`, `src/version.ts` and `src-tauri/windows/hooks.nsh`.
2. Put the private signing key (`src-tauri/.arac-updater.key`, not versioned) in GitHub: Settings → Secrets and variables → Actions → New repository secret, name `TAURI_SIGNING_PRIVATE_KEY`. If the key has a password, also add `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. Without this key, building the installers fails. If you lose the key, installed apps can no longer update.
3. Push the tag (for example `v0.1.2`) or run the “Installateurs” workflow. It builds the installers, their `.sig` signatures and `latest.json`, then creates the release as a draft. **Publish the release**: apps only see it after publication.

The matching public key is in `src-tauri/tauri.conf.json` (`plugins.updater.pubkey`).

### Build from source

Prerequisites: [Node.js 20 or later](https://nodejs.org), [Rust](https://rustup.rs) and, on Linux, the [Tauri dependencies](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run dev              # interface in the browser: http://localhost:1420
npm run tauri dev        # desktop app in development
npm run build            # desktop app → dist/
npm run build:web        # web version → dist-web/ (used by Docker)
```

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

Tests:
```bash
cargo test --manifest-path src-tauri/Cargo.toml      # real conversions (ffmpeg, 7-Zip, LibreOffice)
npm run build:web && npm test                        # web version end to end (Playwright)
node tests/run-desktop-tests.mjs                     # real desktop app (tauri-driver, Linux)
```

### Project layout

| Folder or file | Content |
|---|---|
| `src/` | Interface (React, TypeScript, Tailwind) |
| `src/formats/catalog.ts` | Which conversions are offered, and by which engine |
| `src/engines/` | Engines: desktop (Rust calls) and web (ffmpeg.wasm, canvas, pdf-lib, fflate, marked) |
| `src/components/` | Interface parts: file list, preview, flags, settings, themes, help, legal notices |
| `src/i18n/locales/` | The 13 languages (French is the reference) |
| `src/updater.ts` | Automatic silent updates |
| `src-tauri/src/` | Desktop part (Rust): ffmpeg, 7-Zip, LibreOffice, cancel, file names |
| `src-tauri/windows/` | Windows installer: LibreOffice question, languages, licence page |
| `Dockerfile`, `docker-compose.yml`, `docker/nginx.conf` | Web version in Docker |
| `docs/flags/` | Flag images used by this README |
| `scripts/` | Tool preparation, Linux installer, updater manifest, generated legal texts |
| `tests/` | End-to-end tests (web and desktop) and sample files |

`LEGAL.md`, `THIRD-PARTY-NOTICES.md`, `scripts/install.sh`, `install.sh` and the installer licence page are **generated** from the translations:
```bash
node --experimental-strip-types scripts/generate-legal.mts
```

The updater manifest is generated by `node scripts/generate-latest-json.mjs <version> out` (done by the release workflow).

### Licence

Araç is free software under **GNU GPL v3 or later** ([LICENSE](LICENSE)). It comes with no warranty: see [LEGAL.md](LEGAL.md). Third-party software: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Created by **David HARPUTOGLU**, assisted by AI — contact: kasparof57@gmail.com

---

<a id="fr"></a>

## <img src="docs/flags/fr.svg" width="30" alt=""> Français

Araç convertit des vidéos, des sons, des images, des documents et des archives **sur votre appareil**. Aucun fichier n'est envoyé sur Internet : tout se passe sur votre ordinateur (application de bureau) ou dans votre propre conteneur Docker (version web).

### Ce qu'Araç sait faire

| Type de fichier | Application de bureau | Version web (Docker) |
|---|---|---|
| **Vidéo** (MP4, WEBM, MKV, AVI, MOV, GIF…) | ✅ ffmpeg natif, gros fichiers | ✅ ffmpeg WebAssembly, jusqu'à 1,5 Go |
| **Son** (MP3, WAV, OGG, FLAC, AAC, M4A, OPUS…) | ✅ ffmpeg natif | ✅ ffmpeg WebAssembly, jusqu'à 1,5 Go |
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

1. **Ajoutez des fichiers** : glissez-les dans la fenêtre, ou cliquez sur la zone pour choisir des fichiers. L'application de bureau accepte aussi un dossier entier.
2. **Choisissez le format** de sortie pour chaque fichier dans la liste « Convertir en ». Un même fichier ne peut être ajouté qu'une fois.
3. **Aperçu** : le bouton « œil » ouvre une fenêtre d'aperçu du fichier d'origine (image, vidéo, son, PDF, texte, Markdown, HTML, CSV…). Depuis cette fenêtre, vous pouvez **télécharger** le fichier (version web) ou l'afficher dans son dossier (application de bureau). Sur la version web, après conversion, l'onglet « Converti » montre aussi un aperçu du résultat avec son bouton de téléchargement. Les fichiers de plus de 300 Mo, les archives, les dossiers et les documents Word/Excel/PowerPoint n'ont pas d'aperçu : la fenêtre l'indique.
4. **Cliquez sur « Convertir »**. Les fichiers sont convertis l'un après l'autre. Chaque ligne montre l'avancement, puis le résultat ou l'erreur, avec un bouton « Réessayer ».
5. **Récupérez les fichiers convertis** :
   - application de bureau : enregistrés à côté des fichiers d'origine par défaut, ou toujours dans le dossier choisi dans les Paramètres. Un fichier existant n'est jamais écrasé : Araç ajoute « (1) », « (2) »… Le bouton « Afficher » ouvre le dossier ;
   - version web : le bouton « Télécharger » enregistre chaque résultat. Avec plusieurs résultats, « Tout télécharger (.zip) » les regroupe dans une archive ZIP.

Vous pouvez annuler un fichier ou tout annuler pendant la conversion. « Tout retirer » vide la liste.

### Langues et thèmes

L'interface parle **13 langues**. Chacune a son drapeau dans le menu de l'en-tête et dans les Paramètres.

<p>
  <img src="docs/flags/en.svg" width="20" alt="English"> English ·
  <img src="docs/flags/fr.svg" width="20" alt="Français"> Français ·
  <img src="docs/flags/es.svg" width="20" alt="Español"> Español ·
  <img src="docs/flags/pt.svg" width="20" alt="Português"> Português ·
  <img src="docs/flags/it.svg" width="20" alt="Italiano"> Italiano ·
  <img src="docs/flags/tr.svg" width="20" alt="Türkçe"> Türkçe ·
  <img src="docs/flags/az.svg" width="20" alt="Azərbaycanca"> Azərbaycanca ·
  <img src="docs/flags/uz.svg" width="20" alt="Oʻzbekcha"> Oʻzbekcha ·
  <img src="docs/flags/kk.svg" width="20" alt="Қазақша"> Қазақша ·
  <img src="docs/flags/tk.svg" width="20" alt="Türkmençe"> Türkmençe ·
  <img src="docs/flags/ky.svg" width="20" alt="Кыргызча"> Кыргызча ·
  <img src="docs/flags/tt.svg" width="20" alt="Татарча"> Татарча ·
  <img src="docs/flags/ug.svg" width="20" alt="ئۇيغۇرچە"> ئۇيغۇرچە (de droite à gauche)
</p>

**12 thèmes intégrés** : Turquoise (par défaut), Noir, Sombre, Clair, Aigue-marine, Émeraude, Ambre, Rubis, Violet, Océan, Forêt et Sable.

**Thèmes personnels** : dans les Paramètres, « Personnaliser » crée un thème à partir du thème actif. On règle chaque couleur, Araç signale les contrastes trop faibles, puis on enregistre. Un thème personnel peut être modifié, exporté en fichier `.arac-theme.json`, importé ou supprimé. Les thèmes personnels et tous les réglages restent sur votre appareil.

### Installer sous Windows (10 et 11, x64 ou ARM64)

Téléchargez `Arac_0.1.1_windows_x64-setup.exe` (ou `_arm64-setup.exe`) sur la page [Releases](https://github.com/davidharputoglu/arac/releases/latest) et lancez-le. L'installateur demande :
1. la langue ;
2. le dossier d'installation ;
3. s'il faut aussi **convertir des documents** — si vous répondez « Oui », il installe LibreOffice, inclus dans l'installateur (rien à télécharger).

Araç et ses outils (ffmpeg, 7-Zip, LibreOffice au choix) sont alors installés pour votre utilisateur.

### Installer sous Linux (x86_64, ARM64, ARM 32 bits)

Une seule ligne, installe toujours la dernière version publiée :
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash
```

Le script reconnaît la distribution et le processeur. Il demande la langue, fait accepter la licence, puis propose le format :
- **Debian, Ubuntu, Mint…** : paquet `.deb`, **AppImage** ou **code source** ;
- **Fedora, openSUSE, RHEL, Rocky…** : paquet `.rpm`, **AppImage** ou **code source** ;
- **autres distributions** : **AppImage** ou **code source**.

Le **code source** télécharge l'archive, installe les outils de compilation (Node.js, Rust, bibliothèques Tauri), compile Araç sur l'ordinateur puis l'installe comme une AppImage. Cela prend plusieurs minutes.
L'**AppImage** est installée dans `~/Applications` (ou le dossier choisi) et ajoutée au menu des applications. Le script demande aussi s'il faut installer LibreOffice pour les documents.

Pour répondre sans question, ajoutez les options après `bash -s --` :
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash -s -- --lang fr --docs yes --accept
```
Options : `--lang fr|en|…`, `--format deb|rpm|appimage|source`, `--dir DOSSIER` (AppImage), `--docs yes|no`, `--accept`. `ARAC_VERSION=0.1.1` choisit une version précise. `install.sh --help` affiche l'aide.

Vous pouvez aussi télécharger `Arac_0.1.1_install.sh` depuis la page Releases et lancer `bash Arac_0.1.1_install.sh`.

### Version web avec Docker (Docker Compose, Portainer, Dockge…)

La version web tourne entièrement dans le navigateur du visiteur, dans un petit conteneur Nginx. Rien n'est envoyé au serveur.

**Docker Compose** (depuis le dossier du projet), avec la nouvelle commande ou l'ancienne `docker-compose` :
```bash
docker compose up -d --build
# ou, avec les anciennes versions de Docker Compose :
docker-compose up -d --build
```
Araç est alors disponible sur `http://localhost:8080` (changez le port dans `docker-compose.yml` si besoin).

**Docker seul** :
```bash
docker build -t arac-web .
docker run -d --name arac --restart unless-stopped -p 8080:80 arac-web
```

**Portainer (et Dockge, Yacht…)** :
1. Stacks → **Add stack**.
2. Nom : `arac`.
3. Choisissez **Repository**, URL : `https://github.com/davidharputoglu/arac`, référence : `refs/heads/main`, chemin du compose : `docker-compose.yml`.
4. Cliquez sur **Deploy the stack**.

Dans ces outils, vous pouvez aussi coller le contenu de `docker-compose.yml` dans l'éditeur Web et déployer.
Pour mettre à jour la version web : récupérez à nouveau le dépôt (ou `git pull`) puis reconstruisez la pile. Pour changer le port, modifiez `ports` dans `docker-compose.yml` (par exemple `"3000:80"`).

Les fichiers de la version web sont servis à la racine du conteneur. Le script `embed.js` s'y trouve pour afficher Araç dans une autre page :
```html
<div id="arac"></div>
<script src="https://votre-serveur/embed.js" data-target="#arac" defer></script>
```
Options du script (attributs `data-…`) :
- `data-target` : sélecteur de l'élément qui reçoit Araç (sinon, juste après le script) ;
- `data-lang` : langue imposée (`fr`, `en`, `es`, `pt`, `it`, `tr`, `az`, `uz`, `kk`, `tk`, `ky`, `tt`, `ug`) ;
- `data-theme` : thème imposé (`turquoise`, `noir`, `sombre`, `clair`, `aigue-marine`, `emeraude`, `ambre`, `rubis`, `violet`, `ocean`, `foret`, `sable`) ;
- `data-height` : hauteur minimale en pixels (640 par défaut). La hauteur s'adapte ensuite au contenu.

La page lit aussi `?lang=` et `?theme=` dans son adresse.

### Mises à jour automatiques et silencieuses (application de bureau)

L'application de bureau se met à jour seule :
- 10 secondes après le démarrage, puis toutes les 6 heures, elle lit le fichier `latest.json` de la dernière publication GitHub ;
- si une version plus récente existe, elle la télécharge, vérifie sa signature, l'installe sans fenêtre et redémarre ;
- elle ne coupe jamais une conversion : si des fichiers sont en cours, l'installation attend que la file soit vide ;
- sous Windows, l'application se ferme pendant l'installation silencieuse ; la nouvelle version s'utilise au prochain lancement. Sous Linux, cela fonctionne avec l'AppImage (les paquets .deb et .rpm dépendent des droits système ; en cas d'échec, Araç réessaie plus tard sans message) ;
- la version web Docker se met à jour quand vous reconstruisez la pile ;
- les versions installées avant l'arrivée de cette fonction ne se mettent pas à jour seules : réinstallez-les une fois à la main.

### Publier une nouvelle version (côté auteur)

1. Augmentez la version dans `package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, `src-tauri/tauri.conf.json`, `src/version.ts` et `src-tauri/windows/hooks.nsh`.
2. Placez la clé privée de signature (`src-tauri/.arac-updater.key`, non versionnée) dans GitHub : Settings → Secrets and variables → Actions → New repository secret, nom `TAURI_SIGNING_PRIVATE_KEY`. Si la clé a un mot de passe, ajoutez aussi `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. Sans cette clé, la fabrication des installateurs échoue. Si vous perdez la clé, les applications installées ne pourront plus se mettre à jour.
3. Poussez l'étiquette (par exemple `v0.1.2`) ou lancez le workflow « Installateurs ». Il fabrique les installateurs, leurs signatures `.sig` et `latest.json`, puis crée la publication en brouillon. **Publiez la publication** : c'est seulement après publication que les applications la voient.

La clé publique correspondante est dans `src-tauri/tauri.conf.json` (`plugins.updater.pubkey`).

### Construire depuis le code source

Prérequis : [Node.js 20 ou plus](https://nodejs.org), [Rust](https://rustup.rs) et, sous Linux, les [dépendances de Tauri](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run dev              # interface dans le navigateur : http://localhost:1420
npm run tauri dev        # application de bureau en développement
npm run build            # application de bureau → dist/
npm run build:web        # version web → dist-web/ (utilisée par Docker)
```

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

Tests :
```bash
cargo test --manifest-path src-tauri/Cargo.toml      # conversions réelles (ffmpeg, 7-Zip, LibreOffice)
npm run build:web && npm test                        # version web de bout en bout (Playwright)
node tests/run-desktop-tests.mjs                     # application de bureau réelle (tauri-driver, Linux)
```

### Organisation du projet

| Dossier ou fichier | Contenu |
|---|---|
| `src/` | Interface (React, TypeScript, Tailwind) |
| `src/formats/catalog.ts` | Quelles conversions sont proposées, et par quel moteur |
| `src/engines/` | Moteurs : bureau (appels Rust) et web (ffmpeg.wasm, canvas, pdf-lib, fflate, marked) |
| `src/components/` | Éléments d'interface : liste des fichiers, aperçu, drapeaux, paramètres, thèmes, aide, mentions légales |
| `src/i18n/locales/` | Les 13 langues (le français est la référence) |
| `src/updater.ts` | Mises à jour automatiques et silencieuses |
| `src-tauri/src/` | Partie bureau (Rust) : ffmpeg, 7-Zip, LibreOffice, annulation, noms de fichiers |
| `src-tauri/windows/` | Installateur Windows : question LibreOffice, langues, page de licence |
| `Dockerfile`, `docker-compose.yml`, `docker/nginx.conf` | Version web dans Docker |
| `docs/flags/` | Images des drapeaux utilisées par ce README |
| `scripts/` | Préparation des outils, installateur Linux, manifeste des mises à jour, textes légaux générés |
| `tests/` | Tests de bout en bout (web et bureau) et fichiers d'essai |

`LEGAL.md`, `THIRD-PARTY-NOTICES.md`, `scripts/install.sh`, `install.sh` et la page de licence de l'installateur sont **générés** à partir des traductions :
```bash
node --experimental-strip-types scripts/generate-legal.mts
```

Le manifeste des mises à jour est généré par `node scripts/generate-latest-json.mjs <version> out` (le workflow de publication s'en charge).

### Licence

Araç est un logiciel libre sous **GNU GPL v3 ou ultérieure** ([LICENSE](LICENSE)). Il est fourni sans aucune garantie : voir [LEGAL.md](LEGAL.md). Logiciels tiers : [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Créé par **David HARPUTOGLU**, aidé par IA — contact : kasparof57@gmail.com

---

<a id="tr"></a>

## <img src="docs/flags/tr.svg" width="30" alt=""> Türkçe

Araç; videoları, sesleri, görselleri, belgeleri ve arşivleri **cihazınızda** dönüştürür. Hiçbir dosya İnternet'e gönderilmez: her şey bilgisayarınızda (masaüstü uygulaması) veya kendi Docker kapsayıcınızda (web sürümü) çalışır.

### Araç neler yapabilir?

| Dosya türü | Masaüstü uygulaması | Web sürümü (Docker) |
|---|---|---|
| **Video** (MP4, WEBM, MKV, AVI, MOV, GIF…) | ✅ yerel ffmpeg, büyük dosyalar | ✅ ffmpeg WebAssembly, 1,5 GB'a kadar |
| **Ses** (MP3, WAV, OGG, FLAC, AAC, M4A, OPUS…) | ✅ yerel ffmpeg | ✅ ffmpeg WebAssembly, 1,5 GB'a kadar |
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

1. **Dosya ekleyin**: dosyaları pencereye sürükleyin ya da dosya seçmek için alana tıklayın. Masaüstü uygulaması bütün bir klasörü de kabul eder.
2. **Her dosya için çıktı biçimini seçin** (“Hedef biçim” listesi). Aynı dosya yalnızca bir kez eklenebilir.
3. **Önizleme**: göz düğmesi asıl dosyanın önizlemesini açar (görsel, video, ses, PDF, metin, Markdown, HTML, CSV…). Bu pencereden dosyayı **indirebilirsiniz** (web sürümü) veya klasöründe gösterebilirsiniz (masaüstü uygulaması). Web sürümünde dönüştürmeden sonra “Dönüştürülen” sekmesi sonucun önizlemesini ve indirme düğmesini de gösterir. 300 MB'tan büyük dosyaların, arşivlerin, klasörlerin ve Word/Excel/PowerPoint belgelerinin önizlemesi yoktur: pencere bunu belirtir.
4. **“Dönüştür”e tıklayın**. Dosyalar sırayla dönüştürülür. Her satır ilerlemeyi, ardından sonucu veya hatayı (“Yeniden dene” düğmesiyle) gösterir.
5. **Dönüştürülen dosyaları alın**:
   - masaüstü uygulaması: varsayılan olarak asıl dosyaların yanına ya da Ayarlar'da seçilen klasöre her zaman kaydedilir. Var olan bir dosyanın üzerine asla yazılmaz: Araç “(1)”, “(2)”… ekler. “Göster” düğmesi klasörü açar;
   - web sürümü: “İndir” düğmesi her sonucu kaydeder. Birden çok sonuç varsa “Tümünü indir (.zip)” hepsini tek bir ZIP dosyasında birleştirir.

Dönüştürme sırasında bir dosyayı veya tümünü iptal edebilirsiniz. “Tümünü kaldır” listeyi boşaltır.

### Diller ve temalar

Arayüz **13 dil** konuşur. Her dilin bayrağı üst çubuktaki menüde ve Ayarlar'da bulunur.

<p>
  <img src="docs/flags/en.svg" width="20" alt="English"> English ·
  <img src="docs/flags/fr.svg" width="20" alt="Français"> Français ·
  <img src="docs/flags/es.svg" width="20" alt="Español"> Español ·
  <img src="docs/flags/pt.svg" width="20" alt="Português"> Português ·
  <img src="docs/flags/it.svg" width="20" alt="Italiano"> Italiano ·
  <img src="docs/flags/tr.svg" width="20" alt="Türkçe"> Türkçe ·
  <img src="docs/flags/az.svg" width="20" alt="Azərbaycanca"> Azərbaycanca ·
  <img src="docs/flags/uz.svg" width="20" alt="Oʻzbekcha"> Oʻzbekcha ·
  <img src="docs/flags/kk.svg" width="20" alt="Қазақша"> Қазақша ·
  <img src="docs/flags/tk.svg" width="20" alt="Türkmençe"> Türkmençe ·
  <img src="docs/flags/ky.svg" width="20" alt="Кыргызча"> Кыргызча ·
  <img src="docs/flags/tt.svg" width="20" alt="Татарча"> Татарча ·
  <img src="docs/flags/ug.svg" width="20" alt="ئۇيغۇرچە"> ئۇيغۇرچە (sağdan sola)
</p>

**12 yerleşik tema**: Turkuaz (varsayılan), Siyah, Koyu, Açık, Akuamarin, Zümrüt, Kehribar, Yakut, Mor, Okyanus, Orman ve Kum.

**Kişisel temalar**: Ayarlar'da “Özelleştir” etkin temadan yeni bir tema oluşturur. Her rengi siz ayarlarsınız; Araç düşük kontrastı uyarır, sonra kaydedersiniz. Kişisel bir tema düzenlenebilir, `.arac-theme.json` dosyası olarak dışa aktarılabilir, içe aktarılabilir veya silinebilir. Kişisel temalar ve tüm ayarlar cihazınızda kalır.

### Windows'a kurulum (10 ve 11, x64 veya ARM64)

[Releases](https://github.com/davidharputoglu/arac/releases/latest) sayfasından `Arac_0.1.1_windows_x64-setup.exe` (veya `_arm64-setup.exe`) dosyasını indirip çalıştırın. Yükleyici şunları sorar:
1. dili;
2. kurulum klasörünü;
3. **belgeleri de dönüştürmek** isteyip istemediğinizi — “Evet” derseniz yükleyicinin içinde bulunan LibreOffice kurulur (indirilecek bir şey yoktur).

Araç ve araçları (ffmpeg, 7-Zip, seçtiyseniz LibreOffice) kullanıcınız için kurulur.

### Linux'a kurulum (x86_64, ARM64, 32 bit ARM)

Tek satır, her zaman son yayımlanan sürümü kurar:
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash
```

Betik dağıtımınızı ve işlemcinizi tanır. Dili sorar, lisansı kabul ettirir, ardından biçimi önerir:
- **Debian, Ubuntu, Mint…**: `.deb` paketi, **AppImage** veya **kaynak kodu**;
- **Fedora, openSUSE, RHEL, Rocky…**: `.rpm` paketi, **AppImage** veya **kaynak kodu**;
- **diğer dağıtımlar**: **AppImage** veya **kaynak kodu**.

**Kaynak kodu** seçeneği kaynak arşivini indirir, derleme araçlarını (Node.js, Rust, Tauri kitaplıkları) kurar, Araç'ı bilgisayarda derler ve AppImage gibi kurar. Bu işlem birkaç dakika sürer.
**AppImage**, `~/Applications` (veya seçtiğiniz klasör) içine kurulur ve uygulamalar menüsüne eklenir. Ayrıca belgeler için LibreOffice kurulup kurulmayacağını sorar.

Sorusuz yanıtlamak için seçenekleri `bash -s --` arkasına ekleyin:
```bash
curl -L https://raw.githubusercontent.com/davidharputoglu/arac/main/install.sh | bash -s -- --lang tr --docs yes --accept
```
Seçenekler: `--lang fr|en|…`, `--format deb|rpm|appimage|source`, `--dir KLASÖR` (AppImage), `--docs yes|no`, `--accept`. `ARAC_VERSION=0.1.1` belirli bir sürümü seçer. `install.sh --help` yardımı gösterir.

`Arac_0.1.1_install.sh` dosyasını Releases sayfasından indirip `bash Arac_0.1.1_install.sh` komutunu da çalıştırabilirsiniz.

### Docker ile web sürümü (Docker Compose, Portainer, Dockge…)

Web sürümü, ziyaretçinin tarayıcısında küçük bir Nginx kapsayıcısının içinde çalışır. Sunucuya hiçbir şey gönderilmez.

**Docker Compose** (proje klasöründen), yeni komutla veya eski `docker-compose` ile:
```bash
docker compose up -d --build
# veya eski Docker Compose sürümleriyle:
docker-compose up -d --build
```
Araç `http://localhost:8080` adresinde açılır (gerekirse bağlantı noktasını `docker-compose.yml` içinde değiştirin).

**Yalnızca Docker**:
```bash
docker build -t arac-web .
docker run -d --name arac --restart unless-stopped -p 8080:80 arac-web
```

**Portainer (ve Dockge, Yacht…)**:
1. Stacks → **Add stack**.
2. Ad: `arac`.
3. **Repository** seçin, URL: `https://github.com/davidharputoglu/arac`, referans: `refs/heads/main`, compose yolu: `docker-compose.yml`.
4. **Deploy the stack** düğmesine tıklayın.

Bu araçlarda `docker-compose.yml` içeriğini Web düzenleyicisine yapıştırıp da dağıtabilirsiniz.
Web sürümünü güncellemek için depoyu yeniden çekin (veya `git pull`) ve yığını yeniden derleyin. Bağlantı noktasını değiştirmek için `docker-compose.yml` içindeki `ports` değerini düzenleyin (örneğin `"3000:80"`).

Web sürümünün dosyaları kapsayıcının kökünde sunulur. Araç'ı başka bir sayfada göstermek için `embed.js` betiği orada bulunur:
```html
<div id="arac"></div>
<script src="https://sunucunuz/embed.js" data-target="#arac" defer></script>
```
Betik seçenekleri (`data-…` öznitelikleri):
- `data-target`: Araç'ı alacak öğenin seçicisi (yoksa betiğin hemen ardına gelir);
- `data-lang`: zorunlu dil (`fr`, `en`, `es`, `pt`, `it`, `tr`, `az`, `uz`, `kk`, `tk`, `ky`, `tt`, `ug`);
- `data-theme`: zorunlu tema (`turquoise`, `noir`, `sombre`, `clair`, `aigue-marine`, `emeraude`, `ambre`, `rubis`, `violet`, `ocean`, `foret`, `sable`);
- `data-height`: piksel cinsinden en az yükseklik (varsayılan 640). Yükseklik sonra içeriğe uyar.

Sayfa adresindeki `?lang=` ve `?theme=` değerlerini de okur.

### Otomatik ve sessiz güncellemeler (masaüstü uygulaması)

Masaüstü uygulaması kendini günceller:
- açılıştan 10 saniye sonra ve ardından her 6 saatte bir GitHub'daki son sürümün `latest.json` dosyasını okur;
- daha yeni bir sürüm varsa indirir, imzasını doğrular, pencere göstermeden kurar ve yeniden başlar;
- süren bir dönüştürmeyi asla kesmez: dosyalar dönüştürülüyorsa kurulum listenin boşalmasını bekler;
- Windows'ta uygulama sessiz kurulum sırasında kapanır; yeni sürüm bir sonraki açılışta kullanılır. Linux'ta bu AppImage ile çalışır (.deb ve .rpm paketleri sistem yetkilerine bağlıdır; hata olursa Araç daha sonra sessizce yeniden dener);
- Docker web sürümü, yığını yeniden derlediğinizde güncellenir;
- bu özellikten önce kurulmuş sürümler kendini güncellemez: bir kez elle yeniden kurun.

### Yeni sürüm yayımlama (geliştirici)

1. Sürümü şu dosyalarda artırın: `package.json`, `package-lock.json`, `src-tauri/Cargo.toml`, `src-tauri/Cargo.lock`, `src-tauri/tauri.conf.json`, `src/version.ts` ve `src-tauri/windows/hooks.nsh`.
2. İmza için özel anahtarı (`src-tauri/.arac-updater.key`, sürüm kontrolüne eklenmez) GitHub'a koyun: Settings → Secrets and variables → Actions → New repository secret, ad `TAURI_SIGNING_PRIVATE_KEY`. Anahtarın parolası varsa `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` değerini de ekleyin. Bu anahtar olmadan yükleyiciler derlenemez. Anahtarı kaybederseniz kurulu uygulamalar artık güncellenemez.
3. Etiketi gönderin (örneğin `v0.1.2`) ya da “Installateurs” iş akışını çalıştırın. İş akışı yükleyicileri, `.sig` imzalarını ve `latest.json` dosyasını üretir, sonra sürümü taslak olarak oluşturur. **Sürümü yayımlayın**: uygulamalar onu ancak yayımlandıktan sonra görür.

Eşleşen açık anahtar `src-tauri/tauri.conf.json` dosyasındadır (`plugins.updater.pubkey`).

### Kaynak koddan derleme

Gereksinimler: [Node.js 20 veya üstü](https://nodejs.org), [Rust](https://rustup.rs) ve Linux'ta [Tauri bağımlılıkları](https://v2.tauri.app/start/prerequisites/).

```bash
npm install
npm run dev              # tarayıcıda arayüz: http://localhost:1420
npm run tauri dev        # geliştirme için masaüstü uygulaması
npm run build            # masaüstü uygulaması → dist/
npm run build:web        # web sürümü → dist-web/ (Docker bunu kullanır)
```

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

Testler:
```bash
cargo test --manifest-path src-tauri/Cargo.toml      # gerçek dönüştürmeler (ffmpeg, 7-Zip, LibreOffice)
npm run build:web && npm test                        # web sürümü uçtan uca (Playwright)
node tests/run-desktop-tests.mjs                     # gerçek masaüstü uygulaması (tauri-driver, Linux)
```

### Proje düzeni

| Klasör veya dosya | İçerik |
|---|---|
| `src/` | Arayüz (React, TypeScript, Tailwind) |
| `src/formats/catalog.ts` | Hangi dönüştürmelerin sunulduğu ve hangi motorla yapıldığı |
| `src/engines/` | Motorlar: masaüstü (Rust çağrıları) ve web (ffmpeg.wasm, canvas, pdf-lib, fflate, marked) |
| `src/components/` | Arayüz parçaları: dosya listesi, önizleme, bayraklar, ayarlar, temalar, yardım, yasal bilgiler |
| `src/i18n/locales/` | 13 dil (Fransızca başvuru dilidir) |
| `src/updater.ts` | Otomatik ve sessiz güncellemeler |
| `src-tauri/src/` | Masaüstü bölümü (Rust): ffmpeg, 7-Zip, LibreOffice, iptal, dosya adları |
| `src-tauri/windows/` | Windows yükleyicisi: LibreOffice sorusu, diller, lisans sayfası |
| `Dockerfile`, `docker-compose.yml`, `docker/nginx.conf` | Docker ile web sürümü |
| `docs/flags/` | Bu README'de kullanılan bayrak görselleri |
| `scripts/` | Araçların hazırlanması, Linux kurulum betiği, güncelleme bildirimi, üretilen yasal metinler |
| `tests/` | Uçtan uca testler (web ve masaüstü) ile deneme dosyaları |

`LEGAL.md`, `THIRD-PARTY-NOTICES.md`, `scripts/install.sh`, `install.sh` ve yükleyicinin lisans sayfası çevirilerden **üretilir**:
```bash
node --experimental-strip-types scripts/generate-legal.mts
```

Güncelleme bildirimi `node scripts/generate-latest-json.mjs <sürüm> out` ile üretilir (yayım iş akışı bunu kendisi yapar).

### Lisans

Araç, **GNU GPL v3 veya sonrası** altında özgür bir yazılımdır ([LICENSE](LICENSE)). Hiçbir garanti verilmez: bkz. [LEGAL.md](LEGAL.md). Üçüncü taraf yazılımlar: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

**David HARPUTOGLU** tarafından, yapay zekâ desteğiyle oluşturuldu — iletişim: kasparof57@gmail.com
