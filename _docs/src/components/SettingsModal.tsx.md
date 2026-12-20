<!-- METADATA: {"source_path": "src/components/SettingsModal.tsx", "source_sha": "6e3862e40829931119d85393cf6edc871c541668", "extraction_quality": "structural", "model": "gpt-5-mini", "generated_at": "2026-12-20T12:24:17Z", "doc_type": "file"} -->
<details>
<summary>Documentation Metadata (click to expand)</summary>

```json
{
  "doc_type": "file_overview",
  "file_path": "src/components/SettingsModal.tsx",
  "source_hash": "2731817caa6fab1ebfcfd8559b4c7c21cebd06dcf085ea925e875c21cd6c6c21",
  "last_updated": "2026-12-20T12:24:17.208127+00:00",
  "git_sha": "6e3862e40829931119d85393cf6edc871c541668",
  "tokens_used": 7503,
  "complexity_score": 3,
  "estimated_review_time_minutes": 12,
  "external_dependencies": [
    "react",
    "lucide-react"
  ]
}
```

</details>

[Documentation Home](../../README.md) > [src](../README.md) > [components](./README.md) > **SettingsModal.mdx**

---

# SettingsModal.tsx

> **File:** `src/components/SettingsModal.tsx`

![Complexity: Low](https://img.shields.io/badge/Complexity-Low-green) ![Review Time: 12min](https://img.shields.io/badge/Review_Time-12min-blue)

## 📑 Table of Contents


- [Overview](#overview)
- [Dependencies](#dependencies)
- [Architecture Notes](#architecture-notes)
- [Maintenance Notes](#maintenance-notes)
- [Functions and Classes](#functions-and-classes)

---

## Overview

This file defines a React settings modal used to present and modify application settings. It exports a SettingsModal component that composes smaller UI pieces—such as a Section helper, ThemeEditor, LanguageSelect and a generic Modal wrapper—along with hooks and utilities for theme parsing and application, internationalization, and integration with application version and repository metadata. The component relies on TypeScript types for Settings, Theme and Colors, and accepts engine status and localized message keys to render appropriate controls and information.

The module integrates UI actions such as importing/exporting themes, copying settings, and displaying author and repository credits. It leverages React hooks (useCallback, useRef, useState) for internal state and event handling, and uses external pieces like applyTheme/parseTheme and i18n utilities to manage runtime appearance and language selection within the modal.

## Dependencies

### External Dependencies

| Module | Usage |
| --- | --- |
| `react` | import { useCallback, useRef, useState } from 'react' |
| `lucide-react` | import { Check, Copy, Download, Pencil, Trash2, Upload } from 'lucide-react' |

### Internal Dependencies

| Module | Usage |
| --- | --- |
| `./Modal` | import { Modal } from './Modal' |
| `./ThemeEditor` | import { ThemeEditor } from './ThemeEditor' |
| `./LanguageSelect` | import { LanguageSelect } from './LanguageSelect' |
| `../i18n` | import { useI18n } from '../i18n' |
| `../theme` | import { applyTheme, parseTheme, type Colors, type Theme } from '../theme' |
| `../settings` | import type { Settings } from '../settings' |
| `../engines/desktop` | import type { EnginesStatus } from '../engines/desktop' |
| `../i18n/locales/fr` | import type { MessageKey } from '../i18n/locales/fr' |
| `../version` | import { APP_VERSION, REPO_URL } from '../version' |
| `./Credit` | import { AUTHOR, AUTHOR_EMAIL, ExternalLink } from './Credit' |

## 📁 Directory

This file is part of the **components** directory. View the [directory index](./README.md) to see all files in this module.

## Architecture Notes

- Functional React components using hooks (useCallback, useRef, useState)
- Composable UI via smaller components (Modal, ThemeEditor, LanguageSelect)
- Separation of concerns with typed models (Settings, Theme, Colors) and utility functions (applyTheme, parseTheme)
- Integration with i18n for localized strings and with app metadata constants for display

## Maintenance Notes

- Provide a SettingsModal React component that renders the application settings UI inside a Modal and composes ThemeEditor and LanguageSelect controls.
- Expose a Section helper for organizing labeled sections inside the modal.
- Integrate theme handling by using parseTheme and applyTheme and types for Theme and Colors to load, edit, import, and export theme configurations.
- Use internationalization hooks and message keys to localize UI text and incorporate application metadata (APP_VERSION, REPO_URL, author credits) into the modal display.


---

## Functions and Classes


### Props

![Type: Abstract](https://img.shields.io/badge/Type-Abstract-purple) ![Attributes: 10](https://img.shields.io/badge/Attributes-10-blue)

#### Description

Props defines the shape of the properties passed into the SettingsModal component.

This interface documents the Props expected by the SettingsModal component in src/components/SettingsModal.tsx, ensuring the component receives consistent data and callbacks for rendering and interaction. It centralizes the contract between the modal and its parent regarding settings, themes, platform context, and user actions.

Responsibilities:
- Convey whether the settings modal is open and provide an onClose callback to dismiss it.
- Supply the current Settings object and an update function to apply partial changes to those settings.
- Provide available Theme options, a saveCustom callback to persist user-defined themes, and a desktop flag to indicate platform-specific behavior.
- Expose engine availability/status through engines and surface user action callbacks such as onPickOutput and onOpenLegal.

#### Attributes

| Attribute | Type | Visibility | Description |
| --- | --- | --- | --- |
| `open` (class) | `boolean` | 🔓 public | Class attribute open |
| `onClose` (class) | `()` | 🔓 public | Class attribute onClose<br>**Default:** `> void` |
| `settings` (class) | `Settings` | 🔓 public | Class attribute settings |
| `update` (class) | `(patch: Partial<Settings>)` | 🔓 public | Class attribute update<br>**Default:** `> void` |
| `themes` (class) | `Theme[]` | 🔓 public | Class attribute themes |
| `saveCustom` (class) | `(themes: Theme[])` | 🔓 public | Class attribute saveCustom<br>**Default:** `> void` |
| `desktop` (class) | `boolean` | 🔓 public | Class attribute desktop |
| `engines` (class) | `EnginesStatus | null` | 🔓 public | Class attribute engines |
| `onPickOutput` (class) | `()` | 🔓 public | Class attribute onPickOutput<br>**Default:** `> void` |
| `onOpenLegal` (class) | `()` | 🔓 public | Class attribute onOpenLegal<br>**Default:** `> void` |

---



### Section

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def Section({ title, children }: { title: string; children: React.ReactNode }):
```

#### Description

A React functional component that groups and labels a portion of the settings UI.

It takes a title string and renders that title together with the provided children content as a distinct section within the SettingsModal.


Returns a React element (JSX) representing the titled section containing the provided children.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `{ title, children }` | `{ title: string; children: React.ReactNode }` | ✅ | — |

#### Complexity

Not analyzed

---



### SettingsModal

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def SettingsModal({ open, onClose, settings, update, themes, saveCustom, desktop, engines, onPickOutput, onOpenLegal }: Props):
```

#### Description

SettingsModal is a React component that renders and manages an application settings modal dialog.

It provides UI and handlers for editing and persisting settings, managing themes (create, edit, remove, import/export), selecting engines and output options, and accessing legal information.


Key parameters include open (boolean) to control modal visibility, onClose (callback) to close the modal, settings (current settings object) and update (callback) to modify them, themes (list) plus saveCustom/import/export callbacks for theme management, desktop (flag) to indicate desktop environment, engines (available engine list) and onPickOutput (callback) to select output targets, and onOpenLegal (callback) to open legal info.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `{ open, onClose, settings, update, themes, saveCustom, desktop, engines, onPickOutput, onOpenLegal }` | `Props` | ✅ | — |

#### Complexity

Not analyzed

---



### custom

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def custom(th):
```

#### Description

custom is a function defined in SettingsModal.tsx that accepts a single argument and encapsulates behavior including a nested function named current.

It organizes or computes values/behavior derived from the provided argument and exposes the nested current helper for use within the modal component.


th is the single argument supplied to custom and is used by the function (and its nested current function) to determine the produced behavior or values; its exact shape is not specified in the extracted data.

custom returns whatever value or object is produced by its internal logic (potentially exposing or relying on the nested current function); the exact return type is not specified in the extracted data.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `th` | `Unknown` | ✅ | — |

#### Complexity

Not analyzed

---



### current

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def current(th):
```

#### Description

Determine and return the currently selected theme information for the SettingsModal component based on the provided theme input.

It uses an inner helper function (themeName) to derive or format the theme's name before producing the result.


th is the input that represents a theme or theme identifier passed into the function; it is used as the source from which the function derives the current theme state or displayable theme name.

Returns the computed representation of the current theme (likely an object or string name) that will be used by the SettingsModal to display or apply the active theme.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `th` | `Unknown` | ✅ | — |

#### Complexity

Not analyzed

---



### themeName

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def themeName(th: Theme):
```

#### Description

Generate a user-facing representation for a given Theme value used in the Settings modal.

It formats or constructs the theme's display name and provides an embedded preview helper to show what the theme looks like.


Returns a value used to render the theme's display (for example a string or a JSX/React node) and leverages the nested preview function to produce a visual preview.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `th` | `Theme` | ✅ | — |

#### Complexity

Not analyzed

---



### preview

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def preview(colors: Colors):
```

#### Description

Applies the provided color settings to a live preview inside the settings modal so users can see how their chosen Colors will look.

It takes the Colors object and updates the preview visuals accordingly.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `colors` | `Colors` | ✅ | — |

#### Complexity

Not analyzed

---



### stopEditing

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def stopEditing():
```

#### Description

Exits the editing mode in the SettingsModal component, reverting the UI and internal state from an active edit state back to its normal (non-editing) state.

It likely clears any temporary edit indicators and finalizes or cancels in-progress changes so the modal returns to its default view.

#### Complexity

Not analyzed

---



### close

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def close():
```

#### Description

Closes the SettingsModal component, undoing or hiding the modal UI and any associated state that indicates the modal is open.

It is a simple action handler intended to be used when the user cancels or finishes interacting with the settings dialog.

#### Complexity

Not analyzed

---



### startNew

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def startNew(from: Theme):
```

#### Description

Initialize and begin a new theme or workspace using the provided Theme object.

It uses the given theme as the basis for starting a fresh configuration or editing session within the settings modal.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `from` | `Theme` | ✅ | — |

#### Complexity

Not analyzed

---



### save

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def save(name: string, colors: Colors):
```

#### Description

Saves a settings entry identified by the provided name using the given Colors object.

It contains a nested exists function that is likely used to detect whether an entry with the same name already exists before saving.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | ✅ | — |
| `colors` | `Colors` | ✅ | — |

#### Complexity

Not analyzed

---



### exists

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def exists(c):
```

#### Description

Checks whether the provided value exists (i.e., is not null or undefined).

It is a small utility used to determine presence of the input within the SettingsModal context.


c is the value to be tested for existence; the name implies any type can be passed in for the presence check.

Returns a boolean indicating whether c is considered to exist (true if not null/undefined, false otherwise).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `c` | `Unknown` | ✅ | — |

#### Complexity

Not analyzed

---



### remove

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def remove(th: Theme):
```

#### Description

Removes the provided Theme.

This function is intended to delete or unregister the given Theme from the SettingsModal's managed themes or state.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `th` | `Theme` | ✅ | — |

#### Complexity

Not analyzed

---



### exportTheme

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def exportTheme(th: Theme):
```

#### Description

Export the provided Theme object so it can be saved or shared.

The function takes a Theme and performs the necessary serialization and export steps (for example preparing data for download or copying it to the clipboard).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `th` | `Theme` | ✅ | — |

#### Complexity

Not analyzed

---



### importTheme

![Type: Async](https://img.shields.io/badge/Type-Async-blue)

#### Signature

```typescript
async def importTheme(file: File):
```

#### Description

Imports a theme from a provided File into the application’s settings.

It reads the given file and applies or installs the theme data so it becomes available in the Settings modal.


file is a File object representing the theme file to import (for example, a theme JSON or similar file selected by the user).

As an async function, it returns a Promise that resolves when the import operation has completed.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `file` | `File` | ✅ | — |

#### Complexity

Not analyzed

---



### engineLine

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def engineLine(label: string, tool: EnginesStatus['ffmpeg']):
```

#### Description

Renders a single settings line for an external engine (ffmpeg) within the SettingsModal, using the provided display label and the engine status object.

It assembles UI elements that reflect the engine's current status and controls related to that engine.


Returns a React JSX element (a settings row) representing the engine line, including status indicators and any interactive controls for the provided engine.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | ✅ | — |
| `tool` | `EnginesStatus['ffmpeg']` | ✅ | — |

#### Complexity

Not analyzed

---



---

## Navigation

**↑ Parent Directory:** [Go up](./README.md)

---

*This documentation was automatically generated by AI ([Woden DocBot](https://github.com/marketplace/ai-document-creator)) and may contain errors. It is the responsibility of the user to validate the accuracy and completeness of this documentation.*
