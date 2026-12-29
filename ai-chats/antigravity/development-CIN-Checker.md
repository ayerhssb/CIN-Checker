FILESURE CIN / LLPIN CHECKER

Act as a senior full-stack engineer, software architect, UI/UX designer, and QA engineer. Your task is to build a complete, production-quality web application for the FileSure technical assignment.

You must implement the entire project, including the frontend, validation engine, edge-case handling, tests, documentation, and deployment preparation.

Do not stop after creating a basic UI or a project structure. The application must be fully functional.

---

# 1. PROJECT OBJECTIVE

Build a web application that accepts multiple Indian company identification numbers and LLP identification numbers and validates them.

The application must support:

- CIN — Corporate Identification Number.
- LLPIN — Limited Liability Partnership Identification Number.

Users should be able to paste multiple identifiers, one per line, and validate all of them in one operation.

For every input, the application must display:

1. Whether the identifier passes format and structural validation.
2. Whether it is a CIN, LLPIN, or unknown identifier.
3. Relevant parsed information.
4. Specific validation errors, if any.
5. Warnings or uncertain classifications, where applicable.

The application should look like a professional SaaS product built for company-information and compliance workflows.

**Important:** This is a format and structural validation tool, not a live MCA verification service. Never claim that an identifier belongs to an existing, active, registered, or officially verified company unless an actual authoritative verification API has been integrated.

---

# 2. REQUIRED TECHNOLOGY STACK

Use the following stack:

### Frontend
- Next.js with App Router.
- React.
- TypeScript with strict mode enabled.
- Tailwind CSS.
- shadcn/ui where useful.
- Lucide React icons.

### Validation and business logic
- Pure TypeScript functions.
- No backend required for the core functionality.
- No database required.
- No paid external APIs.

### Testing
- Vitest for unit tests.
- React Testing Library for component tests where useful.
- Playwright for important end-to-end flows.

### Deployment
- Vercel.

Keep the validation engine independent of React components. It should be reusable, testable, and easy to maintain.

Do not introduce unnecessary technologies, services, or dependencies.

---

# 3. FIRST: INSPECT THE EXISTING PROJECT

Before writing code:

1. Inspect the existing repository and its folder structure.
2. Check whether a Next.js project already exists.
3. Inspect the existing package.json, dependencies, configuration, and source files.
4. Reuse existing working code where appropriate.
5. Do not unnecessarily delete or overwrite existing files.
6. If the repository is empty, initialize the project using the required stack.
7. Identify any existing issues before making changes.

After inspection, briefly explain the implementation approach and then start implementing.

Do not wait for my approval after every phase. Continue independently unless you encounter a genuinely blocking issue.

---

# 4. CIN VALIDATION — CORE REQUIREMENT

A CIN generally follows this 21-character structure:

L17110MH1973PLC019786

Breakdown:

| Position | Length | Meaning |
|---|---:|---|
| 1 | 1 | Listing status |
| 2–6 | 5 | Industry code |
| 7–8 | 2 | State code |
| 9–12 | 4 | Incorporation year |
| 13–15 | 3 | Ownership/company category code |
| 16–21 | 6 | Registration sequence |

### 4.1 CIN format

Use this base regular expression:

`^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$`

The validator must:

- Trim leading and trailing whitespace.
- Convert input to uppercase.
- Validate the exact length.
- Validate every character position.
- Reject invalid characters.
- Identify incorrect sections precisely.
- Never silently modify the identifier other than trimming whitespace and converting to uppercase.

### 4.2 Listing status

The first character represents listing status:

- `L` → Listed.
- `U` → Unlisted.

Keep this separate from the company ownership classification.

Do not confuse a public limited company with a listed company.

For example, an identifier beginning with `U` may still contain the `PLC` ownership code.

### 4.3 Industry code

The industry code consists of five numeric digits.

Extract and display it as a string.

Important:

- Do not assume that the code proves the company's current business activity.
- Do not claim to have verified the official NIC classification unless an authoritative, versioned classification dataset is actually included.
- A structurally correct five-digit code can pass the format check without claiming its business meaning has been verified.

### 4.4 State codes

Implement state and territory codes using a separate data file, not a large hardcoded conditional statement.

Use this current-reference mapping:

| Code | State / UT |
|---|---|
| AN | Andaman and Nicobar Islands |
| AP | Andhra Pradesh |
| AR | Arunachal Pradesh |
| AS | Assam |
| BR | Bihar |
| CG | Chhattisgarh |
| CH | Chandigarh |
| DD | Daman and Diu |
| DH | Dadra and Nagar Haveli |
| DL | Delhi |
| GA | Goa |
| GJ | Gujarat |
| HP | Himachal Pradesh |
| HR | Haryana |
| JH | Jharkhand |
| JK | Jammu and Kashmir |
| KA | Karnataka |
| KL | Kerala |
| LA | Ladakh |
| LD | Lakshadweep |
| MH | Maharashtra |
| ML | Meghalaya |
| MN | Manipur |
| MP | Madhya Pradesh |
| MZ | Mizoram |
| NL | Nagaland |
| OD | Odisha |
| PB | Punjab |
| PY | Puducherry |
| RJ | Rajasthan |
| SK | Sikkim |
| TN | Tamil Nadu |
| TR | Tripura |
| TS | Telangana |
| UK | Uttarakhand |
| UP | Uttar Pradesh |
| WB | West Bengal |

