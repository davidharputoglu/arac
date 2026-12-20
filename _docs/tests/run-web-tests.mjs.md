<!-- METADATA: {"source_path": "tests/run-web-tests.mjs", "source_sha": "e8ff92bfd920262be92da9a8f50dd1258d3dacb4", "extraction_quality": "structural", "model": "gpt-5-mini", "generated_at": "2026-12-20T12:25:02Z", "doc_type": "file"} -->
<details>
<summary>Documentation Metadata (click to expand)</summary>

```json
{
  "doc_type": "file_overview",
  "file_path": "tests/run-web-tests.mjs",
  "source_hash": "3fdd1e701c441596e16d70359939da44e6636101ee924e34e9e1d7b7b58c9d81",
  "last_updated": "2026-12-20T12:24:54.932753+00:00",
  "git_sha": "e8ff92bfd920262be92da9a8f50dd1258d3dacb4",
  "tokens_used": 2666,
  "complexity_score": 1,
  "estimated_review_time_minutes": 8,
  "external_dependencies": [
    "node:http",
    "node:fs/promises",
    "node:path",
    "node:url",
    "node:module"
  ]
}
```

</details>

[Documentation Home](../README.md) > [tests](./README.md) > **run-web-tests.mjs**

---

# run-web-tests.mjs

> **File:** `tests/run-web-tests.mjs`

![Complexity: Low](https://img.shields.io/badge/Complexity-Low-green) ![Review Time: 8min](https://img.shields.io/badge/Review_Time-8min-blue)

## 📑 Table of Contents


- [Overview](#overview)
- [Dependencies](#dependencies)
- [Architecture Notes](#architecture-notes)
- [Maintenance Notes](#maintenance-notes)
- [Functions and Classes](#functions-and-classes)

---

## Overview

This module implements the orchestration for running web-based tests against a local HTTP server and exercising a web application's UI flows. It exposes three top-level functions: an async server function that brings up an HTTP server and likely serves static files, a check function that drives a browser page through a set of interactions to validate application behavior, and a docs function that navigates documentation-related UI flows. The file uses Node core modules for HTTP serving, filesystem operations and path/url/module helpers to locate and read files required by the server and tests.

The test flows exercised by the module perform a number of browser-side interactions: listening for page errors, setting file input values, clicking controls for bulk conversion and clearing, selecting languages and themes, opening settings and legal dialogs, editing theme inputs including color pickers, saving theme changes, and expanding license text. These interactions indicate that the check and docs functions automate end-to-end UI scenarios against the server started by the server function while reading files from disk as needed.

## Dependencies

### External Dependencies

| Module | Usage |
| --- | --- |
| `node:http` | import { createServer } from 'node:http' |
| `node:fs/promises` | import { readFile, stat } from 'node:fs/promises' |
| `node:path` | import { extname, join, resolve } from 'node:path' |
| `node:url` | import { fileURLToPath } from 'node:url' |
| `node:module` | import { createRequire } from 'node:module' |

## 📁 Directory

This file is part of the **tests** directory. View the [directory index](./README.md) to see all files in this module.

## Architecture Notes

- implements async handlers (server is async)
- uses Node core modules (http, fs/promises, path, url, module) for server and file operations
- employs browser automation-style interactions (page.on, page.click, page.setInputFiles, page.fill, page.$eval, page.waitForSelector)

## Maintenance Notes

- Provide an async server function that creates and serves files over HTTP for tests to exercise.
- Define a check function that automates UI interactions to validate core conversion, clearing, language selection, and settings workflows.
- Define a docs function that automates documentation and legal-text flows, including opening license text and waiting for it to appear.
- Use Node core APIs for reading files, inspecting filesystem state, and resolving paths to support the server and test flows.


---

## Registered at Module Level

- `page.on('pageerror')`
- `page.setInputFiles('input[type=file]')`
- `page.click('[data-testid=convert-all]')`
- `page.click('text=Tout retirer')`
- `page.setInputFiles('input[type=file]')`
- `page.click('[data-testid=language-select]')`
- `page.click('[data-testid=language-option-fr]')`
- `page.click('[data-testid=open-settings]')`
- `page.click('[data-testid=theme-list] button:nth-child(2)')`
- `page.click('[data-testid=theme-customize]')`
- `page.fill('[data-testid=theme-editor] input:not([type=color])')`
- `page.$eval('[data-testid=theme-editor] input[type=color]')`
- `page.click('[data-testid=theme-editor] >> text=Enregistrer')`
- `page.click('[data-testid=open-legal]')`
- `page.click('text=Lire le texte complet de la licence (anglais)')`
- `page.waitForSelector('[data-testid=license-text]')`



---

## Functions and Classes


### server

![Type: Async](https://img.shields.io/badge/Type-Async-blue)

#### Signature

```javascript
async def server(req, res):
```

#### Description

Async request handler function intended to act as an HTTP server endpoint in the test runner; it receives incoming requests and sends back appropriate responses as part of running web tests in tests/run-web-tests.mjs.

It coordinates request processing and response generation for those tests.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `req` | `Unknown` | ✅ | — |
| `res` | `Unknown` | ✅ | — |

#### Complexity

Not analyzed

---



### check

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```javascript
def check(ok, label):
```

#### Description

Evaluate a single test assertion and record or report its outcome.

The function takes a condition and a descriptive label, then treats the condition as the pass/fail status for that test and handles reporting or bookkeeping accordingly.


ok is the test condition (truthy for a passing test, falsy for a failing test). label is a short string that describes the test and is used in reporting the result.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `ok` | `Unknown` | ✅ | — |
| `label` | `Unknown` | ✅ | — |

#### Complexity

Not analyzed

---



### docs

![Type: Sync](https://img.shields.io/badge/Type-Sync-green)

#### Signature

```javascript
def docs(o):
```

#### Description

docs is a function defined in tests/run-web-tests.mjs that accepts a single argument named o.

Based on its name and location, it is intended to perform documentation-related or test-support operations using that argument, though the exact behavior is not specified by the extracted signature.


o is the sole parameter; its name does not indicate type or structure, so it is likely an options or data object provided to the docs function to control its behavior.

#### Parameters

| Parameter | Type | Required | Description |
| --- | --- | --- | --- |
| `o` | `Unknown` | ✅ | — |

#### Complexity

Not analyzed

---



---

## Navigation

**↑ Parent Directory:** [Go up](./README.md)

---

*This documentation was automatically generated by AI ([Woden DocBot](https://github.com/marketplace/ai-document-creator)) and may contain errors. It is the responsibility of the user to validate the accuracy and completeness of this documentation.*
