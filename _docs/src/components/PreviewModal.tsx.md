<!-- METADATA: {"source_path": "src/components/PreviewModal.tsx", "source_sha": "3902bba15d372273d08c3fc300c0233a3a9b547b", "extraction_quality": "structural", "model": "gpt-5-mini", "generated_at": "2026-12-20T12:24:17Z", "doc_type": "file"} -->
<details>
<summary>Documentation Metadata (click to expand)</summary>

```json
{
  "doc_type": "file_overview",
  "file_path": "src/components/PreviewModal.tsx",
  "source_hash": "cf99df7bb1d80c7ed273488948483f7430e6cb939bb66c01f89c0c69e1a6485f",
  "last_updated": "2026-12-20T12:23:55.967799+00:00",
  "git_sha": "3902bba15d372273d08c3fc300c0233a3a9b547b",
  "tokens_used": 4275,
  "complexity_score": 4,
  "estimated_review_time_minutes": 13,
  "external_dependencies": [
    "react",
    "lucide-react"
  ]
}
```

</details>

[Documentation Home](../../README.md) > [src](../README.md) > [components](./README.md) > **PreviewModal.mdx**

---

# PreviewModal.tsx

> **File:** `src/components/PreviewModal.tsx`

![Complexity: Medium](https://img.shields.io/badge/Complexity-Medium-yellow) ![Review Time: 13min](https://img.shields.io/badge/Review_Time-13min-blue)

## 📑 Table of Contents


- [Overview](#overview)
- [Dependencies](#dependencies)
- [Architecture Notes](#architecture-notes)
- [Maintenance Notes](#maintenance-notes)
- [Functions and Classes](#functions-and-classes)

---

## Overview

This file provides a React-based preview modal and supporting utilities for determining MIME types and file family information. It exports two TypeScript interfaces, Target and Props, several small helper functions (mimeOf, kindOf, familyOfExt), a custom hook usePreview for managing preview state, and two React components: Preview (renders preview content) and PreviewModal (wraps Preview in a modal UI). The components and hook integrate with localization (useI18n), format/extension utilities (extOf), and desktop engine functionality, and they use lucide-react icons and a shared Modal component for presentation.

The helpers compute MIME and kind/family information based on file names and provided MIME metadata. usePreview manages internal state needed to drive the Preview UI and PreviewModal composes that UI into a modal window that supports actions such as downloading or opening files via the desktop engine. The module-level exports are intended for use wherever a file preview feature is required in the application UI.

## Dependencies

### External Dependencies

| Module | Usage |
| --- | --- |
| `react` | import { useEffect, useState } from 'react' |
| `lucide-react` | import { Download, FolderOpen, LoaderCircle, TriangleAlert } from 'lucide-react' |

### Internal Dependencies

| Module | Usage |
| --- | --- |
| `./Modal` | import { Modal } from './Modal' |
| `../i18n` | import { useI18n } from '../i18n' |
| `../formats/catalog` | import { extOf } from '../formats/catalog' |
| `../engines/types` | import { MIME } from '../engines/types' |
| `../hooks/useJobs` | import type { Job } from '../hooks/useJobs' |
| `../engines/desktop` | import * as desktop from '../engines/desktop' |

## 📁 Directory

This file is part of the **components** directory. View the [directory index](./README.md) to see all files in this module.

## Architecture Notes

- Uses React hooks (useEffect, useState) for component state and side effects.
- Separates concerns into small utilities, a custom hook, and presentational components.
- Integrates localization (useI18n) and format/extension helpers (extOf) to drive UI behavior.
- Uses a shared Modal component and lucide-react icon components for consistent UI presentation.
- Interacts with a desktop engine module for platform-specific actions (imported as desktop).

## Maintenance Notes

- Provide type definitions (Target, Props) used by preview-related components and hooks.
- Offer utility functions (mimeOf, kindOf, familyOfExt) to derive MIME, kind, and family data from file names and metadata.
- Expose a custom hook (usePreview) that manages preview-specific state and effects for previewable targets.
- Render preview content through Preview and present it in a modal via PreviewModal, integrating localization, icons, and desktop engine actions.


---

## Functions and Classes


### mimeOf

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def mimeOf(name: string) -> string:
```

#### Description

Returns the MIME type string corresponding to the provided file name.

It determines the appropriate content type (e.g., "image/png", "text/plain") based on the file name or its extension.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | ✅ | — |

#### Returns

**Type:** `string`

—

#### Complexity

Not analyzed

---



### kindOf

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def kindOf(name: string, isDir: boolean) -> Kind:
```

#### Description

Determine the specific kind/category for a filesystem entry based on its name and whether it is a directory.

It uses the provided name and isDir flag to classify the entry into a Kind value.


Returns a Kind value that represents the classified type/category of the entry (for example different file kinds or directory).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | ✅ | — |
| `isDir` | `boolean` | ✅ | — |

#### Returns

**Type:** `Kind`

Returns a Kind value that represents the classified type/category of the entry (for example different file kinds or directory).

#### Complexity

Not analyzed

---



### familyOfExt

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def familyOfExt(e: string) -> ' ' | ' ' | ' ' | ' ':
```

#### Description

Takes a single string input and returns one of four specific string-literal values.

It categorizes or maps the input string into one of four predefined families or groups represented by those string literals.


Returns one of four specific string-literal values (the function's discrete set of possible return values) indicating which family or category the input belongs to.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `e` | `string` | ✅ | — |

#### Returns

**Type:** `' ' | ' ' | ' ' | ' '`

Returns one of four specific string-literal values (the function's discrete set of possible return values) indicating which family or category the input belongs to.

#### Complexity

Not analyzed

---



### Target

![Type: Abstract](https://img.shields.io/badge/Type-Abstract-purple) ![Attributes: 5](https://img.shields.io/badge/Attributes-5-blue)

#### Description

Represents a file-system target (file or directory) exposed to the preview modal, carrying both identifying metadata and the binary content needed for rendering.

Used in src/components/PreviewModal.tsx to type the item being previewed or managed by the modal, ensuring the component can access both metadata and content consistently. It standardizes how previewable items are represented across the component's logic.

Responsibilities:
- Hold identifying metadata for the target: its name and path within the project or storage.
- Indicate whether the target is a directory or a regular file via the isDir flag.
- Provide the size of the target in bytes for display or decision-making.
- Expose the binary contents of the target as a Blob for rendering or downloading.

#### Attributes

| Attribute | Type | Visibility | Description |
| --- | --- | --- | --- |
| `name` (class) | `string` | 🔓 public | Class attribute name |
| `size` (class) | `number` | 🔓 public | Class attribute size |
| `isDir` (class) | `boolean` | 🔓 public | Class attribute isDir |
| `blob` (class) | `Blob` | 🔓 public | Class attribute blob |
| `path` (class) | `string` | 🔓 public | Class attribute path |

---



### usePreview

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def usePreview(target: Target | null) -> PreviewState:
```

#### Description

A React hook that manages preview-related state and behavior for the given target.

It accepts an optional target to set up and return the preview state used by the PreviewModal component.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `target` | `Target | null` | ✅ | — |

#### Returns

**Type:** `PreviewState`

—

#### Complexity

Not analyzed

---



### Preview

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def Preview({ state, name }: { state: PreviewState; name: string }):
```

#### Description

A React component that renders a preview modal UI for a given item.

It uses the provided preview state to control what content and visibility the modal should display and labels or identifies the preview with the provided name.


state is a PreviewState object that drives the modal's content and visibility; name is a string used to identify or title the preview being shown.

Returns a JSX element representing the preview modal UI.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `{ state, name }` | `{ state: PreviewState; name: string }` | ✅ | — |

#### Complexity

Not analyzed

---



### Props

![Type: Abstract](https://img.shields.io/badge/Type-Abstract-purple) ![Attributes: 4](https://img.shields.io/badge/Attributes-4-blue)

#### Description

Props defines the shape of the properties passed into a PreviewModal component.

This interface types the component props for the PreviewModal in the module, ensuring the component receives the expected data and callbacks for rendering and user interactions.

Responsibilities:
- Indicate whether the preview modal is currently open via the open boolean.
- Provide the Job object whose details will be displayed inside the modal.
- Expose an onClose callback to notify the parent when the modal should be closed.
- Expose an onReveal callback that accepts a file path string to request revealing or navigating to a specific resource related to the Job.

#### Attributes

| Attribute | Type | Visibility | Description |
| --- | --- | --- | --- |
| `open` (class) | `boolean` | 🔓 public | Class attribute open |
| `job` (class) | `Job` | 🔓 public | Class attribute job |
| `onClose` (class) | `()` | 🔓 public | Class attribute onClose<br>**Default:** `> void` |
| `onReveal` (class) | `(path: string)` | 🔓 public | Class attribute onReveal<br>**Default:** `> void` |

---



### PreviewModal

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def PreviewModal({ open, job, onClose, onReveal }: Props):
```

#### Description

PreviewModal is a React component that renders a modal dialog used to preview details of a given job.

It controls visibility with the open prop and provides callbacks for closing the modal and revealing additional information or actions related to the job.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `{ open, job, onClose, onReveal }` | `Props` | ✅ | — |

#### Complexity

Not analyzed

---



---

## Navigation

**↑ Parent Directory:** [Go up](./README.md)

---

*This documentation was automatically generated by AI ([Woden DocBot](https://github.com/marketplace/ai-document-creator)) and may contain errors. It is the responsibility of the user to validate the accuracy and completeness of this documentation.*