Also account for historical or alternate codes in a separate mapping:

- `OR` → Odisha / Orissa (historical).
- `DN` → Dadra and Nagar Haveli (historical).
- `UA` → Uttarakhand (historical).
- `TG` → Telangana (alternate; its CIN-specific use is not established by the available authoritative references).

Do not silently replace these codes with current ones.

For historical or uncertain codes:
- Preserve the original code.
- Display the associated state name where supported.
- Add an explanatory warning.
- Use `review_required` when the code cannot confidently be classified.
- Never claim that a historical code is valid for every incorporation year.

Keep state metadata structured, for example:

`code`, `name`, `category`, `status`, `notes`, and `source`.

Do not reject a CIN solely because it contains an unfamiliar but correctly positioned two-letter state code. Explain the issue as an unsupported or unrecognized state code.

### 4.5 Incorporation year

Extract the four-digit year from positions 9–12.

Validation rules:

- Reject `0000`.
- Reject a year later than the current calendar year.
- Do not impose an arbitrary minimum year of 1956.
- Do not claim that a plausible year proves the company was incorporated in that year.

Display the extracted year separately.

### 4.6 Ownership/company category codes

Use the following research-backed mapping:

| Code | Description |
|---|---|
| GOI | Union Government company |
| SGC | State Government company |
| PLC | Public limited Indian non-government company |
| PTC | Private limited Indian non-government company |
| FLC | Public limited foreign company incorporated in India |
| FTC | Private limited foreign company incorporated in India |
| ULL | Unlimited liabilities public |
| ULT | Unlimited liabilities private |
| GAP | Guarantee and Association public |
| GAT | Guarantee and Association private |
| NPL | Section 25 company |

Important research caveat:

One government manual describes `FLC` differently as a financial lease company. Other government statistical references describe it as a public limited foreign company incorporated in India.

Use the MoSPI / government statistical interpretation above as the primary mapping, and document this discrepancy in the code or README.

Do not add `OPC` merely because it is a recognized legal company category. It is not present in the researched CIN ownership-code lists.

For an unknown three-letter ownership code:
- Do not invent a description.
- Preserve the code.
- Show "Unrecognized ownership code".
- Return `review_required` rather than claiming a definite invalid company.

### 4.7 Government ownership classification

Where the mapping supports it, derive:

- `GOI` → Union Government.
- `SGC` → State Government.
- `PLC` and `PTC` → Indian non-government.
- `FLC` and `FTC` → Foreign company incorporated in India; government ownership is not encoded by this classification.
- `ULL`, `ULT`, `GAP`, `GAT`, and `NPL` → Government ownership not encoded.

Do not assume that every public company is government-owned.

Do not infer government ownership from the listing-status character.

---

# 5. LLPIN VALIDATION

LLPIN is the identification number used for Limited Liability Partnerships.

The conventional format to implement is:

`AAA-1234`

Where:
- First three characters are uppercase letters.
- The separator is a hyphen.
- Final four characters are digits.

Use this canonical regular expression:

`^[A-Z]{3}-[0-9]{4}$`

### Optional convenience normalization

You may also accept the compact format:

`AAA1234`

Normalize it to:

`AAA-1234`

But:
- Add a warning that the separator was automatically normalized.
- Preserve the original input.
- Clearly show the normalized value.

Important research limitation:

The available MCA lookup pages confirm that LLPIN is an official identifier but do not provide a definitive technical grammar specification. Treat this as a conventional format check, not a guarantee of official MCA acceptance.

Do not invent meanings for LLPIN prefixes.

Do not extract or display:
- Incorporation year.
- State.
- Listing status.
- Company ownership type.

These details are not encoded in the conventional LLPIN format.

Do not claim that a format-valid LLPIN exists in the MCA database.

---

# 6. INPUT HANDLING AND BATCH VALIDATION

This is one of the most important parts of the application.

Users must be able to enter multiple identifiers in a multiline textarea.

Example:

`L17110MH1973PLC019786`

`U12345DL2010PTC123456`

`AAA-1234`

`ABC1234`

`INVALID123`

### Input requirements

