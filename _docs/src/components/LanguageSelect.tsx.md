<!-- METADATA: {"source_path": "src/components/LanguageSelect.tsx", "source_sha": "1b88d6c21af0e7c211aee77eee019e0532f8c68a", "extraction_quality": "structural", "model": "gpt-5-mini", "generated_at": "2026-12-20T12:24:17Z", "doc_type": "file"} -->
<details>
<summary>Documentation Metadata (click to expand)</summary>

```json
{
  "doc_type": "file_overview",
  "file_path": "src/components/LanguageSelect.tsx",
  "source_hash": "59b67a61ff5c61784061f77e21696318259b4396f0c4297ea97493bca22abf15",
  "last_updated": "2026-12-20T12:23:49.844832+00:00",
  "git_sha": "1b88d6c21af0e7c211aee77eee019e0532f8c68a",
  "tokens_used": 2918,
  "complexity_score": 1,
  "estimated_review_time_minutes": 5,
  "external_dependencies": [
    "react",
    "lucide-react"
  ]
}
```

</details>

[Documentation Home](../../README.md) > [src](../README.md) > [components](./README.md) > **LanguageSelect.mdx**

---

# LanguageSelect.tsx

> **File:** `src/components/LanguageSelect.tsx`

![Complexity: Low](https://img.shields.io/badge/Complexity-Low-green) ![Review Time: 5min](https://img.shields.io/badge/Review_Time-5min-blue)

## 📑 Table of Contents


- [Overview](#overview)
- [Dependencies](#dependencies)
- [Architecture Notes](#architecture-notes)
- [Maintenance Notes](#maintenance-notes)
- [Functions and Classes](#functions-and-classes)

---

## Overview

This file defines a React functional component, LanguageSelect, which renders a language selection UI using the provided LANGUAGES list and a Flag component for each language. The component relies on React hooks (useEffect, useRef, useState) to manage component state and lifecycle, and it uses lucide-react icons (Check, ChevronDown) for visual affordances. A Props interface is declared to type the component's input properties, and the LanguageSelect component itself presents a list of languages with their flags and selection indicators.

## Dependencies

### External Dependencies

| Module | Usage |
| --- | --- |
| `react` | import { useEffect, useRef, useState } from 'react' |
| `lucide-react` | import { Check, ChevronDown } from 'lucide-react' |

### Internal Dependencies

| Module | Usage |
| --- | --- |
| `../i18n/languages` | import { LANGUAGES, type LanguageCode } from '../i18n/languages' |
| `./Flag` | import { Flag } from './Flag' |

## 📁 Directory

This file is part of the **components** directory. View the [directory index](./README.md) to see all files in this module.

## Architecture Notes

- React functional component using hooks (useState, useRef, useEffect)
- TypeScript typing for component props via an interface
- Separation of i18n data from UI by importing LANGUAGES and LanguageCode
- Composition of smaller UI pieces (Flag) and iconography (lucide-react)

## Maintenance Notes

- Declare the Props TypeScript interface that types the inputs accepted by the LanguageSelect component.
- Render a language selection control that lists entries from the imported LANGUAGES collection.
- Use the Flag component to display each language's flag alongside its label.
- Manage UI state and interactions with React hooks (useState, useRef, useEffect) and show selection/chevron icons from lucide-react.


---

## Functions and Classes


### Props

![Type: Abstract](https://img.shields.io/badge/Type-Abstract-purple) ![Attributes: 6](https://img.shields.io/badge/Attributes-6-blue)

#### Description

Props defines the typed properties accepted by the LanguageSelect component.

This interface acts as the contract for the LanguageSelect component within src/components/LanguageSelect.tsx, ensuring callers supply the expected data and callbacks and enabling strong typing inside the component implementation.

Responsibilities:
- Provide the currently selected language via the value property (LanguageCode).
- Expose an onChange callback that receives a LanguageCode when the selection changes.
- Supply an ariaLabel string for accessibility purposes.
- Carry testing identifiers (testId and optionTestPrefix) to support automated tests.
- Indicate whether the control should use a full-width layout via the full boolean.

#### Attributes

| Attribute | Type | Visibility | Description |
| --- | --- | --- | --- |
| `value` (class) | `LanguageCode` | 🔓 public | Class attribute value |
| `onChange` (class) | `(code: LanguageCode)` | 🔓 public | Class attribute onChange<br>**Default:** `> void` |
| `ariaLabel` (class) | `string` | 🔓 public | Class attribute ariaLabel |
| `testId` (class) | `string` | 🔓 public | Class attribute testId |
| `optionTestPrefix` (class) | `string` | 🔓 public | Class attribute optionTestPrefix |
| `full` (class) | `boolean` | 🔓 public | Class attribute full |

---



### LanguageSelect

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def LanguageSelect({ value, onChange, ariaLabel, testId, optionTestPrefix = 'language-option', full = false }: Props):
```

#### Description

Rend un sélecteur de langue affichant la liste des langues avec le drapeau associé à chacune.

Le composant permet de choisir une langue et gère la sélection via un callback.


value contient la langue sélectionnée, onChange est le callback appelé quand la sélection change, ariaLabel et testId servent pour l'accessibilité et les tests; optionTestPrefix est un préfixe de test pour les options (par défaut 'language-option') et full est un booléen optionnel pour activer un affichage étendu.

Retourne un élément React (JSX) représentant le contrôle de sélection de langue.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `{ value, onChange, ariaLabel, testId, optionTestPrefix = 'language-option', full = false }` | `Props` | ✅ | — |

#### Complexity

Not analyzed

---



### current

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def current(l):
```

#### Description

Render or produce the current language selection element for the LanguageSelect component, wiring up keyboard and pointer event behavior via the nested onDown and onKey handlers.

It encapsulates the logic needed to represent the provided language value and respond to user interactions.


l is the language value or language descriptor to be represented as the current selection (e.g., a language object or identifier passed into the function).

Returns the UI element (likely a React node) that represents the current language selection and includes the attached onDown and onKey interaction handlers.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `l` | `Unknown` | ✅ | — |

#### Complexity

Not analyzed

---



### onDown

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def onDown(e: MouseEvent):
```

#### Description

Handle a mouse down event inside the LanguageSelect component.

It reacts to a user's mouse interaction (e.g., pressing a mouse button) to initiate or control selection behavior in the component.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `e` | `MouseEvent` | ✅ | — |

#### Complexity

Not analyzed

---



### onKey

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def onKey(e: KeyboardEvent):
```

#### Description

Handles keyboard input events for the LanguageSelect component, responding to user key presses to control selection or navigation within the language selection UI.

It centralizes keyboard interaction logic (e.g., arrow keys, Enter, Escape) so the component can react appropriately to user actions.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `e` | `KeyboardEvent` | ✅ | — |

#### Complexity

Not analyzed

---



---

## Navigation

**↑ Parent Directory:** [Go up](./README.md)

---

*This documentation was automatically generated by AI ([Woden DocBot](https://github.com/marketplace/ai-document-creator)) and may contain errors. It is the responsibility of the user to validate the accuracy and completeness of this documentation.*
