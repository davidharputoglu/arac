<!-- METADATA: {"source_path": "src/theme.ts", "source_sha": "8e92fdb8229344223aa4b4df0bd6fb0a77f7f394", "extraction_quality": "structural", "model": "gpt-5-mini", "generated_at": "2026-12-20T12:25:02Z", "doc_type": "file"} -->
<details>
<summary>Documentation Metadata (click to expand)</summary>

```json
{
  "doc_type": "file_overview",
  "file_path": "src/theme.ts",
  "source_hash": "74ef17ea815a32e080a8068578714eb116c0eec9d80b1aada3cc12c1ae66d7e0",
  "last_updated": "2026-12-20T12:25:02.519122+00:00",
  "git_sha": "8e92fdb8229344223aa4b4df0bd6fb0a77f7f394",
  "tokens_used": 4220,
  "complexity_score": 1,
  "estimated_review_time_minutes": 10,
  "external_dependencies": []
}
```

</details>

[Documentation Home](../README.md) > [src](./README.md) > **theme**

---

# theme.ts

> **File:** `src/theme.ts`

![Complexity: Low](https://img.shields.io/badge/Complexity-Low-green) ![Review Time: 10min](https://img.shields.io/badge/Review_Time-10min-blue)

## 📑 Table of Contents


- [Overview](#overview)
- [Dependencies](#dependencies)
- [Architecture Notes](#architecture-notes)
- [Maintenance Notes](#maintenance-notes)
- [Functions and Classes](#functions-and-classes)

---

## Overview

This module centralizes theme-related types, constants, validation, conversion and persistence utilities for the application. It defines a Theme interface and a fixed set of color token names (TOKENS) alongside builtin themes and a default theme id. The module provides low-level color utilities such as hexToRgb and luminance, and a contrast function that computes WCAG-style contrast ratios between token pairs. It also offers functions to apply a theme to runtime state, validate and parse imported JSON themes (parseTheme), and load/save custom themes from persistent storage (loadCustomThemes, saveCustomThemes).

Together these pieces enable a token-driven theming system: color tokens map to hex strings (Colors), builtin themes provide starting palettes, CONTRAST_PAIRS describes important token comparisons with target ratios, and the utility functions perform conversion, validation and IO so themes can be applied and persisted consistently.

## Dependencies

No dependencies identified.

## 📁 Directory

This file is part of the **src** directory. View the [directory index](./README.md) to see all files in this module.

## Architecture Notes

- Token-based color model: color palettes are represented as Records keyed by a fixed TOKENS tuple.
- Separation of concerns: utilities for color conversion/contrast are distinct from parsing, application and persistence functions.

## Maintenance Notes

- Define the Theme shape and a fixed set of color tokens used across the application.
- Convert and analyse colors via hexToRgb and luminance and compute WCAG-style contrast with contrast.
- Validate and parse imported theme JSON into the internal Theme shape using parseTheme.
- Apply a Theme at runtime through applyTheme and persist user themes with loadCustomThemes and saveCustomThemes.
- Provide builtin themes and constants (BUILTIN_THEMES, DEFAULT_THEME_ID, CONTRAST_PAIRS) to drive default behavior and accessibility checks.


---

## Constants and Types

| Name | Type | Value |
| --- | --- | --- |
| `TOKENS` | — | `['bg', 'surface', 'raised', 'line', 'fg', 'muted', 'accent', 'accent2', 'onaccent', 'dang…` |
| `Token` | type alias | `(typeof TOKENS)[number] export type Colors = Record<Token, string> export interface Theme…` |
| `Colors` | type alias | `Record<Token, string> export interface Theme { id: string name: string builtin: boolean c…` |
| `BUILTIN_THEMES` | `Theme[]` | `[…]` |
| `DEFAULT_THEME_ID` | — | `'turquoise'` |
| `CONTRAST_PAIRS` | `[Token, Token, number][]` | `[…]` |



---

## Functions and Classes


### Theme

![Type: Abstract](https://img.shields.io/badge/Type-Abstract-purple) ![Attributes: 4](https://img.shields.io/badge/Attributes-4-blue)

#### Description

Represents a named theme configuration used by the application, uniquely identified by an id and carrying a human-readable name.

As a core data interface in src/theme.ts, Theme defines the shape of theme objects used throughout the module for managing and applying visual styles. It standardizes how theme identity, origin, and color information are represented and exchanged.

Responsibilities:
- Provide a unique identifier (id) and human-friendly name for a theme.
- Flag whether the theme is built into the application (builtin) or user-defined.
- Contain all color-related settings through the colors property to be consumed by styling code.
- Serve as a simple data holder that can be passed around to apply or persist visual appearance choices.

#### Attributes

| Attribute | Type | Visibility | Description |
| --- | --- | --- | --- |
| `id` (class) | `string` | 🔓 public | Class attribute id |
| `name` (class) | `string` | 🔓 public | Class attribute name |
| `builtin` (class) | `boolean` | 🔓 public | Class attribute builtin |
| `colors` (class) | `Colors` | 🔓 public | Class attribute colors |

---



### hexToRgb

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def hexToRgb(hex: string) -> [number, number, number]:
```

#### Description

Convert a hexadecimal color string into its RGB components.

The function parses the provided hex color code and returns the corresponding red, green, and blue channel values as numbers.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `hex` | `string` | ✅ | — |

#### Returns

**Type:** `[number, number, number]`

—

#### Complexity

Not analyzed

---



### luminance

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def luminance(hex: string) -> number:
```

#### Description

Calculates the perceived luminance of a color specified by a hexadecimal color string.

It converts the hex color to its RGB components and computes a single luminance number representing brightness.


hex is a hexadecimal color string (e.g., "#RRGGBB" or possibly shorthand forms) that identifies the color whose luminance will be computed.

Returns a numeric luminance value (typically a normalized brightness measure for the provided color, e.g., on a scale where 0 is darkest and 1 is brightest).

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `hex` | `string` | ✅ | — |

#### Returns

**Type:** `number`

Returns a numeric luminance value (typically a normalized brightness measure for the provided color, e.g., on a scale where 0 is darkest and 1 is brightest).

#### Complexity

Not analyzed

---



### contrast

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def contrast(a: string, b: string) -> number:
```

#### Description

Calculates the WCAG contrast ratio between two colors, returning a value on the 1 to 21 scale.

The function is intended to help assess whether color combinations meet accessibility thresholds (for example, 4.5 is the recommended minimum for normal text).


a and b are strings representing colors (for example hex or other CSS color formats) to be compared for contrast.

A number giving the computed contrast ratio between the two input colors according to the WCAG scale.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `a` | `string` | ✅ | — |
| `b` | `string` | ✅ | — |

#### Returns

**Type:** `number`

A number giving the computed contrast ratio between the two input colors according to the WCAG scale.

#### Complexity

Not analyzed

---



### applyTheme

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def applyTheme(theme: Theme):
```

#### Description

Applies the provided Theme to the application or UI by updating the runtime styling and theme-related settings.

It takes the supplied Theme object and maps its values to the relevant CSS variables, style tokens, or internal theme state so the new appearance takes effect immediately.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `theme` | `Theme` | ✅ | — |

#### Complexity

Not analyzed

---



### parseTheme

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def parseTheme(raw: unknown) -> Theme | null:
```

#### Description

Validates an imported theme (typically parsed from a .json file) and converts it into a Theme object when valid.

It checks the raw input structure and contents to ensure they meet the expected Theme shape and returns null if validation fails.


raw is the untyped input to validate (for example the result of JSON.parse on a theme file); the function inspects this value to determine whether it conforms to the Theme shape.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `raw` | `unknown` | ✅ | — |

#### Returns

**Type:** `Theme | null`

—

#### Complexity

Not analyzed

---



### loadCustomThemes

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def loadCustomThemes() -> Theme[]:
```

#### Description

Loads and returns the set of custom themes available to the application.

The function gathers or constructs Theme objects representing those custom themes and returns them as an array.

#### Returns

**Type:** `Theme[]`

—

#### Complexity

Not analyzed

---



### saveCustomThemes

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```typescript
def saveCustomThemes(themes: Theme[]):
```

#### Description

Saves an array of custom Theme objects so they are recorded for later use by the application.

The function takes the provided Theme[] and persists or updates the application's stored custom themes.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `themes` | `Theme[]` | ✅ | — |

#### Complexity

Not analyzed

---



---

## Navigation

**↑ Parent Directory:** [Go up](./README.md)

---

*This documentation was automatically generated by AI ([Woden DocBot](https://github.com/marketplace/ai-document-creator)) and may contain errors. It is the responsibility of the user to validate the accuracy and completeness of this documentation.*
