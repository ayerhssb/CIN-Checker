# FileSure CIN / LLPIN Checker

**A small, local-first tool for checking Indian company identifiers.**

Paste CINs and LLPINs one per line. FileSure checks the structure, explains the parts it recognizes, and calls out anything it cannot confidently classify. This was built as a take-home project for FileSure.

> **Try it:** [cin-checker-seven-rho.vercel.app](https://cin-checker-seven-rho.vercel.app/)  
> **Code:** [github.com/ayerhssb/CIN-Checker](https://github.com/ayerhssb/CIN-Checker)

## A look at the app

![FileSure checker input screen](./screenshots/input-view.png)

![FileSure checker results screen](./screenshots/results-view.png)

## What it does

- Accepts mixed CIN and LLPIN batches, one per line.
- Keeps duplicate entries and original line numbers; ignores blank lines.
- Trims outside whitespace and uppercases ASCII letters for checking.
- Shows a status, identifier type, parsed fields, specific errors, and review warnings for each entry.
- Searches, filters, sorts, copies, and exports results as CSV or JSON.
- Runs in the browser. No identifier is sent to a server by the checker.

Input is capped at 500 non-empty lines, 100 characters per line, and 50 KB total.

## Try it

Paste this sample into the [live app](https://cin-checker-seven-rho.vercel.app/):

```text
L17110MH1973PLC019786
U12345DL2010PTC123456
U12345OR1995PTC001234
U12345MH2018OPC000111
AAA-1234
ABC1234
L17110MH0000PLC019786
INVALID123
```

The sample is for demonstrating structure only. It does not represent live MCA verification. The `OR` and unrecognized `OPC` ownership code should be flagged for review; malformed and zero-year examples should be invalid.

## How validation works

The UI calls a separate, pure TypeScript validation layer, so the CIN/LLPIN rules can be tested independently from React.

### CIN

A CIN is checked as a 21-character string with this shape:

```text
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$
```

| Positions | Meaning | Example |
|---|---|---|
| 1 | Listing status: `L` or `U` | `L` |
| 2–6 | Five-digit industry code | `17110` |
| 7–8 | State / UT code | `MH` |
| 9–12 | Incorporation year | `1973` |
| 13–15 | Ownership / company category code | `PLC` |
| 16–21 | Six-digit registration sequence | `019786` |

Listing status is kept separate from ownership: `U...PLC...` is structurally possible. A five-digit industry segment is checked for shape only; it does not establish a company’s actual business activity.

Current and historical/alternate state-code metadata lives in [`src/lib/cin/state-codes.ts`](./src/lib/cin/state-codes.ts). Historical or uncertain codes are preserved as entered and flagged for review, not silently rewritten. An unfamiliar two-letter code is not treated as a definite format failure.

Ownership codes live in [`src/lib/cin/ownership-codes.ts`](./src/lib/cin/ownership-codes.ts). The supported mapping includes `GOI`, `SGC`, `PLC`, `PTC`, `FLC`, `FTC`, `ULL`, `ULT`, `GAP`, `GAT`, and `NPL`. `OPC` is intentionally not mapped as a CIN ownership code because it is not in the researched CIN code list used for this project; a structurally placed but unrecognized ownership code is preserved and marked `review_required`.

The mapping uses the statistical interpretation of `FLC` as a public limited foreign company incorporated in India. One government manual reportedly uses a different meaning (“financial lease company”), so the validator surfaces this caveat rather than hiding it.

`0000` and future years are rejected. There is no arbitrary minimum year. A plausible year is not proof of an incorporation date.

### LLPIN

The conventional format checked is `AAA-1234`: three letters, a hyphen, and four digits. Compact `AAA1234` is also accepted as a convenience, normalized to `AAA-1234`, and accompanied by a warning. The prefix is not assigned invented meaning.

This is a conventional format check, not confirmation that MCA will accept the identifier. No CIN-specific fields (state, year, listing, or ownership) are extracted from an LLPIN.

### Statuses

- **Valid:** supported structural and reference checks passed.
- **Invalid:** a definite structural or semantic rule failed.
- **Review required:** the structure is plausible, but a historical, alternate, unknown, or unsupported classification needs a person to check it.

The app never checks whether an entity exists, is active, or is registered with MCA.

## Project layout

```text
src/
├── app/                 # Next.js App Router page and styles
├── components/
│   ├── layout/           # Header and footer
│   └── validator/        # Input, results, filters, details, and status UI
├── lib/
│   ├── cin/              # CIN parser, validator, state and ownership mappings
│   ├── llpin/            # LLPIN format validator
│   ├── parser/           # Identifier routing and batch limits
│   ├── export/           # CSV and JSON serialization
│   └── utils/            # Shared normalization helpers
├── test/                # Vitest and React Testing Library tests
└── types/               # Shared result types
e2e/                     # Playwright user-flow tests
screenshots/             # App screenshots
ai-chats/
├── README.md                         # AI-use notes and engineering log
├── antigravity/
│   └── development-CIN-Checker.md
├── chatgpt/
│   └── CIN Checker Blueprint.md
├── github-copilot/
│   └── Improve Validator UX.md
└── exports/                          # Full conversation exports
```

## Run it locally

Requires Node.js 20.9 or later and npm.

```powershell
npm ci
npm run dev
```

Then open `http://localhost:3000`.

## Checks

```powershell
npm test
npm run lint
npx tsc --noEmit
npm run build
npm run test:e2e
```

The Playwright tests use a production server; run `npm run build` first. Install Chromium once with `npx playwright install chromium`.

## Deploy

The app is deployed on Vercel at [https://cin-checker-seven-rho.vercel.app/](https://cin-checker-seven-rho.vercel.app/). To deploy your own copy, import the GitHub repository into Vercel as a Next.js project. The app needs no environment variables or external API credentials.

## Notes before using this for real decisions

- This is **format and structural validation only**, not live MCA verification.
- The exact official technical LLPIN grammar was not established from the available references.
- Historical codes (`OR`, `DN`, `UA`) were not necessarily used for every incorporation period. `TG` is included as alternate/uncertain, not confirmed CIN usage.
- The state and ownership mappings are reference data, not a versioned authoritative MCA dataset. Confirm important classifications with primary records.
- `FLC` has the documented description discrepancy described above.
- Industry-code shape is checked, but no versioned NIC dataset is bundled.

MCA’s public pages were not accessible to automated inspection during development, so this project does not claim that its mappings have been independently confirmed against a live official source. Source institutions referenced during research include the [Ministry of Corporate Affairs](https://www.mca.gov.in/) and the [Ministry of Statistics and Programme Implementation](https://mospi.gov.in/); exact deep links to the relevant source documents were not verified.

## AI use and submission notes

AI was used during implementation, review, testing, and iteration. The project notes and export location are in [`ai-chats/`](./ai-chats/). That engineering log is not a substitute for the assignment’s requested full, unedited AI conversation exports: save the actual exports as Markdown in `ai-chats/exports/` and check that they include your prompts in full before submitting.

The assignment also asks for a short screen-and-camera walkthrough video. Record and submit your own walkthrough; this README is not a script.
