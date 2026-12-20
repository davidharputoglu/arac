<!-- METADATA: {"source_path": "src/components/FileRow.tsx", "source_sha": "c60a2fe953002205c719fcae452c33cf97f816f9", "extraction_quality": "structural", "model": "gpt-5-mini", "generated_at": "2026-12-20T12:24:17Z", "doc_type": "file"} -->
<details>
<summary>Documentation Metadata (click to expand)</summary>

```json
{
  "doc_type": "file_overview",
  "file_path": "src/components/FileRow.tsx",
  "source_hash": "1026f294f31d5b8f38fd04b9044d4b17f2a050ff8b515c061b7b7e66247e661d",
  "last_updated": "2026-12-20T12:23:52.308736+00:00",
  "git_sha": "c60a2fe953002205c719fcae452c33cf97f816f9",
  "tokens_used": 2779,
  "complexity_score": 2,
  "estimated_review_time_minutes": 10,
  "external_dependencies": [
    "react"
  ]
}
```

</details>

[Documentation Home](../../README.md) > [src](../README.md) > [components](./README.md) > **FileRow.mdx**

---

# FileRow.tsx

> **File:** `src/components/FileRow.tsx`

![Complexity: Low](https://img.shields.io/badge/Complexity-Low-green) ![Review Time: 10min](https://img.shields.io/badge/Review_Time-10min-blue)

## 📑 Table of Contents


- [Overview](#overview)
- [Dependencies](#dependencies)
- [Architecture Notes](#architecture-notes)
- [Maintenance Notes](#maintenance-notes)
- [Functions and Classes](#functions-and-classes)

---

## Overview

This file defines a React component and related helpers for rendering a file row in a UI that supports file previews, target selection, and localized size formatting. It exports a FileRow component for the per-file UI, a TargetSelect subcomponent for choosing a destination or target option, and a formatSize utility that produces a human-readable file size string in the current UI language. The file surface also includes a RowProps interface describing the props used by the row component and an ERROR_KEYS constant that maps internal error identifiers to i18n message keys.

The components integrate with local i18n utilities and application types: they consume localization via useI18n, reference catalog types such as Group and TargetOption, and accept job or stage-related types (Job, Stage) for context. The FileRow component can open a PreviewModal and uses a Select component for target selection, while TargetSelect encapsulates the selection UI. The formatSize helper centralizes size formatting according to the user locale.

## Dependencies

### External Dependencies

| Module | Usage |
| --- | --- |
| `react` | import { useState } from 'react' |

### Internal Dependencies

| Module | Usage |
| --- | --- |
| `./PreviewModal` | import { PreviewModal } from './PreviewModal' |
| `../formats/catalog` | import { familyOf, label, type Group, type TargetOption } from '../formats/catalog' |
| `../hooks/useJobs` | import type { Job } from '../hooks/useJobs' |
| `../i18n` | import { useI18n } from '../i18n' |
| `../i18n/locales/fr` | import type { MessageKey } from '../i18n/locales/fr' |
| `../engines/types` | import type { Stage } from '../engines/types' |
| `./Select` | import { Select } from './Select' |

## 📁 Directory

This file is part of the **components** directory. View the [directory index](./README.md) to see all files in this module.

## Architecture Notes

- Uses React hooks (useState) for local component state management.
- Integrates with an i18n system via useI18n and MessageKey-typed mappings.
- Composes UI from smaller components (PreviewModal, Select) and types imported from shared formats and hooks.
- Exports a small set of focused module-level functions/components alongside a constant mapping for error localization.

## Maintenance Notes

- Define RowProps, the props interface used by the FileRow component to type its input.
- Provide formatSize to convert raw byte counts into localized, human-readable size strings.
- Render a TargetSelect component that exposes available TargetOption choices to the user, likely via the Select component.
- Render the FileRow component that ties together file preview (PreviewModal), target selection, and i18n-aware labels and error mapping (ERROR_KEYS).


---

## Constants

| Name | Type | Value |
| --- | --- | --- |
| `ERROR_KEYS` | `Record<string, MessageKey>` | `{…}` |



---

## Functions and Classes


### formatSize

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def formatSize(bytes: number, lang: string) -> string:
```

#### Description

Convert a file size given in bytes into a human-readable string formatted for the specified interface language (for example "1,2 Mo" in French or "1.2 MB" in English).

It produces a localized size representation with appropriate unit and number formatting.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `bytes` | `number` | ✅ | — |
| `lang` | `string` | ✅ | — |

#### Returns

**Type:** `string`

—

#### Complexity

Not analyzed

---



### TargetSelect

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def TargetSelect({ job, onChange, disabled }: { job: Job; onChange: (t: string) => void; disabled: boolean }):
```

#### Description

TargetSelect is a React component that presents a target selection control for a given job and notifies the caller when the selected target changes.

It accepts the job to base its options on, a callback to report selection changes, and a flag to disable user interaction.


Returns a React element (JSX) that renders the target selection UI for the provided job.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `{ job, onChange, disabled }` | `{ job: Job; onChange: (t: string) => void; disabled: boolean }` | ✅ | — |

#### Complexity

Not analyzed

---



### RowProps

![Type: Abstract](https://img.shields.io/badge/Type-Abstract-purple) ![Attributes: 6](https://img.shields.io/badge/Attributes-6-blue)

#### Description

RowProps defines the shape of the props passed to a file row component.

Within src/components/FileRow.tsx, RowProps serves as the typed contract for the component's inputs, ensuring the file row receives the job data and the required interaction handlers. It centralizes the callbacks and data needed for rendering and responding to user actions on a single file/job row.

Responsibilities:
- Provide the Job object representing the row's underlying data and state.
- Expose an onTarget callback to handle selection or targeting actions using a string identifier.
- Expose an onRemove callback to initiate removal of the job or row.
- Expose onCancel and onRetry callbacks to allow cancelling or retrying the job's operation.
- Expose an onReveal callback to surface or open a filesystem path associated with the job.

#### Attributes

| Attribute | Type | Visibility | Description |
| --- | --- | --- | --- |
| `job` (class) | `Job` | 🔓 public | Class attribute job |
| `onTarget` (class) | `(t: string)` | 🔓 public | Class attribute onTarget<br>**Default:** `> void` |
| `onRemove` (class) | `()` | 🔓 public | Class attribute onRemove<br>**Default:** `> void` |
| `onCancel` (class) | `()` | 🔓 public | Class attribute onCancel<br>**Default:** `> void` |
| `onRetry` (class) | `()` | 🔓 public | Class attribute onRetry<br>**Default:** `> void` |
| `onReveal` (class) | `(path: string)` | 🔓 public | Class attribute onReveal<br>**Default:** `> void` |

---



### FileRow

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def FileRow({ job, onTarget, onRemove, onCancel, onRetry, onReveal }: RowProps):
```

#### Description

FileRow is a React component that renders a single row representing a file-related job (the provided job prop) and exposes UI controls that invoke the provided callback handlers (onTarget, onRemove, onCancel, onRetry, onReveal) for user actions related to that job.

It ties the job data to interactive actions so the parent can respond to targeting, removal, cancellation, retrying, or revealing the file.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `{ job, onTarget, onRemove, onCancel, onRetry, onReveal }` | `RowProps` | ✅ | — |

#### Complexity

Not analyzed

---



---

## Navigation

**↑ Parent Directory:** [Go up](./README.md)

---

*This documentation was automatically generated by AI ([Woden DocBot](https://github.com/marketplace/ai-document-creator)) and may contain errors. It is the responsibility of the user to validate the accuracy and completeness of this documentation.*