1. One identifier per line.
2. Support mixed CIN and LLPIN input.
3. Trim whitespace around each line.
4. Convert identifiers to uppercase for validation.
5. Ignore blank lines.
6. Preserve the original input for display.
7. Preserve line numbers for error reporting.
8. Validate each line independently.
9. One invalid identifier must not prevent other identifiers from being validated.
10. Show useful feedback for an empty input.
11. Support duplicate identifiers.
12. Do not silently remove duplicate entries.

### Reasonable input limits

Implement these limits:

- Maximum 500 non-empty identifiers per batch.
- Maximum 100 characters per line.
- Maximum 50 KB of total pasted input.

Display clear messages when a limit is exceeded.

Do not freeze the browser when validating a large batch.

### Identifier detection

For each non-empty line:

1. Normalize the input.
2. Determine whether it resembles a CIN or LLPIN.
3. Route it to the appropriate validator.
4. If neither pattern can be identified, return `UNKNOWN`.
5. Return detailed errors rather than a generic "Invalid input".

---

# 7. RESULT MODEL AND VALIDATION STATUS

Use a consistent TypeScript result model.

Implement a type similar to:

```ts
export interface IdentifierResult {
  id: string;
  lineNumber: number;

  originalInput: string;
  normalizedValue: string;

  identifierType: "CIN" | "LLPIN" | "UNKNOWN";

  status: "valid" | "invalid" | "review_required";

  errors: string[];
  warnings: string[];

  parsed: {
    listingStatus?: "Listed" | "Unlisted";

    industryCode?: string;

    stateCode?: string;
    stateName?: string;

    incorporationYear?: number;

    ownershipCode?: string;
    ownershipDescription?: string;

    broadCompanyType?: string;
    governmentOwnership?: string;

    registrationNumber?: string;

    llpPrefix?: string;
    llpSequence?: string;
  };

  verification: {
    level: "format_only";
    mcaVerified: false;
  };
}
```

You may improve the interface if necessary, but maintain clear types and consistent output.

### Status definitions

`valid`:
- All supported structural checks passed.
- No unresolved validation issues remain.

`invalid`:
- A definite format or semantic validation error exists.

`review_required`:
- The identifier is structurally plausible but contains an unsupported, historical, or uncertain classification that cannot be confidently validated.

Warnings do not automatically make an identifier invalid.

For example:
- A recognized historical state code may produce a warning.
- An automatically normalized LLPIN may produce a warning.
- An unknown ownership code may produce `review_required`.

Never label an identifier as officially verified.

---

# 8. APPLICATION FEATURES

Implement all the following features.

## 8.1 Main input section

Include:
- Multiline textarea.
- Clear placeholder instructions.
- Example identifiers.
- Validate button.
- Clear/reset button.
- Sample input button.
- Character or entry count where useful.

## 8.2 Results summary

After validation, show summary cards for:

- Total identifiers.
- Valid.
- Invalid.
- Review required.
- CIN count.
- LLPIN count.

All numbers must be derived from actual validation results.

Do not hardcode example statistics.

## 8.3 Results table

Create a professional, responsive results table.

Recommended columns:

| Column | Content |
|---|---|
| # | Original line number |
| Identifier | Normalized identifier |
| Type | CIN / LLPIN / Unknown |
| Status | Valid / Invalid / Review required |
| Listing | Listed / Unlisted / — |
| State | State name / — |
| Year | Incorporation year / — |
| Company type | Ownership/category description |
| Details | Expandable validation information |

Use a compact table on desktop.

On smaller screens, use responsive cards or a controlled horizontal-scroll layout.

## 8.4 Expandable details

When a user opens a result, display:

- Original input.
- Normalized input.
- Identifier type.
- Validation status.
- All parsed fields.
- Errors.
- Warnings.
- Explanation of the validation result.
- A visible note that MCA verification was not performed.

Do not show irrelevant CIN fields for LLPINs.

## 8.5 Search and filters

Implement:
- Search by identifier.
- Filter by status.
- Filter by identifier type.
- Filter valid results.
- Filter invalid results.
- Filter review-required results.

Filters must update the visible results without rerunning validation.

## 8.6 Sorting

Allow sorting by:
- Identifier.
- Status.
- Type.
- Incorporation year.

Sorting must not modify the underlying original input or validation results.

## 8.7 Copy functionality

Allow:
- Copying an individual identifier.
- Copying all normalized identifiers.
- Copying validation details if practical.

Show clear success or failure feedback.

## 8.8 Export functionality

Implement:

**CSV export**
- Include original input.
- Include normalized identifier.
- Include identifier type.
- Include status.
- Include parsed fields.
- Include errors and warnings.

**JSON export**
- Export the structured validation results.
- Preserve arrays for errors and warnings.
- Preserve the verification metadata.

Ensure CSV output:
- Escapes commas, quotes, and newlines correctly.
- Does not break when error messages contain punctuation.
- Protects against spreadsheet formula injection by safely handling values beginning with `=`, `+`, `-`, or `@`.

Use meaningful filenames, for example:

