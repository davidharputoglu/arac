<details><summary>Directory Metadata (for smart change detection)</summary>

```json
{
  "doc_type": "directory_index",
  "directory_path": "_docs",
  "directory_hash": "07868ab7eb623896909d7c797826ad36dac446ae4bd1a40a7b2bb306b4355de8",
  "file_count": 1,
  "file_hashes": {
    "install.sh": "23a84b35dd0d0e97"
  }
}
```

</details>

[Documentation Home](README.md)

---

# 📁 _docs

> **Purpose:** Top-level project repository root: coordinates installer, packaging scripts, front-end source, test orchestration, and web assets for building and distributing the Araç application across Linux-targeted releases and web embedding.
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

This repository root houses the primary artifacts and entry points needed to build, package, install, and run the Araç application. At the root there are operational files including an installer script (install.sh) that automates Linux system detection, chooses an installation format, and downloads release artifacts from GitHub. The root also contains project metadata and configuration files (for example package.json, Dockerfile, and various config files) that support building and packaging; these are listed at the root but their individual purposes are not documented here beyond their presence.

Below the root are focused subdirectories that separate responsibilities. The scripts/ directory contains executable shell and Node.js helper programs for CI, building, packaging, and assembling release metadata (including a small latest.json assembler). The src/ directory holds the front-end React application source and runtime helpers such as theming, version metadata, and update/i18n wiring. The tests/ directory centralizes orchestration code and fixtures for running web-based automated tests (for example run-web-tests.mjs). The web-assets/ directory supplies static client-side integration assets (for example an embed.js that injects an iframe with index.html). The src-tauri/ directory contains the native Tauri-side build and packaging configuration and resources. Together, these components enable a build pipeline where scripts produce release artifacts consumed by the installer and web integration code, the src front-end is the user-facing app, and tests exercise the resulting web UI and packaging outputs.


### File Organization

Top-level separates operational/runtime configuration and installers from functional code via subdirectories. Root contains installer and CI/build configuration files; scripts/ holds build and release utilities (shell + Node.js); src/ contains front-end application code; tests/ contains test orchestration and fixtures; web-assets/ contains static integration scripts and assets; src-tauri/ holds native packaging build files. This structure groups concerns by role (build/install, application, tests, integration).

## 📂 Subdirectories

This directory contains the following subdirectories:

### [📁 scripts](./scripts/README.md)

**Purpose:** Collection of executable scripts and small utilities used for building, installing, and assembling release metadata for Linux-targeted releases and CI automation.

![Files: 4](https://img.shields.io/badge/Files-4-blue)

---

### [📁 src](./src/README.md)

**Purpose:** Houses the application's front-end source code: core React entry UI, theming and version metadata, and runtime helpers for updates and internationalization wiring.

![Files: 4](https://img.shields.io/badge/Files-4-blue)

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
| `GitHub Releases` | install.sh downloads release artifacts from GitHub; release metadata assembly in scripts/ also targets published release data. |
| `Node.js (implied)` | Some scripts in scripts/ are Node.js-based and support build/metadata assembly for packaging and CI automation. |

## Architecture Notes

- Clear separation between build/install tooling (root + scripts/) and application code (src/), enabling independent iteration of packaging and front-end development.
- Installer (install.sh) consumes artifacts produced by scripts/ and release metadata; keeping metadata assembly and packaging scripts together reduces coupling between build outputs and the installer.

---

## Navigation

**↑ Parent Directory:** [Go up](../README.md)
**🔗 Related:** [scripts](./scripts/README.md) • [src](./src/README.md) • [tests](./tests/README.md) • [web-assets](./web-assets/README.md) • [src-tauri](./src-tauri/README.md)

---

*Generated by Woden Docbot*