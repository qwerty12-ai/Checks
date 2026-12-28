# Checks

**Know what you're checking.**

A lightweight, client-side bulk validator for Indian Corporate Identification Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

Paste multiple identifiers, validate their structure, understand formatting errors, and inspect the information encoded in valid CINs — all in one place.

<p align="center">
  <a href="https://checks-blush.vercel.app/"><strong>Live Demo →</strong></a>
</p>

---

## Overview

Checks helps you validate CINs and LLPINs in bulk without manually inspecting each identifier.

Instead of checking identifiers one at a time, provide a list with one identifier per line. Checks classifies each entry, validates its structure, and presents the results in an organized interface.

For valid CINs, it also decodes the information represented by their individual segments.

**Checks is entirely client-side.** Your identifiers are processed in the browser without requiring an account, backend service, or external validation API.

## Features

- **Bulk validation** — Process multiple CINs and LLPINs in a single batch.
- **Automatic classification** — Identify CINs, LLPINs, and unrecognized inputs.
- **Detailed validation feedback** — Understand exactly which structural requirements an invalid identifier fails.
- **CIN decoding** — Inspect listing status, industry code, state, incorporation year, company type, and registration number.
- **CIN anatomy** — View the individual segments of a CIN, with problematic segments highlighted.
- **Result filtering** — Filter results by valid, invalid, and unrecognized status.
- **Copy results** — Copy individual identifiers or all currently displayed results.
- **CSV export** — Download the displayed results, including validation issues and available decoded CIN information.
- **Draft persistence** — Input is automatically saved in browser local storage and restored on a subsequent visit.
- **Responsive interface** — Designed to work across desktop and smaller screens.

## How it works

1. Open [Checks](https://checks-blush.vercel.app/).
2. Paste your identifiers into the input area, one per line.
3. Select **Validate**.
4. Review the batch summary and individual results.
5. Filter, copy, expand details, or export the results as CSV.

Blank lines and leading or trailing whitespace are ignored during batch processing. Original line numbers are preserved.

## Identifier validation

### CIN — Corporate Identification Number

A CIN is expected to contain exactly 21 characters.

Checks validates its structural segments:

| Segment | Length | Description |
|---|---:|---|
| Listing status | 1 | Listed (`L`) or Unlisted (`U`) |
| Industry code | 5 | Five numeric digits |
| State code | 2 | Two uppercase letters |
| Incorporation year | 4 | Four digits, within the permitted year range |
| Company type | 3 | Company classification code |
| Registration number | 6 | Six numeric digits |

A structurally valid CIN can be decoded to display its available information.

The decoder includes mappings for recognized state codes and company type codes. Unmapped codes are retained and displayed rather than silently discarded.

### LLPIN — Limited Liability Partnership Identification Number

Checks validates the expected eight-character structure:

| Segment | Length | Description |
|---|---:|---|
| Prefix | 3 | Uppercase alphabetic characters |
| Separator | 1 | Hyphen (`-`) |
| Serial number | 4 | Numeric digits |

For example:

```text
AAA-1234
```

Invalid LLPINs receive specific feedback for problems such as incorrect length, prefix, separator, or serial number.

### Unrecognized inputs

Inputs that do not match a recognized CIN or LLPIN shape are classified as **Unrecognized**.

These are kept separate from structurally invalid identifiers so that users can distinguish malformed identifiers from inputs that do not resemble either supported format.

## Technology stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript 6 | Type-safe application and domain logic |
| Vite 8 | Development server and production build |
| Tailwind CSS 4 | Styling and responsive design |
| Lucide React | Interface icons |
| Vitest | Automated testing |
| React Testing Library | Component and interaction testing |

## Project structure

```text
Checks/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── input/
│   │   ├── layout/
│   │   └── results/
│   ├── domain/
│   │   ├── batch/
│   │   ├── cin/
│   │   └── llpin/
│   ├── test/
│   ├── App.tsx
│   ├── App.test.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── LICENSE
```

### Architecture

The application separates domain logic from the presentation layer.

- **`domain/cin/`** — CIN structural validation, constants, types, and decoding.
- **`domain/llpin/`** — LLPIN structural validation and types.
- **`domain/batch/`** — Identifier classification, batch processing, and result types.
- **`components/input/`** — Identifier input and validation controls.
- **`components/results/`** — Result summaries, individual results, filtering, copying, and CSV generation.
- **`components/layout/`** — Shared application header and footer.
- **`App.tsx`** — Application state and coordination between input, processing, and results.

The batch processor reuses the domain validators rather than duplicating validation rules inside React components.

## Getting started

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/qwerty12-ai/Checks.git
cd Checks
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will provide a local development URL in the terminal.

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript build checks and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run the complete test suite once |

## Testing

The project uses Vitest and React Testing Library.

The test suite covers:

- CIN structural validation.
- CIN decoding.
- LLPIN structural validation.
- Identifier classification.
- Mixed CIN and LLPIN batch processing.
- Application-level result rendering and filtering.

Run the complete suite with:

```bash
npm run test:run
```

Run the production build with:

```bash
npm run build
```

## Deployment

Checks is deployed using Vercel and connected to its GitHub repository.

**Live application:** https://checks-blush.vercel.app/

The production build uses:

| Setting | Value |
|---|---|
| Framework | Vite |
| Install command | `npm install` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Environment variables | None required |

Updates pushed to the connected production branch are automatically deployed by Vercel.

## Scope and limitations

Checks validates identifier **format and structure only**.

It does not:

- Verify whether a company or LLP actually exists.
- Query the Ministry of Corporate Affairs (MCA) registry.
- Confirm whether an entity is currently active.
- Verify the authenticity or ownership of an identifier.
- Guarantee that a structurally valid identifier has been officially issued.

A valid result means that the identifier passes the structural checks implemented by this application. It does not establish its existence or current legal status.

**Always verify official company and LLP information through the appropriate MCA records when registry-level confirmation is required.**

## License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Built with React, TypeScript, and Vite.
  <br />
  <strong>Checks — Know what you're checking.</strong>
</p>