`filesure-validation-results.csv`

`filesure-validation-results.json`

## 8.9 Reset functionality

The reset button must:
- Clear the input.
- Clear previous results.
- Reset filters.
- Reset sorting.
- Return the interface to its initial state.

Ask for confirmation only if the user has already entered substantial data and clearing it could be accidental.

---

# 9. UI/UX DESIGN REQUIREMENTS

The application must look polished and professional, not like a basic college project.

Build a clean compliance / fintech SaaS interface.

### Brand direction

Product name: **FileSure**

Suggested tagline:

"Validate company identifiers with clarity."

Design direction:
- Premium SaaS.
- Minimal.
- Trustworthy.
- Modern.
- Clean typography.
- Strong spacing and alignment.
- Subtle shadows and borders.
- Clear information hierarchy.

### Color direction

Use a restrained palette:

- Deep navy for primary text and navigation.
- Blue for primary actions and highlights.
- White or very light grey backgrounds.
- Green for successful validation.
- Red for invalid results.
- Amber for review-required results.

Do not overuse gradients, animations, or decorative elements.

### Suggested page layout

**Header**
- FileSure logo or text wordmark.
- CIN / LLPIN Checker label.
- Small description.
- Optional "Format validation only" indicator.

**Hero section**
- Clear title.
- Short explanation.
- Trustworthy visual hierarchy.

**Main workspace**
- Input panel.
- Instructions.
- Example button.
- Validate button.

**Summary section**
- Total.
- Valid.
- Invalid.
- Review required.

**Results section**
- Search.
- Filters.
- Export controls.
- Results table.
- Expandable details.

**Footer**
- FileSure.
- Short explanation.
- Disclaimer about MCA verification.

### Visual details

Use:
- Lucide icons.
- Consistent border radius.
- Consistent spacing.
- Proper typography.
- Accessible contrast.
- Clear hover and focus states.
- Subtle transitions.
- Responsive layouts.

Avoid:
- Excessive gradients.
- Random colors.
- Too many cards.
- Huge empty spaces.
- Overly complicated navigation.
- Unnecessary charts.
- Fake company data.
- Fake testimonials.
- Fake verification badges.

### Interaction states

Design all of these:
- Initial empty state.
- Input populated state.
- Validation in progress.
- Results loaded.
- All valid.
- All invalid.
- Mixed results.
- No search matches.
- Empty input.
- Input limit exceeded.
- Export success.
- Export failure.
- Clipboard success/failure.

The application should feel complete even when no results are available.

---

# 10. ARCHITECTURE AND FOLDER STRUCTURE

Use a clean, maintainable folder structure similar to:

```text
filesure/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   ├── validator/
│   │   │   ├── InputPanel.tsx
│   │   │   ├── SummaryCards.tsx
│   │   │   ├── ResultsTable.tsx
│   │   │   ├── ResultCard.tsx
│   │   │   ├── ResultDetails.tsx
│   │   │   ├── ResultFilters.tsx
│   │   │   └── EmptyState.tsx
│   │   │
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── cin/
│   │   │   ├── validate-cin.ts
│   │   │   ├── parse-cin.ts
│   │   │   ├── state-codes.ts
│   │   │   ├── ownership-codes.ts
│   │   │   └── cin-types.ts
│   │   │
│   │   ├── llpin/
│   │   │   └── validate-llpin.ts
│   │   │
│   │   ├── parser/
│   │   │   ├── detect-identifier.ts
│   │   │   └── validate-batch.ts
│   │   │
│   │   ├── export/
│   │   │   ├── export-csv.ts
│   │   │   └── export-json.ts
│   │   │
│   │   └── utils/
│   │       ├── normalize.ts
│   │       └── validation-messages.ts
│   │
│   ├── types/
│   │   └── identifier.ts
│   │
│   └── test/
│       ├── cin.test.ts
│       ├── llpin.test.ts
│       ├── batch.test.ts
│       └── export.test.ts
│
├── e2e/
│   └── validator.spec.ts
│
├── ai-chats/
│   └── README.md
│
├── README.md
├── package.json
├── tsconfig.json
└── ...
```

You may adjust the structure if you have a good architectural reason.

Keep business logic out of UI components.

Do not put all validation logic inside `page.tsx`.

---

# 11. IMPLEMENTATION ORDER

Implement the project in the following order.

Do not jump straight to styling before the validation engine works.

### PHASE 1 — Project setup

1. Inspect the repository.
2. Set up Next.js if needed.
3. Configure TypeScript.
4. Configure Tailwind CSS.
5. Install only necessary dependencies.
6. Configure Lucide icons.
7. Set up the folder structure.
8. Confirm the project starts successfully.

### PHASE 2 — Types and reference data

1. Define the result interfaces.
2. Create state-code mapping.
3. Create ownership-code mapping.
4. Include historical and alternate code metadata.
5. Document uncertain classifications.
6. Avoid duplicated mapping logic.

