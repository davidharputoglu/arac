<details><summary>Directory Metadata (for smart change detection)</summary>

```json
{
  "doc_type": "directory_index",
  "directory_path": "_docs/src",
  "directory_hash": "77ad7599efdf4b6aa95edbdca799d1035e2d12fc7b31e43da2366a2dea8b77d7",
  "file_count": 4,
  "file_hashes": {
    "App.tsx": "0522ff3e81d88fea",
    "theme.ts": "1323ed8db228c2ea",
    "updater.ts": "6ecb6c554a19e924",
    "version.ts": "c5d7a743bac572ed"
  }
}
```

</details>

[Documentation Home](../README.md) > [src](./README.md) > **src**

---

# 📁 src

> **Purpose:** Houses the application's front-end source code: core React entry UI, theming and version metadata, and runtime helpers for updates and internationalization wiring.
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

The src directory contains the application's primary front-end source files and supporting runtime modules. At the root level there are four documented modules: App.tsx, which defines the main React application component and an inline Logo component used by the UI; theme.ts, a centralized module for theme-related types, constants, validation, conversion and persistence utilities; updater.ts, which exposes startAutoUpdate to begin automatic update monitoring and returns a stop function; and version.ts, which declares and exports package version and repository location constants. These root modules provide the entry points and runtime utilities used by the rest of the UI code.

Below the root there are subdirectories holding feature-specific code. The components/ directory is a collection of UI components and small helpers used to render interactive pieces of the application's interface (for example file rows, language selection, previews, and settings). The i18n/ directory contains the internationalization wiring and language metadata used to load and register language-specific message bundles; at its root it includes index.tsx (public entry for integrating i18n into the app runtime) and languages.ts (language metadata). Together the root modules and these subdirectories implement the UI layer: App.tsx composes components from components/ and integrates i18n/, theme utilities from theme.ts manage UI appearance and persistence, updater.ts runs background update monitoring, and version.ts exposes build metadata consumed by UI pieces or diagnostics.


### File Organization

Root-level files provide application entry and small runtime utilities (UI entry, theming, updater, version constants). Feature-specific code is grouped into subdirectories: components for UI pieces and i18n for localization wiring. Non-documented items at the root (index.css, main.tsx, settings.ts, vite-env.d.ts) and additional subdirectories (assets, engines, formats, hooks, legal) exist but are not described here.

## 📂 Subdirectories

This directory contains the following subdirectories:

### [📁 components](./components/README.md)

**Purpose:** A collection of UI components and helpers used to render interactive pieces of the application's user interface, such as file rows, language selection, previews, and settings.

![Files: 5](https://img.shields.io/badge/Files-5-blue)

---

### [📁 i18n](./i18n/README.md)

**Purpose:** Contains the internationalization wiring and language metadata used to load and register language-specific message bundles for the application.

![Files: 0](https://img.shields.io/badge/Files-0-blue)

---
## 📂 All Files

| File | Type |
| --- | --- |
| [App.tsx](./App.tsx.md) | ⚛️ React |
| [theme.ts](./theme.ts.md) | 📘 TypeScript |
| [updater.ts](./updater.ts.md) | 📘 TypeScript |
| [version.ts](./version.ts.md) | 📘 TypeScript |

## Dependencies

### Internal Dependencies

| Dependency | Usage |
| --- | --- |
| [components/](../components/.md) | Provides UI components composed by App.tsx and used throughout the front-end. |
| [i18n/](../i18n/.md) | Supplies internationalization wiring and language metadata that App.tsx and components integrate for localized UI text. |
| [theme.ts](../theme/ts.md) | Central theme utilities used across components to validate, convert and persist theme settings. |
| [updater.ts](../updater/ts.md) | Provides runtime update monitoring started from the application entry or lifecycle hooks. |
| [version.ts](../version/ts.md) | Exposes version and repository constants consumed by UI diagnostics and update logic. |

## Architecture Notes

- Root-level files separate concerns: App.tsx is the composition/entry point, theme.ts handles UI appearance logic, updater.ts handles background update monitoring, and version.ts centralizes build metadata.
- UI components are grouped into components/ to keep presentational and interactive pieces modular and reusable; i18n/ centralizes localization resources and runtime registration.
- Theme management includes validation, conversion and persistence utilities (in theme.ts) to ensure consistent appearance and safe upgrades of theme data across the app.

---

## Navigation

**↑ Parent Directory:** [Go up](../README.md)
**🔗 Related:** [components](./components/README.md) • [i18n](./i18n/README.md)

---

*Generated by Woden Docbot*