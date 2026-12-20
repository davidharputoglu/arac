<details><summary>Directory Metadata (for smart change detection)</summary>

```json
{
  "doc_type": "directory_index",
  "directory_path": "_docs",
  "directory_hash": "ddacb831687018ff7184d07ef8f1093ffb8a08445823dce0106b4986b7742d98",
  "file_count": 1,
  "file_hashes": {
    "install.sh": "211a25ba1a572148"
  }
}
```

</details>

[Documentation Home](README.md)

---

# 📁 _docs

> **Purpose:** Top-level project directory that contains the application source, build/CI/install scripts, web assets, tests, and configuration used to build, install, and package the Araç application.
> 

![Organization: Hierarchical](https://img.shields.io/badge/Organization-Hierarchical-blue)

## 📑 Table of Contents


- [Overview](#overview)
- [Subdirectories](#subdirectories)
- [All Files](#all-files)
- [Dependencies](#dependencies)
- [Architecture Notes](#architecture-notes)

---

## Overview

The repository root organizes the complete Araç project: top-level configuration and packaging files (for example package.json, tsconfig, Vite/Tailwind/postcss configs, and licensing/notice documents) together with a small set of root-level scripts and an interactive Linux installer (install.sh). The root-level install.sh is an interactive Bash installer targeted at Linux users and is part of the distribution and installation pathway. Other root files provide packaging metadata, build configuration, and static entry points referenced by the build and packaging processes.

The root also contains several focused subdirectories that split responsibilities. The scripts/ directory holds platform- and CI-focused command-line scripts used for building, installing, and producing release artifacts on Linux and for generating runtime metadata. The src/ directory contains the front-end client code (React entry components, theme utilities, UI components, and i18n wiring) used to build the web UI. The tests/ directory centralizes orchestration modules and assets for automated web-based tests. The web-assets/ directory contains static integration scripts and assets (for example an embed script and index.html) used to deliver the web application into a host page. Finally, src-tauri/ is reserved for the native side of the Tauri application (Rust sources, build configuration, and packaging metadata) and is present even if currently empty at the root. Together, these components provide the source, build, testing, packaging, and installation surface for Araç and define how the user-facing web UI and native packaging pieces are produced and deployed.


### File Organization

Files are organized by role: root-level configuration and installer scripts for packaging and distribution; scripts/ contains CI and platform scripts for builds and releases; src/ holds front-end application code; tests/ contains test orchestration and fixtures; web-assets/ contains static integration assets; src-tauri/ holds native runtime packaging resources. This separation keeps build/CI/installation tooling distinct from application source and test assets.

## 📂 Subdirectories

This directory contains the following subdirectories:

### [📁 scripts](./scripts/README.md)

**Purpose:** Holds platform and CI scripting used to build, install, and produce release artifacts for the project on Linux and to generate runtime metadata.

![Files: 4](https://img.shields.io/badge/Files-4-blue)

---

### [📁 src](./src/README.md)

**Purpose:** Houses the application's front-end source code: main React entry components, theme utilities, runtime helpers, UI components, and i18n wiring used to build the app UI.

![Files: 3](https://img.shields.io/badge/Files-3-blue)

---

### [📁 tests](./tests/README.md)

**Purpose:** Contains test orchestration code and supporting test assets used to run automated tests against the application, focusing on web-based test flows and related fixtures.

![Files: 1](https://img.shields.io/badge/Files-1-blue)

---

### [📁 web-assets](./web-assets/README.md)

**Purpose:** Holds static web assets and integration scripts used to embed and deliver the Araç web application into a host HTML page.

![Files: 1](https://img.shields.io/badge/Files-1-blue)

---

### [📁 src-tauri](./src-tauri/README.md)

**Purpose:** Holds the Tauri-native side of the application: Rust source, build configuration, packaging metadata, and platform-specific resources used by the Tauri runtime.

![Files: 0](https://img.shields.io/badge/Files-0-blue)

---
## 📂 All Files

| File | Type |
| --- | --- |
| [install.sh](./install.sh.md) | 🐚 Shell |

## Dependencies

### External Dependencies

| Dependency | Usage |
| --- | --- |
| `Linux shell (bash)` | Required to run the interactive install.sh installer and other shell-based scripts in scripts/. |

### Internal Dependencies

| Dependency | Usage |
| --- | --- |
| `web build artifacts` | Built from src/ and consumed by web-assets/ and the installer; produced by scripts/ CI/build scripts. |

## Architecture Notes

- Separation of concerns: build/CI/installation scripts are kept in scripts/ and separate from front-end source in src/ to make packaging and release processes explicit.
- The repository supports both web integration (web-assets/) and native packaging (src-tauri/), indicating a dual delivery model where web assets are embedded and a native side handles platform packaging.

---

## Navigation

**↑ Parent Directory:** [Go up](../README.md)
**🔗 Related:** [scripts](./scripts/README.md) • [src](./src/README.md) • [tests](./tests/README.md) • [web-assets](./web-assets/README.md) • [src-tauri](./src-tauri/README.md)

---

*Generated by Woden Docbot*