### PHASE 3 — CIN validator

Implement independent functions for:

- Normalization.
- Length validation.
- Character-position validation.
- Listing-status extraction.
- Industry-code extraction.
- State-code lookup.
- Incorporation-year validation.
- Ownership-code lookup.
- Registration-number extraction.
- Error and warning generation.
- Final status determination.

Return structured results.

### PHASE 4 — LLPIN validator

Implement:

- Normalization.
- Canonical format validation.
- Optional compact-format normalization.
- Error messages.
- Warnings.
- Structured result.

Do not add unsupported LLPIN semantics.

### PHASE 5 — Batch processing

Implement:

- Multiline parsing.
- Blank-line handling.
- Line-number tracking.
- Input limits.
- CIN / LLPIN detection.
- Independent validation.
- Duplicate handling.
- Batch summary calculation.

### PHASE 6 — Frontend

Build the full interface:

- Header.
- Hero section.
- Input panel.
- Validation action.
- Summary cards.
- Results table.
- Expandable result details.
- Search and filters.
- Sorting.
- Copy functionality.
- CSV export.
- JSON export.
- Reset functionality.
- Footer.

### PHASE 7 — Testing and refinement

1. Run unit tests.
2. Run component tests where appropriate.
3. Run end-to-end tests.
4. Fix all TypeScript errors.
5. Fix linting errors.
6. Check responsive layouts.
7. Check keyboard accessibility.
8. Test real user interactions.

### PHASE 8 — Final delivery

1. Verify production build.
2. Prepare README.
3. Prepare deployment instructions.
4. Prepare AI conversation documentation.
5. Prepare submission checklist.
6. Confirm no secrets or unnecessary environment variables are included.

---

# 12. REQUIRED EDGE CASES AND TESTING

Do not only test ideal examples.

Create a proper test suite.

### CIN tests

Test:

1. Correct 21-character structure.
2. Incorrect length.
3. Lowercase input.
4. Leading/trailing whitespace.
5. Invalid first character.
6. Invalid industry-code characters.
7. Invalid state-code characters.
8. Unknown state code.
9. Historical state code.
10. Invalid year `0000`.
11. Future incorporation year.
12. Unknown ownership code.
13. Known ownership code.
14. Invalid registration-number characters.
15. Empty string.
16. Special characters.
17. Unicode lookalike characters.
18. Multiple invalid sections in one identifier.

### LLPIN tests

Test:

1. Canonical `AAA-1234`.
2. Lowercase input.
3. Leading/trailing whitespace.
4. Compact `AAA1234`.
5. Incorrect separator.
6. Missing letters.
7. Too many letters.
8. Too few digits.
9. Too many digits.
10. Special characters.
11. Empty input.
12. Unicode characters.

### Batch tests

Test:

1. Single CIN.
2. Single LLPIN.
3. Mixed CIN and LLPIN.
4. Blank lines.
5. Duplicate identifiers.
6. All valid entries.
7. All invalid entries.
8. Mixed valid and invalid entries.
9. Unknown identifiers.
10. Very large input.
11. Maximum allowed entries.
12. Exceeding maximum entries.
13. Line-number preservation.
14. Multiple blank lines.
15. Whitespace-only lines.

### Export tests

Test:

1. CSV generation.
2. JSON generation.
3. Quotes in fields.
4. Commas in fields.
5. Newlines in fields.
6. Formula-injection protection.
7. Empty results.
8. Results containing errors and warnings.

For every important validation rule, add a unit test.

Do not write tests that merely repeat implementation logic. Verify expected outcomes independently.

---

# 13. IMPORTANT VALIDATION EXAMPLES

Use the following as structural examples for tests and UI demonstrations.

CIN example:

`L17110MH1973PLC019786`

Expected parsed fields:

- Listing status: Listed.
- Industry code: 17110.
- State code: MH.
- State name: Maharashtra.
- Incorporation year: 1973.
- Ownership code: PLC.
- Ownership description: Public limited Indian non-government company.
- Registration number: 019786.

LLPIN example:

`AAA-1234`

Expected:
- Identifier type: LLPIN.
- Conventional format: passed.
- No CIN-specific fields.
- MCA verification: not performed.

Important:
These are structural test examples. Do not represent them as confirmed active or registered records.

---

# 14. ERROR MESSAGES AND USER FEEDBACK

Error messages must be specific and understandable.

Bad:

"Invalid CIN."

Good:

"CIN must contain exactly 21 characters."

Bad:

"Invalid state."

Good:

"State code XY is not present in the supported state-code reference."

Bad:

"Invalid year."

Good:

"Incorporation year cannot be 0000."

For uncertain cases, explain why manual review is required.

Do not expose raw stack traces or technical exceptions to users.

Use appropriate toast notifications or inline messages.

---

# 15. SECURITY, PRIVACY, AND RELIABILITY

The application does not need a backend for the requested functionality.

Therefore:

- Process identifiers locally in the browser.
- Do not send pasted identifiers to third-party services.
- Do not store user input unnecessarily.
- Do not use local storage for sensitive pasted data unless there is a clear requirement.
- Do not introduce authentication without a requirement.
- Do not add fake API calls.
- Do not expose environment secrets.
- Do not use `dangerouslySetInnerHTML` for user-provided content.
- Protect CSV exports against formula injection.
- Handle errors gracefully.

The UI should clearly explain that validation is performed locally and that no live MCA lookup is being performed.

---

# 16. README AND DOCUMENTATION

Create a detailed README.md.

It must contain:

1. Project title.
2. Project overview.
3. Problem statement.
4. Main features.
5. Technology stack.
6. Architecture overview.
7. Folder structure.
8. CIN structure explanation.
9. LLPIN format assumptions.
10. State-code mapping approach.
11. Ownership-code mapping approach.
12. Validation status definitions.
13. Known limitations.
14. MCA verification disclaimer.
15. Local installation instructions.
16. Development commands.
17. Testing instructions.
18. Production build instructions.
19. Deployment instructions.
20. Live deployment URL placeholder.
21. GitHub repository URL placeholder.

Include the important research caveats:

- Structural validation is not MCA verification.
- LLPIN grammar is treated as conventional because the exact official technical grammar was not established from the available references.
- Historical state-code support has limitations.
- The FLC description differs between government references.
- Industry codes are not proof of current business activity.

Include references to the relevant official sources used during research. Do not invent URLs or citations. If a source cannot be verified, say so.

---

# 17. AI CHAT DOCUMENTATION

The assignment requires AI conversation documentation.

Create an `ai-chats/README.md` explaining how AI was used.

Also create a suitable folder structure for conversation exports.

Important:
- Do not fabricate AI conversations.
- Do not invent prompts and claim they were actually used.
- Do not create fake conversation histories.
- Do not misrepresent AI-generated work as manually written.

As we work through this project, maintain a concise record of the actual prompts, responses, decisions, mistakes, corrections, and review steps that happen during implementation.

Provide Markdown templates if the actual conversation history must be exported manually.

The documentation should demonstrate:
- What AI helped implement.
- Which architectural decisions were made.
- Which assumptions were challenged.
- What mistakes or weaknesses were found.
- How they were corrected.
- What was independently tested.

The final AI documentation must reflect genuine work.

---

# 18. CODE QUALITY REQUIREMENTS

Follow these rules throughout implementation:

1. Use TypeScript strict mode.
2. Avoid `any`.
3. Use reusable components.
4. Keep functions small and focused.
5. Use descriptive variable and function names.
6. Separate validation, parsing, formatting, and UI.
7. Avoid unnecessary dependencies.
8. Avoid duplicated code.
9. Add comments for non-obvious business rules.
10. Handle unexpected input safely.
11. Use semantic HTML.
12. Ensure keyboard accessibility.
13. Avoid unnecessary client components.
14. Use client-side state only where needed.
15. Do not suppress TypeScript errors just to make the build pass.
16. Do not use placeholder functionality for required features.
17. Do not leave important TODO comments instead of implementing features.

Before completing, review the code as if you were an independent senior engineer reviewing a production pull request.

---

# 19. DEPLOYMENT REQUIREMENTS

Prepare the project for Vercel deployment.

Ensure:

- `npm run build` succeeds.
- The application does not depend on localhost URLs.
- No missing environment variables are required for core functionality.
- No secrets are committed.
- All assets load correctly.
- The application works on the deployed URL.
- The application works after refreshing the page.
- No browser console errors remain.
- The application is responsive.

Provide exact Git commands for committing and pushing the project.

Do not claim that the project has been deployed unless deployment has actually succeeded.

---

# 20. FINAL QUALITY CHECK

Before declaring the project complete, verify every item:

### Functionality
- [ ] CIN validation works.
- [ ] LLPIN validation works.
- [ ] Mixed batch input works.
- [ ] Input normalization works.
- [ ] Blank lines are handled.
- [ ] Duplicate entries are preserved.
- [ ] Errors are specific.
- [ ] Warnings are displayed.
- [ ] Review-required status works.
- [ ] Parsed information is correct.
- [ ] Search works.
- [ ] Filters work.
- [ ] Sorting works.
- [ ] Copy works.
- [ ] CSV export works.
- [ ] JSON export works.
- [ ] Reset works.

### Quality
- [ ] Responsive design.
- [ ] Accessible controls.
- [ ] No TypeScript errors.
- [ ] No lint errors.
- [ ] Unit tests pass.
- [ ] End-to-end tests pass.
- [ ] Production build succeeds.
- [ ] No fake MCA verification claims.
- [ ] No fake AI conversation records.

### Submission
- [ ] GitHub repository is ready.
- [ ] README is complete.
- [ ] AI documentation folder is ready.
- [ ] Deployment instructions are complete.
- [ ] Live URL is recorded after deployment.
- [ ] Walkthrough video checklist is prepared.

---

# 21. HOW YOU SHOULD WORK WITH ME

Follow these instructions carefully:

1. First inspect the repository.
2. Explain the implementation approach briefly.
3. Start implementing immediately.
4. Work phase by phase in the order specified above.
5. After each major phase, tell me:
   - What you implemented.
   - Which files you created or modified.
   - Which tests you ran.
   - Whether they passed.
   - What remains.
6. Do not merely provide code snippets. Create and modify the actual project files.
7. Do not stop after giving me instructions.
8. Do not ask unnecessary questions. Make sensible engineering decisions.
9. If something is ambiguous, choose the safest documented interpretation and record the assumption.
10. If you discover an error in your own implementation, fix it rather than hiding it.
11. Do not claim that a feature works until you have tested it.
12. Do not claim deployment success until it is confirmed.

When finished, provide:

- A concise architecture explanation.
- A list of implemented features.
- The final folder structure.
- Test results.
- Any remaining limitations.
- Exact local run commands.
- Exact GitHub push commands.
- Vercel deployment steps.
- A short explanation of how the CIN and LLPIN validation engines work, so I can confidently explain the implementation during the assignment review.

**Start by inspecting the existing project and then implement the complete FileSure CIN / LLPIN Checker.**
Repository Inspection & Implementation Approach

Inspection Findings:


  
The workspace d:\CIN Checker is currently empty.

  
Node.js (v26.15.1), npm.cmd (11.21.3), and Git (2.56.1) are available (PowerShell execution policy blocks npm.ps1, so npm.cmd / npx.cmd will be used).

  

Implementation Approach:


  
Phase 1 — Project Setup: Initialize a Next.js App Router project with TypeScript (strict mode), Tailwind CSS, ESLint, lucide-react, Vitest, React Testing Library, and Playwright.

  
Phase 2 — Types & Reference Data: Define the IdentifierResult model and structured state/UT code mappings (current + historical/alternate) and ownership-code mappings with documented caveats.

  
Phase 3 & 4 — Validation Engines: Build pure, UI-independent TypeScript validators for CIN (21-character structural + semantic checks) and LLPIN (canonical AAA-1234 + optional compact normalization with warnings).

  
Phase 5 — Batch Processing & Export: Implement multiline batch parsing (500-line / 50 KB / 100-char limits, blank-line ignoring, duplicate & line-number preservation) plus CSV (with formula-injection protection) and JSON exporters.

  
Phase 6 — Frontend: Build the FileSure compliance SaaS UI with input panel, summary cards, searchable/filterable/sortable results table, expandable detail drawers, clipboard copy, export controls, and reset.

  
Phase 7 & 8 — Testing & Delivery: Run unit, component, and Playwright E2E tests, verify production build, and write README.md and ai-chats/README.md.

  

Initializing the Next.js project now and waiting for create-next-app to complete.

Initializing Next.js project and installing base dependencies in the background; waiting for completion.

Installing lucide-react, clsx, tailwind-merge, Vitest, React Testing Library, and Playwright; waiting for installation to complete.

All 5 Vitest test suites (28 tests) and TypeScript type-checking passed; waiting for ESLint to finish.

Playwright E2E run started; waiting for test output.

Production build (npm.cmd run build) succeeded; waiting for Playwright Chromium download (at ~70%) to complete before running E2E tests.

Running Playwright end-to-end tests against the Next.js server; waiting for completion.

Updated Playwright to run against http://localhost:3000 (next start); waiting for E2E test result.

Running final verification suite (Vitest, TypeScript, ESLint, and production build); waiting for completion.

The FileSure CIN / LLPIN Checker is complete, tested, and ready for deployment.

Architecture Overview

The application separates all validation, parsing, reference-data, and export logic from the React UI:


  
Validation & Parsing Engine (src/lib/): Pure TypeScript modules with zero React or network dependencies:
  
  

  
CIN validation & parsing: validate-cin.ts, parse-cin.ts, state-codes.ts, ownership-codes.ts, cin-types.ts

  
LLPIN validation: validate-llpin.ts

  
Batch routing & limits: detect-identifier.ts, validate-batch.ts

  
Normalization & exports: normalize.ts, export-csv.ts, export-json.ts

  

  
Shared Types: identifier.ts

  
Frontend UI (src/app/ & src/components/):
  
  

  
App Router shell: layout.tsx, page.tsx, globals.css

  
Layout & Workspace: Header.tsx, Footer.tsx, ValidatorWorkspace.tsx, InputPanel.tsx, SummaryCards.tsx, ResultFilters.tsx, ResultsTable.tsx, ResultCard.tsx, ResultDetails.tsx, StatusBadge.tsx, EmptyState.tsx

  

  
Implemented Features

  
CIN Validation: 21-character length and position-by-position checks, listing status (L/U) independent of ownership, 5-digit industry code extraction, 37 current + 4 historical/alternate state codes (OR, DN, UA, TG), incorporation year checks (0000 and future years rejected; pre-1956 allowed), 11 ownership codes (FLC caveat warning preserved; OPC excluded and marked review_required), government-ownership derivation, and Unicode lookalike detection.

  
LLPIN Validation: Canonical AAA-1234 check and optional compact AAA1234 normalization to AAA-1234 with an explicit warning; no CIN-specific fields invented or displayed.

  
Batch Processing: Multiline input with mixed CIN/LLPIN/Unknown routing, whitespace trimming, uppercase normalization, blank-line ignoring, line-number and duplicate preservation, and enforced limits (500 non-empty entries, 100 chars/line, 50 KB total).

  
UI & Exports: Summary cards, live search, status/type filters, sorting, responsive desktop table + mobile cards, expandable detail panels with explicit MCA non-verification notice, clipboard copy (single row, all normalized, or JSON details), RFC 4180 CSV export with formula-injection protection, JSON export, and confirmation-guarded reset.

  
Documentation: README.md and ai-chats/README.md.

  
Final Folder Structure
text
d:\CIN Checker\
├── ai-chats\
│   ├── exports\.gitkeep
│   └── README.md
├── e2e\
│   └── validator.spec.ts
├── public\
├── src\
│   ├── app\
│   ├── components\
│   │   ├── layout\
│   │   └── validator\
│   ├── lib\
│   │   ├── cin\
│   │   ├── export\
│   │   ├── llpin\
│   │   ├── parser\
│   │   └── utils\
│   ├── test\
│   └── types\
├── package.json
├── playwright.config.ts
├── README.md
├── tsconfig.json
└── vitest.config.mts
Verification & Test Results

All checks passed after the final code edits:

Check	Command	Result
Unit & Component Tests	npm.cmd test	5 test files, 28 tests passed (cin.test.ts, llpin.test.ts, batch.test.ts, export.test.ts, workspace.test.tsx)
TypeScript Check	npx.cmd tsc --noEmit	Passed (0 errors)
ESLint	npm.cmd run lint	Passed (0 errors)
End-to-End Test	npx.cmd playwright test	1 passed (validator.spec.ts)
Production Build	npm.cmd run build	Passed (static / and /_not-found routes built)
Known Limitations

  
Format & Structural Only: No live MCA database lookup is performed.

  
LLPIN Grammar: Treated as a conventional AAA-1234 format check because an official technical grammar specification was not established from available references.

  
Historical State Codes & FLC: Historical/alternate state codes (OR, DN, UA, TG) and unrecognized codes are flagged review_required; FLC carries an advisory warning noting the MoSPI vs. financial-lease manual discrepancy.

  
Exact Local Run Commands
powershell
# Development server
npm.cmd run dev
# Unit & component tests
npm.cmd test
# End-to-end tests (requires production build first or dev server)
npm.cmd run build
npm.cmd run test:e2e
# Production server
npm.cmd start
GitHub Push Commands
powershell
git init
git add .
git commit -m "Implement FileSure CIN / LLPIN Checker"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
Vercel Deployment Steps

  
Push the repository to GitHub using the commands above.

  
Open Vercel and import the GitHub repository.

  
Keep the auto-detected Next.js framework preset (no environment variables are required).

  
Click Deploy and update <VERCEL_DEPLOYMENT_URL_PLACEHOLDER> and <GITHUB_REPOSITORY_URL_PLACEHOLDER> in README.md once live.

  
How the Validation Engines Work (Assignment Review Summary)

  
Batch Intake (validateBatch): Checks total payload size (≤ 50 KB), splits on newlines, ignores blank lines while keeping 1-based line numbers and duplicates, enforces ≤ 500 entries and ≤ 100 chars/line, and routes each line via detectIdentifierType into CIN, LLPIN, or UNKNOWN.

  
CIN Engine (validateCin): Trims and uppercases input, checks ASCII-only and exact 21-character length, slices the 6 structural sections (parseCinSections), validates each section independently so multiple errors in one CIN are all reported, looks up state/UT codes in state-codes.ts and ownership codes in ownership-codes.ts, and assigns invalid (definite errors), review_required (historical/alternate/unrecognized state or ownership code), or valid.

  
LLPIN Engine (validateLlpin): Trims and uppercases input, checks ASCII-only, validates against ^[A-Z]{3}-[0-9]{4}$, optionally normalizes compact AAA1234 to AAA-1234 with a warning while preserving originalInput, and avoids extracting any unsupported CIN-style semantics.

  



  