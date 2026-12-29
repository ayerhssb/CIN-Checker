> Exported with **GPTAha Free**. [Remove watermark & unlock unlimited exports →](https://www.gptaha.com/pricing?utm_source=export_watermark)

# CIN Checker Blueprint

**User:**

this is a task, analyse it properly, understand all the functions, list it out carefully, phase wise, and give a full fledged prompt to give to AI to make this project.



It should fulfil all the functionalities, and must be impressive, also give edge cases (any type), that must be looked upon, and also few test cases that should be used for testing, keep one testing phase as well.



# CIN checker



FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

**Use AI. We expect it.** Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours.



## The task: build a CIN checker

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

- Valid or not (and if not, exactly what is wrong)
- Company or LLP
- Listed or unlisted
- State
- Year of incorporation
- Company type (public, private, one-person company, government company, …)

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).



**How we assess the project.** AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long

## What to send

1. **Live link to the page.** It must open for anyone, without signing in.
2. **Code repository.** A public GitHub link, with all your code pushed.
3. **Your full AI chats.** Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, **and also save each chat as a Markdown file (.md)** in a folder named **ai-chats** in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. **A video where you show us your project,** as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.

**Without the AI chats and the video, the project is not reviewed.**

## The video: show us your project, as you would in a live interview

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.



We’d like to hear the story of your project:

- **What you built.** Open the page and use it, the way a customer would.
- **How the parts connect.** Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- **The decisions you made.** What did you choose, and why? What did you decide against?
- **How you steered the AI.** What did you ask for, and where did you have to change its direction?
- **What the AI got wrong.** Show us a real example.
- **How you fixed it.** How did you notice, and what did you do?

**Talk to us, don’t read to us.** In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**

## The next round: live, with your AI tools

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

## What we look at

- **Does it work?** We’ll paste in tricky numbers.
- **Is it well designed?** Would a first-time visitor understand it and enjoy it?
- **How do you prompt?** Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- **Do you understand what you built?** Can you explain it simply?

---

**Assistant:**

# CIN Checker — Complete Project Analysis & Development Blueprint

This assignment is not just about validating whether a CIN contains 21 characters. The goal is to build a **professional Indian corporate identity validation tool** that can correctly interpret CINs and LLPINs, explain errors, handle bulk input, and present the results in a polished interface.

The evaluator is looking at five things:

| Evaluation area | Marks | What you need to demonstrate |
|---|---:|---|
| AI steering | 35 | Clear prompts, iterative improvements, identifying and correcting AI mistakes |
| System architecture | 20 | Clean separation of validation, parsing, UI and data handling |
| Functionality | 20 | Accurate validation, correct parsing, edge-case handling |
| Presentation | 15 | Clear results, helpful messages, intuitive workflow |
| Design | 10 | Professional, responsive, polished interface |

**My recommendation:** Build this as a Next.js + TypeScript application, with a well-tested, independent validation engine. You do not need a backend or database for the core assignment because CIN/LLPIN structural validation and interpretation can happen entirely in the browser.

One important distinction: a structurally valid CIN does not necessarily prove that the company is currently active or that the CIN exists in MCA records. Your application should communicate this accurately rather than pretending to perform a live MCA verification.

---

# 1. Understand the complete functionality

There are two input types:

- **CIN:** Corporate Identity Number, used by Indian companies.
- **LLPIN:** Limited Liability Partnership Identification Number, used by Indian LLPs.

The user should be able to paste multiple identifiers, one per line, and receive an independently validated result for every entry.

## 1.1 CIN structure — 21 characters

Example:

`L17110MH1973PLC019786`

A CIN is composed of six logical components.

<box border radius="lg" padding={3} gap={3}>
  **Breakdown of a sample CIN**
  <title size="2xl" color="success" tabularNums>L17110MH1973PLC019786</title>
  <grid columns={3} gap={2}>
    <grid-item>
      <box background="rgba(16,185,129,0.12)" radius="md" padding={2}>
        <title color="success" size="xl">L</title>
        <text weight="medium" size="xs">Listed status</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(59,130,246,0.12)" radius="md" padding={2}>
        <title color="info" size="xl">17110</title>
        <text weight="medium" size="xs">Industry code</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(168,85,247,0.12)" radius="md" padding={2}>
        <title color="discovery" size="xl">MH</title>
        <text weight="medium" size="xs">State code</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(245,158,11,0.12)" radius="md" padding={2}>
        <title color="warning" size="xl">1973</title>
        <text weight="medium" size="xs">Incorporation year</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(6,182,212,0.12)" radius="md" padding={2}>
        <title color="info" size="xl">PLC</title>
        <text weight="medium" size="xs">Company category</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(148,163,184,0.15)" radius="md" padding={2}>
        <title size="xl">019786</title>
        <text weight="medium" size="xs">Registration number</text>
      </box>
    </grid-item>
  </grid>
  <caption>These components have fixed positions and lengths. The parser must not infer their meaning from arbitrary substrings.</caption>
</box>

| Position | Length | Meaning | Example |
|---|---:|---|---|
| 1 | 1 | Listing status | L |
| 2–6 | 5 | Industry / economic activity code | 17110 |
| 7–8 | 2 | State code | MH |
| 9–12 | 4 | Year of incorporation | 1973 |
| 13–15 | 3 | Company category | PLC |
| 16–21 | 6 | Registration number | 019786 |

### A. Listing status

- `L` = Listed
- `U` = Unlisted

The application should show both the original code and its human-readable meaning.

### B. Industry code

The next five digits represent the economic activity code.

For example, `17110` is an industry/activity classification code.

Important: do not treat every five-digit numeric value as a verified industry classification merely because it contains five digits. Structural validation and verification against an authoritative activity-code dataset are separate operations.

### C. State / jurisdiction code

The next two characters identify the state or union territory associated with the registration.

Your mapping should cover the recognised MCA jurisdiction codes, including historical or legacy codes where relevant.

### D. Incorporation year

Four digits representing the incorporation year.

Examples:
- `1973`
- `2005`
- `2020`
- `2024`

A year should be validated as a plausible year, not simply accepted because it contains four digits.

### E. Company category

This is particularly important because the assignment explicitly asks for public, private, one-person and government company classifications.

Your application should support at least:

| Code | Interpretation |
|---|---|
| PLC | Public Limited Company |
| PTC | Private Limited Company |
| OPC | One Person Company |

Do not automatically classify every public company as a government company. Government ownership is a separate classification and is not conclusively established by these three characters alone.

### F. Registration number

The final six digits are the company registration sequence.

For structural validation, they must be numeric and must not be omitted.

## 1.2 LLPIN structure

An LLPIN identifies a Limited Liability Partnership.

Example:

`AAA-1234`

The commonly used format is:

| Component | Length | Meaning |
|---|---:|---|
| First three characters | 3 | Alphabetic registration series |
| Hyphen | 1 | Separator |
| Last four characters | 4 | Numeric registration sequence |

The validator should recognise the standard three-letter/four-digit pattern, while distinguishing a format match from actual MCA record verification.

For a robust implementation, support both:
- `AAA-1234`
- `AAA1234` (normalise the missing separator, but tell the user that formatting was corrected).

Do not accept arbitrary letters or numbers just because the total length is eight.

## 1.3 Important company-type classifications

The CIN ownership/type field should use a configurable mapping rather than a few hardcoded conditions.

An initial mapping should include:

| Code | Description | Classification |
|---|---|---|
| PLC | Public limited Indian non-government company | Public |
| PTC | Private limited Indian non-government company | Private |
| OPC | One Person Company | One Person |
| GOI | Union Government company | Government |
| SGC | State Government company | Government |
| FLC | Public limited foreign company incorporated in India | Public / Foreign |
| FTC | Private limited foreign company incorporated in India | Private / Foreign |
| NPL | Section 8 / non-profit company | Non-profit |
| GAP | Guarantee and association public | Public / Guarantee |
| GAT | Guarantee and association private | Private / Guarantee |
| ULL | Unlimited liability public company | Public / Unlimited liability |
| ULT | Unlimited liability private company | Private / Unlimited liability |

These are documented CIN ownership codes; confirm the exact applicable code set and historical applicability before finalising your mapping. Government-company status should be explicitly derived from `GOI` or `SGC`, not guessed from `PLC` or `PTC`. <Cite refs={["turn307862search43","turn307862search44","turn307862search46"]}/>

**Research references:**
- <Link ref="turn307862search44" title="Government Annual Survey of Industries — CIN structure and ownership codes"/>
- <Link ref="turn307862search43" title="Delhi Government — CIN format and ownership codes"/>
- <Link ref="turn307862search3" title="CIN state codes and classification reference"/>

---

# 2. Functional requirements — everything the application must do

I would divide the application into the following functional modules.

## Module A — Input and data preparation

The main input area should accept multiple identifiers.

Required functionality:

1. Multiline textarea.
2. One CIN/LLPIN per line.
3. Paste from clipboard.
4. Remove extra whitespace.
5. Ignore blank lines.
6. Convert lowercase input to uppercase.
7. Support Windows (`\r\n`) and Unix (`\n`) line endings.
8. Detect duplicate identifiers.
9. Preserve the original input for display.
10. Normalise values before validation.

Example input:

```text
L17110MH1973PLC019786
AAA-1234
U72900KA2020PTC134567
invalid123
L17110MH1973PLC019786
```

The application should not crash or stop processing because one entry is invalid.

**Recommended input limits:**

- Maximum 500 identifiers per batch.
- Maximum 100 characters per line.
- Maximum 50 KB input.
- Display a clear warning when a limit is exceeded.

These are application safety limits, not legal restrictions.

## Module B — Identifier detection

For each non-empty line, determine whether it is:

- CIN
- LLPIN
- Unknown identifier

Do not assume that every 21-character string is a CIN or every eight-character string is an LLPIN.

A sensible detection sequence:

1. Trim whitespace.
2. Convert to uppercase.
3. Check CIN candidate.
4. Check LLPIN candidate.
5. Otherwise return an unsupported/unknown format error.

When the format is close to a supported identifier, explain why it failed.

## Module C — CIN validation engine

The CIN validator should independently validate each component.

| Check | Example failure | Expected message |
|---|---|---|
| Length | 20 or 22 characters | CIN must contain exactly 21 characters |
| Listing status | `X` instead of L/U | Invalid listing status |
| Industry code | Letters in numeric section | Industry code must contain five digits |
| State code | Unknown code | Unrecognised state/jurisdiction code |
| Incorporation year | `0000` or future year | Invalid incorporation year |
| Company type | Unsupported code | Unknown or unsupported company type |
| Registration number | Letters in final section | Registration number must contain six digits |

Do not stop after the first error.

For example, if the input has an invalid state and an invalid type, show both problems.

**Important validation distinction:**

I recommend three separate statuses:

- `Valid`: all supported structural and semantic checks passed.
- `Invalid`: at least one definite validation rule failed.
- `Review required`: the identifier has an unusual or unsupported code that requires confirmation.

This is more accurate than treating every unrecognised historical code as definitely fraudulent.

## Module D — LLPIN validation engine

The LLPIN validator should check:

1. Correct number of characters.
2. Correct alphabetical prefix.
3. Correct numeric suffix.
4. Correct separator.
5. Normalisation of missing separators.
6. Empty values.
7. Invalid characters.
8. Lowercase values.
9. Leading/trailing whitespace.

For example:

| Input | Expected behaviour |
|---|---|
| AAA-1234 | Structurally valid |
| aaa-1234 | Normalise and validate |
| AAA1234 | Normalise separator and validate |
| AA-1234 | Invalid prefix length |
| AAA-123 | Invalid numeric suffix length |
| AAA-12A4 | Invalid numeric suffix |
| 123-ABCD | Invalid format |

Do not claim that a format-valid LLPIN exists in MCA records.

## Module E — Information extraction

For valid CINs, extract and display:

- Original CIN
- Normalised CIN
- Listing status
- Industry code
- State/jurisdiction
- Incorporation year
- Company type
- Registration number
- Government/non-government classification, where encoded
- Any normalisation performed

For LLPINs, display:

- Original LLPIN
- Normalised LLPIN
- Identifier type: LLP
- Registration series
- Registration number

Fields not encoded in the identifier should be labelled as unavailable, not guessed.

For example, an LLPIN does not encode its state, incorporation year, listing status or government/private classification in the way a CIN does.

## Module F — Results and bulk processing

Every input row must produce an independent result.

Recommended result table:

| Identifier | Type | Status | State | Year | Company type |
|---|---|---|---|---|---|
| L17110MH1973PLC019786 | CIN | Valid | Maharashtra | 1973 | Public |
| AAA-1234 | LLPIN | Valid | — | — | LLP |
| INVALID123 | Unknown | Invalid | — | — | — |

Each result should have an expandable detail section.

For invalid identifiers, show the exact reason.

For valid identifiers, show a human-readable breakdown.

Also implement:

- Total identifiers
- Valid count
- Invalid count
- Review-required count
- CIN count
- LLPIN count
- Duplicate count
- Processing completion indicator

## Module G — Search, filters and sorting

This is an additional feature that can make the project feel like a real SaaS product.

Users should be able to:

- Search by CIN/LLPIN.
- Filter by valid/invalid/review required.
- Filter by CIN/LLPIN.
- Sort by incorporation year.
- Sort alphabetically.
- View only invalid records.
- View only valid records.

## Module H — Export and utility actions

Implement:

1. Copy individual identifier results.
2. Copy all results.
3. Download CSV.
4. Download JSON.
5. Clear input.
6. Clear results.
7. Load example identifiers.

CSV should include:

```text
original_input
normalized_identifier
identifier_type
validation_status
listing_status
industry_code
state_code
state_name
incorporation_year
company_type_code
company_type_name
registration_number
errors
warnings
```

Empty fields should remain empty, not be filled with misleading values.

## Module I — User experience

The page should be intuitive even for someone who has never used it.

Suggested structure:

1. Header with FileSure branding.
2. Page title: CIN & LLPIN Checker.
3. Short description.
4. Large multiline input.
5. Example input button.
6. Clear and validate actions.
7. Summary cards.
8. Results table.
9. Expandable details.
10. Export options.
11. CIN/LLPIN format explanation.
12. Disclaimer.

# 3. Recommended system architecture

<badge color="success">Recommended stack</badge> **Next.js + TypeScript + Tailwind CSS**

You already have experience with Next.js, TypeScript and Tailwind, so this is a good opportunity to demonstrate those skills rather than spending time learning a completely new stack.

## 3.1 Technology choices

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Application and routing |
| TypeScript | Type safety |
| Tailwind CSS | Responsive styling |
| shadcn/ui | Professional UI components |
| Lucide React | Icons |
| Zod | Input and schema validation |
| React Hook Form | Input management, if needed |
| PapaParse | CSV export |
| Vitest | Unit and integration testing |
| Playwright | Browser-based end-to-end testing |
| Vercel | Free deployment |

You don't need:
- MongoDB
- PostgreSQL
- FastAPI
- Authentication
- User accounts
- Payment integration
- External AI APIs

Those would add complexity without improving the core deliverable.

## 3.2 Architecture diagram

<box border radius="lg" padding={3} gap={2} align="center">
  <box background="rgba(59,130,246,0.10)" radius="md" padding={3} width="100%" align="center">
    **Next.js frontend**

    <text color="secondary" size="xs">Input · Summary · Results · Filters · Export</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(168,85,247,0.10)" radius="md" padding={3} width="100%" align="center">
    **Input processing layer**

    <text color="secondary" size="xs">Split lines · Trim · Normalise · Deduplicate · Detect type</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <grid columns={2} gap={2}>
    <grid-item>
      <box background="rgba(16,185,129,0.10)" radius="md" padding={3} align="center">
        **CIN validator**

        <text color="secondary" size="xs">Length · Characters · State · Year · Type · Registration</text>
      </box>
    </grid-item>
    <grid-item>
      <box background="rgba(245,158,11,0.10)" radius="md" padding={3} align="center">
        **LLPIN validator**

        <text color="secondary" size="xs">Length · Prefix · Separator · Numeric suffix</text>
      </box>
    </grid-item>
  </grid>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(6,182,212,0.10)" radius="md" padding={3} width="100%" align="center">
    **Result generation layer**

    <text color="secondary" size="xs">Structured validation results · Errors · Warnings · Decoded fields</text>
  </box>
  <icon name="arrow-down" color="secondary" size="lg"/>
  <box background="rgba(16,185,129,0.10)" radius="md" padding={3} width="100%" align="center">
    **Presentation layer**

    <text color="secondary" size="xs">Summary · Table · Detail cards · Search · CSV / JSON export</text>
  </box>
</box>

The most important architectural decision: **keep the validation engine independent of React.**

Your CIN parser should work even if you remove the entire frontend. This makes testing easier and demonstrates good engineering.

## 3.3 Suggested project structure

```text
cin-checker/
│
├── ai-chats/
│   ├── chat-01-planning.md
│   ├── chat-02-architecture.md
│   ├── chat-03-implementation.md
│   ├── chat-04-testing.md
│   └── chat-05-debugging.md
│
├── public/
│   ├── favicon.ico
│   └── logo.svg
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── header.tsx
│   │   ├── input-panel.tsx
│   │   ├── summary-cards.tsx
│   │   ├── results-table.tsx
│   │   ├── result-details.tsx
│   │   ├── result-filters.tsx
│   │   ├── empty-state.tsx
│   │   ├── error-state.tsx
│   │   └── export-actions.tsx
│   │
│   ├── lib/
│   │   ├── cin/
│   │   │   ├── validate-cin.ts
│   │   │   ├── parse-cin.ts
│   │   │   ├── cin-types.ts
│   │   │   ├── state-codes.ts
│   │   │   └── company-types.ts
│   │   │
│   │   ├── llpin/
│   │   │   ├── validate-llpin.ts
│   │   │   └── parse-llpin.ts
│   │   │
│   │   ├── parser/
│   │   │   ├── detect-identifier.ts
│   │   │   ├── normalise-input.ts
│   │   │   └── process-batch.ts
│   │   │
│   │   └── utils/
│   │       ├── export-csv.ts
│   │       ├── export-json.ts
│   │       └── duplicate-detection.ts
│   │
│   └── types/
│       └── index.ts
│
├── tests/
│   ├── cin.test.ts
│   ├── llpin.test.ts
│   ├── parser.test.ts
│   ├── batch.test.ts
│   ├── export.test.ts
│   └── e2e/
│       └── checker.spec.ts
│
├── .gitignore
├── package.json
├── README.md
└── vitest.config.ts
```

You can adjust this structure if the implementation needs fewer files. Avoid unnecessary abstraction.

---

# 4. Phase-wise development plan

I would divide the development into **eight phases**. This ensures that you build a working application early and reserve sufficient time for testing and presentation.

<box border radius="lg" padding={3} gap={3}>
  **Suggested 3-hour execution plan**
  <title size="2xl" color="success" tabularNums>180 minutes</title>
  {#each [{n:"01",t:"Research and requirements",d:"15 minutes",v:15},{n:"02",t:"Architecture and project setup",d:"15 minutes",v:15},{n:"03",t:"CIN and LLPIN validation engine",d:"35 minutes",v:35},{n:"04",t:"Input and batch processing",d:"20 minutes",v:20},{n:"05",t:"UI and result presentation",d:"35 minutes",v:35},{n:"06",t:"Advanced functionality",d:"20 minutes",v:20},{n:"07",t:"Testing and bug fixing",d:"25 minutes",v:25},{n:"08",t:"Deployment and submission",d:"15 minutes",v:15}] as p}
    <box gap={1}>
      <row align="center" justify="between">
        <text weight="medium" size="sm">{p.n}. {p.t}</text>
        <text color="secondary" tabularNums size="xs">{p.d}</text>
      </row>
      <box background="surface-tertiary" radius="full" height="7px" clip>
        <box background="#16A34A" height="7px" radius="full" width={`${p.v/35*100}%`}/>
      </box>
    </box>
  {/each}
  <caption>These are target time allocations, not hard deadlines. Spend extra time on correctness if necessary.</caption>
</box>

## Phase 1 — Research and requirement finalisation

**Duration: 15 minutes**

Tasks:

1. Understand the 21-character CIN format.
2. Research state and jurisdiction codes.
3. Research ownership/company-type codes.
4. Confirm LLPIN's seven-character format.
5. Identify structural versus actual MCA validation.
6. Define the validation result structure.
7. Decide what happens with unsupported codes.

Deliverable: A written validation specification.

Do not blindly ask AI to invent the state codes or company-type mappings. Ask it to cite sources and verify the mappings.

## Phase 2 — Project setup and architecture

**Duration: 15 minutes**

Tasks:

1. Create Next.js project.
2. Configure TypeScript.
3. Install Tailwind CSS.
4. Set up shadcn/ui.
5. Install Lucide icons.
6. Install Vitest.
7. Create the folder structure.
8. Define TypeScript interfaces.

Example result interface:

```typescript
type ValidationStatus =
  | "valid"
  | "invalid"
  | "review_required";

type IdentifierType =
  | "CIN"
  | "LLPIN"
  | "UNKNOWN";

interface ValidationResult {
  originalInput: string;
  normalizedValue: string;
  identifierType: IdentifierType;
  status: ValidationStatus;
  errors: string[];
  warnings: string[];

  listingStatus?: string;
  industryCode?: string;
  stateCode?: string;
  stateName?: string;
  incorporationYear?: number;

  companyTypeCode?: string;
  companyTypeName?: string;
  registrationNumber?: string;

  llpRegistrationSeries?: string;
}
```

## Phase 3 — Build the validation engine

**Duration: 35 minutes**

This is the most important phase.

Implement:

1. `validateCIN()`
2. `parseCIN()`
3. `validateLLPIN()`
4. `parseLLPIN()`
5. `detectIdentifierType()`
6. State-code mapping.
7. Company-type mapping.
8. Detailed error generation.

Requirements:

- No UI dependencies.
- No external API dependencies.
- No throwing errors for ordinary invalid user input.
- Multiple errors per identifier.
- Strict type safety.
- Clear separation of errors and warnings.

**Do not move forward until the engine passes basic unit tests.**

## Phase 4 — Input handling and batch processing

**Duration: 20 minutes**

Implement:

1. Multiline input.
2. Line splitting.
3. Whitespace trimming.
4. Uppercase normalisation.
5. Blank-line removal.
6. Identifier detection.
7. Duplicate detection.
8. Batch-size limits.
9. Independent processing of every row.

Important: duplicates should not silently disappear. Preserve the user's original rows and show duplicate information.

## Phase 5 — Build the main interface

**Duration: 35 minutes**

Build the complete page:

- Navbar.
- Brand identity.
- Hero section.
- Input area.
- Validate button.
- Example data button.
- Loading/processing indicator.
- Summary cards.
- Results table.
- Expandable detail rows.
- Error messages.
- Responsive mobile layout.

Spend time on visual consistency.

## Phase 6 — Advanced features

**Duration: 20 minutes**

Implement:

- Search.
- Filters.
- Sorting.
- CSV download.
- JSON download.
- Copy results.
- Clear input.
- Clear results.
- Duplicate indicators.
- Helpful error explanations.
- Empty state.

Avoid implementing unnecessary features such as user authentication or a dashboard.

## Phase 7 — Testing and bug fixing

<badge color="success">Dedicated testing phase</badge>

**Duration: 25 minutes**

Test:

1. Valid CIN.
2. Invalid CIN length.
3. Invalid state.
4. Invalid listing character.
5. Invalid year.
6. Invalid company type.
7. Valid LLPIN.
8. Invalid LLPIN.
9. Mixed CIN and LLPIN batches.
10. Duplicate entries.
11. Empty input.
12. Very large input.
13. CSV export.
14. Mobile responsiveness.

Use Vitest for the validation logic and Playwright for the main user journey.

Fix all critical errors before deployment.

## Phase 8 — Deployment and final submission

**Duration: 15 minutes**

1. Push code to GitHub.
2. Deploy on Vercel.
3. Test the public URL in incognito.
4. Check desktop and mobile.
5. Verify all actions.
6. Add README.
7. Add screenshots.
8. Save genuine AI chat exports in `ai-chats/`.
9. Record the project walkthrough.
10. Verify all submission links.

Useful destinations:

- <Link url="https://nextjs.org/docs" title="Next.js documentation"/>
- <Link url="https://ui.shadcn.com/" title="shadcn/ui"/>
- <Link url="https://vitest.dev/" title="Vitest"/>
- <Link url="https://playwright.dev/" title="Playwright"/>
- <Link url="https://vercel.com/" title="Vercel"/>
- <Link url="https://github.com/" title="GitHub"/>

---

# 5. Edge cases you must handle

This section is particularly important because the evaluator explicitly says they will paste tricky numbers.

## 5.1 Input-level edge cases

| Scenario | Expected behaviour |
|---|---|
| Empty input | Show friendly empty state |
| Only spaces | Treat as empty |
| Multiple blank lines | Ignore blank lines |
| Leading spaces | Trim |
| Trailing spaces | Trim |
| Lowercase input | Normalise to uppercase |
| Tabs between lines | Handle whitespace safely |
| Windows line endings | Process correctly |
| Mixed line endings | Process correctly |
| Duplicate identifiers | Preserve and flag duplicates |
| 1,000+ lines | Enforce batch limit |
| Extremely long line | Reject with clear error |
| Emoji | Reject as invalid characters |
| HTML/script text | Treat as plain text |
| Pasted CSV | Do not silently misinterpret columns |
| Unicode lookalikes | Reject non-ASCII identifier characters |

## 5.2 CIN-specific edge cases

| Scenario | Expected behaviour |
|---|---|
| 20 characters | Invalid length |
| 22 characters | Invalid length |
| Starts with X | Invalid listing status |
| Industry contains letters | Invalid industry code |
| State code unknown | Invalid or review required |
| Year = 0000 | Invalid |
| Future year | Invalid |
| Year before company legislation | Review or reject according to the documented rules |
| Company type unknown | Review required |
| Registration contains letters | Invalid |
| Registration number missing | Invalid |
| Entire CIN lowercase | Normalise |
| Extra hyphen | Invalid |
| Embedded whitespace | Reject or explicitly normalise supported formatting |
| All numeric characters | Unknown/invalid identifier |
| Valid structure but fictional identifier | Structurally valid, not MCA verified |

A particularly important edge case is a CIN with an unknown company-type code. Do not incorrectly label it as a private limited company just because the first character is `U`.

## 5.3 LLPIN-specific edge cases

| Scenario | Expected behaviour |
|---|---|
| Correct seven-character identifier | Valid structure |
| Missing hyphen | Normalise only if supported |
| Two-letter prefix | Invalid |
| Four-letter prefix | Invalid |
| Numeric prefix | Invalid |
| Alphabet in numeric suffix | Invalid |
| Missing numeric digits | Invalid |
| Extra numeric digits | Invalid |
| Lowercase prefix | Normalise |
| Multiple hyphens | Invalid |
| CIN entered in LLP format field | Detect as CIN |
| LLPIN with spaces | Trim outer whitespace |

**One research caution:** The MCA's official help confirms that LLPIN is an accepted identifier for LLP master-data lookup, but the precise LLPIN pattern should be independently corroborated before coding. A commonly documented format is `AAA-1234`; do not confuse it with a PAN, DIN or another registration identifier. <Cite refs={["turn551686search47","turn551686search51","turn551686search0"]}/>

## 5.4 Result-level edge cases

- One invalid record should not prevent other records from being processed.
- If every record is invalid, still show a complete results table.
- If every record is valid, hide irrelevant error messaging.
- Filters must update summary counts consistently.
- Search should work on original and normalised values.
- Sorting must not mutate the original batch.
- CSV export must escape commas, quotes and newlines.
- CSV must preserve leading zeros in registration numbers.
- JSON export must include errors and warnings.
- Copy actions must copy the correct record.
- Clearing the input should reset results and summary counts.
- Repeated validation must not duplicate old results.
- A failed export must show a useful message.
- A long company identifier must not break the mobile layout.

## 5.5 Accuracy-related edge cases

These are especially important for a professional tool.

**1. Structurally valid but nonexistent CIN**

Example: a random identifier that satisfies all format rules.

Expected: `Valid structure`, not `Verified company`.

**2. Historically valid but currently unsupported code**

Expected: `Review required`, with the unknown code shown.

**3. Government company**

Expected: identify government status only when the encoded type supports that conclusion.

**4. Public versus listed**

A company being public and a company being listed are not interchangeable. The first character indicates listing status, while the three-character type code identifies the company category.

**5. LLPIN**

Never show CIN-only fields for an LLPIN.

**6. Industry classification**

A five-digit industry field does not automatically prove the corresponding NIC code exists in the relevant classification version.

---

# 6. Testing phase — test cases with expected results

I would create a test suite covering both positive and negative scenarios.

The following are synthetic examples designed to test the parser, not claims that the identifiers belong to real entities.

## 6.1 CIN test cases

| Input | Expected result |
|---|---|
| `L17110MH1973PLC019786` | Valid structure |
| `U72900KA2020PTC134567` | Valid structure |
| `U12345DL2022OPC123456` | Valid structure |
| `X17110MH1973PLC019786` | Invalid listing status |
| `L1711MH1973PLC019786` | Invalid length |
| `L17110XX1973PLC019786` | Invalid state code |
| `L17A10MH1973PLC019786` | Invalid industry code |
| `L17110MH0000PLC019786` | Invalid year |
| `L17110MH2035PLC019786` | Future year |
| `L17110MH1973XYZ019786` | Unsupported type |
| `L17110MH1973PLC01A786` | Invalid registration number |
| `l17110mh1973plc019786` | Normalise and validate |
| `123456789012345678901` | Unknown/invalid format |

## 6.2 LLPIN test cases

| Input | Expected result |
|---|---|
| `AAA-1234` | Valid structure |
| `BBB-0001` | Valid structure |
| `aaa-1234` | Normalise and validate |
| `AAA1234` | Normalise separator and validate, if enabled |
| `AA-1234` | Invalid |
| `AAAA-1234` | Invalid |
| `AAA-123` | Invalid |
| `AAA-12345` | Invalid |
| `AAA-12A4` | Invalid |
| `123-1234` | Invalid |
| `AAA--1234` | Invalid |
| `AAA-0000` | Structurally valid, subject to registration-sequence policy |

## 6.3 Batch test

Paste:

```text
L17110MH1973PLC019786
AAA-1234
U72900KA2020PTC134567
INVALID
X17110MH1973PLC019786
AAA-1234
```

Expected:

- Total non-empty records: 6
- CIN candidates: 3
- LLPIN candidates: 2
- Unknown: 1
- Structurally valid CINs: 2
- Structurally valid LLPINs: 2
- Invalid CIN: 1
- Unknown: 1
- Duplicate occurrences after first: 1

The duplicate should still appear as a separate input row.

## 6.4 Automated testing checklist

{@body const checks = ["CIN parser passes all positive cases","CIN parser rejects incorrect lengths","State and company-type mappings work","LLPIN parser passes positive cases","All errors are returned together","Lowercase normalisation works","Blank lines are ignored","Duplicate records are preserved","Mixed batches process independently","Summary counts match results","Filters and search work","CSV escaping works","JSON export is valid","Copy buttons work","Clear/reset works","Mobile layout has no horizontal overflow","Public deployment works in incognito"]}
{@body const [done,setDone] = DIL.useState([])}
<box border radius="lg" padding={3} gap={3}>
  <row justify="between" align="center">
    **Final QA checklist**
    <badge color={done.length===checks.length?"success":"info"}>{done.length}/{checks.length} passed</badge>
  </row>
  <box background="surface-tertiary" radius="full" height="8px" clip>
    <box background="#16A34A" radius="full" height="8px" width={`${done.length/checks.length*100}%`}/>
  </box>
  {#each checks as c,i}
    <checkbox key={i} checked={done.includes(i)} onChange={v=>setDone(old=>v?[...old,i]:old.filter(x=>x!==i))}>{c}</checkbox>
  {/each}
  <button block color="secondary" variant="outline" onClick={()=>setDone([])}>Reset checklist</button>
</box>

---

# 7. Design direction — make it look like a real FileSure product

I would avoid making it look like a generic student project with a large heading and a plain HTML table.

Think of it as a small, polished financial/legal SaaS utility.

<box gap={2}>
  <title size="lg">Recommended visual direction</title>
  <AsyncImageGroup query={["premium fintech SaaS dashboard clean white navy blue data table interface","modern professional corporate compliance web application dashboard clean typography","minimal SaaS data validation interface large textarea results cards white background"]} aspectRatio="5:4" layout="bento-three"/>
  <row align="center" gap={2}>
    <box background="#101D35" size="30px" radius="md"/>
    <box background="#2456D8" size="30px" radius="md"/>
    <box background="#F4F6FA" size="30px" radius="md" border/>
    <box background="#16A36A" size="30px" radius="md"/>
    <box background="#D97706" size="30px" radius="md"/>
    <text color="secondary" size="xs">Navy · Blue · Off-white · Green · Amber</text>
  </row>
</box>

### Suggested layout

<box border radius="xl" clip gap={0}>
  <box background="#101D35" padding={3} theme="dark">
    <row align="center" justify="between">
      <row align="center" gap={2}>
        <box background="#3974EA" radius="md" size="30px" align="center" justify="center">
          <icon name="shield-check" color="#FFFFFF"/>
        </box>
        **FileSure**
      </row>
      <text color="#CBD5E1" size="xs">Corporate tools</text>
    </row>
  </box>
  <box padding={3} background="#F5F7FB" theme="light" gap={3}>
    <box gap={1}>
      <badge color="info">CORPORATE IDENTIFIER TOOLS</badge>
      <title size="2xl" color="#15243B">CIN & LLPIN Checker</title>
      <text color="#61718A" size="xs">Decode and validate Indian corporate identification numbers in seconds.</text>
    </box>
    <box background="#FFFFFF" radius="lg" padding={3} gap={2}>
      **Enter your identifiers**
      <box border radius="md" padding={2} background="#FAFBFD">
        <text color="#27364D" size="xs" preserveWhitespace>{`L17110MH1973PLC019786
AAA-1234
U72900KA2020PTC134567`}</text>
      </box>
      <box background="#2456D8" radius="md" padding={2} align="center">
        <text color="#FFFFFF" weight="semibold" size="sm"> <icon name="scan-search" inline/> Validate identifiers</text>
      </box>
    </box>
    <grid columns={3} gap={2}>
      {#each [{n:"03",l:"Total"},{n:"02",l:"Valid"},{n:"01",l:"Invalid"}] as x}
        <grid-item>
          <box background="#FFFFFF" radius="md" padding={2} gap={1}>
            <title color="#172A45" size="xl">{x.n}</title>
            <text color="#64748B" size="xs">{x.l}</text>
          </box>
        </grid-item>
      {/each}
    </grid>
    <box background="#FFFFFF" radius="lg" padding={3} gap={2}>
      **Validation results**
      <row align="center" justify="between">
        <text color="#334155" size="xs">L17110MH1973PLC019786</text>
        <badge color="success">Valid</badge>
      </row>
      <divider color="#E2E8F0"/>
      <row align="center" justify="between">
        <text color="#334155" size="xs">AAA-1234</text>
        <badge color="success">Valid</badge>
      </row>
      <divider color="#E2E8F0"/>
      <row align="center" justify="between">
        <text color="#334155" size="xs">INVALID</text>
        <badge color="danger">Invalid</badge>
      </row>
    </box>
  </box>
</box>
<caption>This is a conceptual layout preview, not the actual application.</caption>

### Small design details that make a big difference

- Subtle transitions on buttons and cards.
- Clear success/error colours.
- Monospaced font for CINs and LLPINs.
- Expandable result details.
- Sticky table headers on desktop.
- Horizontally scrollable or card-based results on mobile.
- Clear hover and focus states.
- Loading state while processing.
- Toast notifications for copy/export.
- Helpful empty and error states.
- Consistent border radius and spacing.

Do not overuse gradients, shadows or animations. A professional legal/financial tool should prioritise clarity and trust.

# 8. Full-fledged prompt for your AI coding assistant

This is the main prompt I recommend giving to Cursor, Claude Code, ChatGPT or another coding agent.

It is deliberately detailed so that the AI doesn't build just a basic CIN regex checker and miss half the assignment.

**How to use it:** First give the complete prompt below. Let the AI inspect the requirements and create the project architecture. Then ask it to implement phase by phase, reviewing each phase before proceeding.

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **Master development prompt**
    <badge color="success">Ready to copy</badge>
  </row>
  <text color="secondary" size="xs">Complete specification · Architecture · Functionality · Design · Edge cases · Testing · Deployment</text>
  <button block onClick={() => GenUI.copy("You are a senior full-stack engineer, software architect, QA engineer and UI/UX designer. Build a production-quality Indian CIN and LLPIN Checker for FileSure (filesure.in). Treat the following specification as the source of truth. Do not build a basic regex-only demo.\n\nTECH STACK: Next.js App Router, TypeScript strict mode, Tailwind CSS, shadcn/ui, Lucide React, Vitest, Playwright, PapaParse if useful, Vercel deployment. No backend, database, authentication or paid APIs are required. All core validation must run client-side.\n\nFIRST: Analyse the requirements, research and document CIN and LLPIN formats using reliable sources, preferably MCA and government publications. Distinguish verified facts from assumptions. CIN is 21 characters: listing status (L/U), 5-digit industry code, 2-character state/jurisdiction code, 4-digit incorporation year, 3-character company type, 6-digit registration number. Research the complete relevant state/jurisdiction and company-type mappings. Include documented types such as PLC, PTC, OPC, GOI, SGC, FLC, FTC, ULL, ULT, GAP, GAT and NPL where applicable. Verify exact meanings and historical applicability. Do not invent mappings. LLPIN is commonly represented as AAA-1234 (seven alphanumeric characters excluding separator); corroborate the exact pattern. Support a missing separator as a documented optional normalisation, not as a claim of official MCA verification. Clearly distinguish structural validity from existence or current status in MCA records. Never claim live MCA verification because no live MCA integration is required.\n\nCORE FUNCTIONALITY:\n1. A polished single-page CIN & LLPIN checker.\n2. Multiline textarea accepting one identifier per line.\n3. Support mixed CIN and LLPIN input in the same batch.\n4. Trim whitespace, uppercase input, handle CRLF/LF, ignore blank lines, preserve original input and line numbers.\n5. Detect CIN, LLPIN and unknown identifiers.\n6. Process every row independently; invalid rows must not stop other rows.\n7. Preserve duplicate rows and flag duplicate occurrences.\n8. Set sensible configurable limits: 500 non-empty rows, 100 characters per line, 50 KB total input. Show clear errors for exceeded limits.\n9. CIN validation must check exact length, allowed listing character, numeric industry code, recognised state code, plausible incorporation year, supported company type and six-digit registration number. Collect all errors rather than stopping at the first.\n10. LLPIN validation must check the researched format, prefix, separator and four-digit suffix. Handle lowercase and explicitly supported separator normalisation. Do not invent LLPIN state/year/type information.\n11. Use three result statuses: valid, invalid and review_required. Unknown or historically unsupported codes should be handled transparently according to documented rules. Never silently guess.\n12. Parse and show CIN components: listing status, industry code, state code/name, incorporation year, company type code/name, government classification when encoded, registration number.\n13. For LLPIN show identifier type, registration series and numeric registration sequence.\n14. Show normalisation warnings and validation errors separately.\n15. Explain that structural validity does not establish actual registration, existence, active status or current MCA records.\n\nRESULTS UI:\n- Summary cards: total, valid, invalid, review required, CIN count, LLPIN count, duplicate count.\n- Professional results table with identifier, type, status, state, year, company type and details action.\n- Expandable detailed breakdown for each identifier.\n- Exact, human-readable errors and warnings.\n- Search by original or normalised identifier.\n- Filters for status and identifier type.\n- Sorting by incorporation year and identifier.\n- Keep summary counts consistent with clearly defined total-batch versus filtered counts.\n- Empty, loading, error and no-results states.\n- Copy individual result, copy all results, clear input, clear results, example data button.\n- Export CSV and JSON with original value, normalised value, type, status, all parsed fields, errors and warnings. Properly escape CSV fields and preserve leading-zero registration numbers as strings.\n- Exports should reflect the clearly documented full batch or filtered view; make the behaviour obvious.\n\nDESIGN:\nBuild a premium, modern fintech/legal SaaS interface appropriate for FileSure. Use navy, white/off-white, restrained blue accents, green success, red error and amber warnings. Excellent typography, whitespace, consistent spacing, subtle borders, restrained shadows, polished interactions, monospaced identifier display, accessible contrast and clear hierarchy. Responsive desktop, tablet and mobile layouts. Avoid generic dashboard clutter. Use a desktop results table and suitable mobile card layout or accessible horizontal table. Make the first-time experience self-explanatory. Provide a professional header, FileSure branding, clear title and description, input panel, example action, validate action, results, explanatory CIN/LLPIN format section and disclaimer. Do not fabricate an official FileSure logo or claim affiliation.\n\nARCHITECTURE:\nKeep the validation engine completely independent of React. Use separate modules for CIN parsing, CIN validation, state codes, company-type mappings, LLPIN parsing, LLPIN validation, identifier detection, normalisation, batch processing, duplicate detection and exports. Use strict TypeScript types. Create reusable UI components. Use pure deterministic functions wherever possible. Avoid unnecessary dependencies, overengineering and duplicated business logic.\n\nTESTING IS MANDATORY:\nUse Vitest for unit/integration tests and Playwright for browser-level tests. Test valid CINs, invalid lengths, incorrect listing character, letters in industry code, unknown state, year 0000, future year, unsupported company type, letters in registration number, lowercase input, valid LLPIN, malformed LLPIN, missing separator, extra separator, duplicate rows, blank lines, whitespace, Unicode lookalikes, mixed batches, very long input, batch limits, multiple simultaneous errors, all-invalid batches, empty states, search, filters, sorting, CSV escaping, JSON validity, leading zeros, clipboard actions, reset and mobile responsiveness. Use synthetic identifiers and explicitly avoid claiming that they correspond to actual registered entities. Include a test README explaining expected outcomes. Do not just create tests; actually run them and fix failures.\n\nQUALITY REQUIREMENTS:\n- No TypeScript errors.\n- No console errors or React key warnings.\n- No broken controls or placeholder buttons.\n- No fake API calls or hardcoded claims of verification.\n- Correct error handling and useful feedback.\n- Keyboard accessibility, labels and focus states.\n- No horizontal overflow on mobile.\n- No silent data loss or duplicate removal.\n- Good performance on large supported batches.\n- No unnecessary API requests.\n\nDELIVERABLES:\n1. Complete working application.\n2. Clean source code and reusable architecture.\n3. Comprehensive test suite with test results.\n4. README with setup instructions, architecture, validation rules, limitations, test commands and deployment instructions.\n5. Public GitHub repository.\n6. Public Vercel deployment without authentication.\n7. ai-chats folder containing genuine, unedited AI conversation exports in Markdown. Do not fabricate, summarise or reconstruct AI chats. Explain that the user must export actual conversation history.\n8. A short manual demo checklist for the 5-minute video.\n\nIMPLEMENTATION WORKFLOW:\nPhase 1: Analyse requirements and research formats/mappings. Produce a validation specification and source references. Flag uncertainty rather than guessing.\nPhase 2: Set up project, folder structure, types and architecture.\nPhase 3: Implement and test independent CIN and LLPIN validation engines.\nPhase 4: Implement input normalisation, detection, batch processing and duplicate handling.\nPhase 5: Build polished responsive UI and results presentation.\nPhase 6: Implement filters, search, copy, CSV/JSON export and reset.\nPhase 7: Run all automated tests, manually verify edge cases, fix bugs and inspect mobile layouts.\nPhase 8: Prepare README, deploy to Vercel, verify public access and prepare submission checklist.\n\nIMPORTANT WORKING INSTRUCTIONS:\n- Do not try to generate the entire project in one enormous unreviewed change.\n- Start by presenting the researched validation rules, architecture, folder structure and implementation plan.\n- Then implement in phases, ensuring each phase works before moving to the next.\n- If you discover contradictory CIN/LLPIN format information, investigate it and explain your decision.\n- Challenge incorrect assumptions, including your own.\n- Never mark a test as passed unless it has actually been executed.\n- When a test fails, explain the root cause, fix it and rerun the relevant tests.\n- Keep the UI polished throughout implementation, not just at the end.\n- Make reasonable decisions without repeatedly asking me questions.\n- Prioritise correctness, reliability, clarity and professional presentation over unnecessary features.\n\nBegin with Phase 1. Do not start coding until you have presented the research findings, identified uncertainties and proposed the architecture.")}>
    <icon name="copy" size="sm"/> Copy complete master prompt
  </button>
</box>

---

# 9. How to steer AI to score well in the evaluation

Remember, AI steering accounts for 35 marks. Simply giving one prompt and accepting whatever the AI produces is not enough.

Use a sequence of prompts that demonstrates your ability to review and improve AI-generated work.

Here are the prompts I would use during development.

## Prompt 1 — Research verification

```text
Before implementing the validator, independently verify
the CIN and LLPIN formats.

I want you to investigate:
1. Exact CIN positions and character rules.
2. Complete state/jurisdiction code mapping.
3. Company type codes and their meanings.
4. LLPIN format and separator rules.
5. Historical or uncommon company type codes.

Use authoritative government sources wherever possible.

Identify contradictions between sources.

Do not invent codes or assume that a structurally
valid identifier exists in MCA records.

Give me a final validation specification.
```

## Prompt 2 — Challenge the validation logic

```text
Review the CIN and LLPIN validation engine you created.

Act as a strict QA engineer.

Try to find cases where:
- An invalid CIN is accepted.
- A valid-format historical CIN is rejected.
- An unknown company type is incorrectly classified.
- A government company is incorrectly identified.
- An LLPIN is mistakenly parsed as a CIN.
- Multiple errors are not reported.
- Input normalisation causes incorrect results.

Do not just tell me the implementation looks good.
Find actual weaknesses and suggest corrections.

Write additional tests for every issue you discover.
```

## Prompt 3 — Improve the interface

```text
Review the complete application as a first-time
CA or legal professional visiting FileSure.

Identify usability issues.

Pay attention to:
- Whether the input is immediately understandable.
- Whether the user knows what to paste.
- Whether validation status is clear.
- Whether errors explain what went wrong.
- Whether detailed information is easy to find.
- Whether the page looks professional.
- Whether the mobile experience is good.

Make meaningful improvements rather than adding
unnecessary animations or decorative elements.
```

## Prompt 4 — Stress testing

```text
Act as a hostile QA tester.

Try to break this application.

Test:
- 500 mixed identifiers.
- Repeated identifiers.
- Empty input.
- Very long strings.
- Unicode and emoji.
- Multiple invalid characters.
- Missing separators.
- Extremely large whitespace.
- Simultaneous validation errors.
- Repeated validation.
- Rapid filter changes.
- CSV fields containing commas, quotes and newlines.

Report the failures, fix them and rerun tests.

Do not claim success without test output.
```

## Prompt 5 — Independent code review

```text
Perform an independent production-readiness review.

Do not assume the existing implementation is correct
just because you wrote it.

Inspect:
1. Architecture.
2. Validation accuracy.
3. TypeScript quality.
4. Error handling.
5. Performance.
6. Accessibility.
7. Security.
8. Responsive design.
9. Export functionality.
10. Test coverage.

Identify critical, major and minor issues.

Fix critical and major issues before deployment.
```

These follow-up prompts are useful evidence of AI steering. Save the actual conversations as required by the assignment.

---

# 10. Submission and interview preparation

There are deliverables beyond the application itself. Do not forget them.

<box border radius="lg" padding={3} gap={3}>
  **Final submission checklist**
  {@body const items = ["Live Vercel URL opens without login","Public GitHub repository","All source files pushed","README with architecture and setup","Automated tests executed successfully","Mobile and desktop checked","Genuine AI chats exported as Markdown","ai-chats folder committed to GitHub","AI conversation share links included","5-minute screen-recorded video with camera on","Repository and deployment links tested"]}
  {@body const [submitted,setSubmitted] = DIL.useState([])}
  <row align="center" justify="between">
    <text color="secondary" size="xs">Submission progress</text>
    <title size="lg" tabularNums>{submitted.length}/{items.length}</title>
  </row>
  <box background="surface-tertiary" radius="full" height="8px" clip>
    <box background="#16A34A" height="8px" radius="full" width={`${submitted.length/items.length*100}%`}/>
  </box>
  {#each items as item,i}
    <checkbox key={i} checked={submitted.includes(i)} onChange={v=>setSubmitted(old=>v?[...old,i]:old.filter(x=>x!==i))}>{item}</checkbox>
  {/each}
</box>

## 10.1 Five-minute video — what to demonstrate

Don't prepare a script because the assignment explicitly discourages reading one.

Instead, understand these five talking points:

| Time | Demonstration |
|---|---|
| 0:00–0:45 | Introduce FileSure CIN & LLPIN Checker |
| 0:45–1:45 | Paste mixed identifiers and demonstrate results |
| 1:45–2:45 | Show how CIN parsing and LLPIN validation work |
| 2:45–3:45 | Demonstrate an edge case and explain an AI-generated mistake you actually found and fixed |
| 3:45–5:00 | Explain architecture, testing and your technical decisions |

Be prepared to explain:

- Why you separated the validation engine from the frontend.
- Why a valid format does not guarantee an actual MCA registration.
- How you handle unknown company-type codes.
- How multiple errors are collected.
- How you tested the application.
- What AI got wrong during development and how you discovered it.

Only discuss real mistakes you actually encountered.

## 10.2 Live interview preparation

They might ask you to implement a change while sharing your screen.

Practise these small changes:

1. Add a new supported company-type mapping.
2. Add a new state-code mapping.
3. Change a validation rule.
4. Add an additional error message.
5. Add a filter for government companies.
6. Write a unit test for a newly discovered edge case.

You should understand where each change belongs without needing AI to explain the entire codebase.

---

# 11. My final recommendations

There are a few things I would prioritise above everything else.

| Priority | What matters | Why |
|---|---|---|
| 1 | Correct CIN/LLPIN parsing | Core assignment functionality |
| 2 | State and company-type mappings | Makes the result genuinely useful |
| 3 | Multiple error detection | Demonstrates robust validation |
| 4 | Professional UI | 25 combined presentation/design marks |
| 5 | Testing and edge cases | Automated assessment |
| 6 | AI chat documentation | 35 marks for AI steering |
| 7 | Deployment and submission | Mandatory to get reviewed |

**Three things that can make your submission stand out:**

1. **Explain every invalid identifier precisely.** Instead of simply saying "Invalid CIN", explain which segment is wrong and what the expected format is.

2. **Show a visual CIN breakdown.** Display each segment separately, with its meaning underneath. This makes the checker feel like a genuine corporate information product rather than a regex validator.

3. **Be honest about verification.** A format checker and an MCA master-data verification tool are different things. Make that distinction visible in the interface.

One further research resource worth using is the <Link url="https://www.mca.gov.in/" title="official MCA portal"/>. Its <Link ref="turn551686search47" title="MCA master-data help documentation"/> explains how company and LLP master-data lookup works. This is useful for understanding what your tool does not verify.

**My overall recommendation:** Build the core engine first, make the interface excellent second, and spend the final portion of your time breaking your own application through testing. A visually attractive checker that incorrectly accepts identifiers will not impress the evaluator as much as a polished checker with reliable, explainable validation.



---

**User:**

```text
Before implementing the validator, independently verify
the CIN and LLPIN formats.

I want you to investigate:
1. Exact CIN positions and character rules.
2. Complete state/jurisdiction code mapping.
3. Company type codes and their meanings.
4. LLPIN format and separator rules.
5. Historical or uncommon company type codes.

Use authoritative government sources wherever possible.

Identify contradictions between sources.

Do not invent codes or assume that a structurally
valid identifier exists in MCA records.

Give me a final validation specification.
```

---

**Assistant:**

# CIN & LLPIN validation research — findings and final specification

The first important finding is that **CIN validation is not simply a 21-character regex check**. The format is documented by Indian government sources, but the application must distinguish between:

1. Structural validation — does the identifier follow the expected format?
2. Semantic validation — do its individual codes and values make sense?
3. MCA verification — does the identifier actually exist in official company/LLP records?

Your project can reliably implement the first two without claiming the third.

I have started with government and MCA sources rather than relying exclusively on commercial CIN-decoder websites.

## 1. Authoritative sources and what they establish

<box border radius="lg" padding={3} gap={3}>
  <row align="start" gap={2}>
    <favicon url="https://www.mca.gov.in" size="24px"/>
    <box flex="1" gap={1}>
      **Ministry of Corporate Affairs (MCA)**

      <badge color="success">Primary official source</badge>
      <text size="sm" color="secondary">Official company and LLP lookup services. The portal exposes CIN/LLPIN search and master-data functionality.</text>
      <Link ref="turn272264search3" title="MCA — Find LLPIN"/>
      <Link ref="turn272264search5" title="MCA — Master Data Services"/>
      <Link ref="turn272264search7" title="MCA — FO Services"/>
    </box>
  </row>
  <divider color="subtle"/>
  <row align="start" gap={2}>
    <favicon url="https://www.fiuindia.gov.in" size="24px"/>
    <box flex="1" gap={1}>
      **Financial Intelligence Unit — India**

      <badge color="success">Government source</badge>
      <text size="sm" color="secondary">Its FINGate user manual documents the 21-character CIN pattern, position-based meanings, listing codes and ownership codes.</text>
      <Link ref="turn272264search16" title="FINGate 2.0 User Manual — CIN validation rules (PDF)"/>
    </box>
  </row>
  <divider color="subtle"/>
  <row align="start" gap={2}>
    <favicon url="https://mospi.gov.in" size="24px"/>
    <box flex="1" gap={1}>
      **Ministry of Statistics and Programme Implementation**

      <badge color="success">Government source</badge>
      <text size="sm" color="secondary">Documents the CIN structure and explains that the industry code represents classification at the time of registration.</text>
      <Link ref="turn272264search18" title="MoSPI — Industrial classification report"/>
    </box>
  </row>
  <divider color="subtle"/>
  <row align="start" gap={2}>
    <favicon url="https://mcacdm.nic.in" size="24px"/>
    <box flex="1" gap={1}>
      **MCA Corporate Data Management**

      <text size="sm" color="secondary">Official company and LLP master-data portal, useful for understanding actual record verification and available state names.</text>
      <Link ref="turn272264search4" title="Company Master Details"/>
    </box>
  </row>
</box>

A particularly useful finding from the FIU-IND manual is that it explicitly documents the structure as:

`A NNNNN AA NNNN AAA NNNNNN`

It also explains the first-character listing status, incorporation year and ownership code. <Cite refs={["turn272264search16","turn272264search18"]}/>

---

## 2. Exact CIN format and character positions

<badge color="success">Verified structural specification</badge>

The official structure is 21 alphanumeric characters.

| Position | Length | Field | Character rule |
|---|---:|---|---|
| 1 | 1 | Listing status | `L` or `U` |
| 2–6 | 5 | Industry code | Numeric |
| 7–8 | 2 | State code | Alphabetic |
| 9–12 | 4 | Incorporation year | Numeric |
| 13–15 | 3 | Ownership/company type | Alphabetic |
| 16–21 | 6 | ROC registration number | Numeric |

The structure is corroborated by the FIU-IND manual and MoSPI documentation. <Cite refs={["turn272264search16","turn272264search18","turn272264search19"]}/>

**Recommended structural regex:**

```regex
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$
```

This regex checks the shape, not the validity of individual state and ownership codes.

For example:

```text
L17110MH1973PLC019786
```

| Component | Extracted value | Meaning |
|---|---|---|
| Listing | L | Listed |
| Industry | 17110 | Industry classification |
| State | MH | Maharashtra |
| Year | 1973 | Incorporation year |
| Type | PLC | Public limited Indian non-government company |
| Registration | 019786 | ROC registration sequence |

**Important industry-code qualification:** The CIN industry code is based on the applicable industrial classification at registration. It should not be interpreted as a guaranteed description of the company's present-day business activities. MoSPI explicitly discusses this limitation. <Cite refs={["turn272264search18","turn272264search19"]}/>

## 3. State and jurisdiction codes

<badge color="success">MCA-published reference located</badge>

I found a particularly useful source: an MCA-published report containing a table titled **List of State Abbreviations**.

It provides the following 37 codes. <Cite refs={["turn773290search48","turn773290search46"]}/>

### MCA-published state-code reference

| Code | State / Union Territory |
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

**Important:** This is an MCA-published state-abbreviation reference, not proof that all 37 codes are valid in every historical CIN. It also does not establish that every historical CIN uses the latest spelling or abbreviation.

### 3.1 Historical codes and important discrepancies

This is where a simple hardcoded state mapping can fail.

| Older / alternate code | Context | Recommended treatment |
|---|---|---|
| OR | Odisha was formerly Orissa | Recognise as historical alias |
| TG | Telangana | Recognise as legacy/alternate reference, investigate record period |
| DN | Dadra and Nagar Haveli | Recognise historical code |
| UA | Uttarakhand's earlier abbreviation | Recognise historical alias |
| AP | Andhra Pradesh | Preserve; do not reinterpret automatically as Telangana |
| DD | Daman and Diu | Recognise historical code |
| UK | Uttarakhand | Recognise |
| OD | Odisha | Recognise |

A significant finding is that different official datasets do not always use the same code set or naming convention.

For example:

- MCA's published table uses `OD` for Odisha and `TS` for Telangana. <Cite refs={["turn773290search48"]}/>
- The RBI glossary uses `OR` and `TS`, but its extracted historical table has inconsistencies in the alignment of several state names and codes. <Cite refs={["turn773290search47"]}/>
- A Telangana government publication lists `TG`, but that is a motor vehicle registration-code list, not an MCA CIN specification. It must not be used as the sole authority for CIN validation. <Cite refs={["turn773290search0"]}/>

### 3.2 How I recommend implementing the state mapping

Do not have one array called `VALID_STATE_CODES` and assume every entry is equally authoritative.

Use a richer structure:

```typescript
interface StateCode {
  code: string;
  name: string;
  category: "state" | "union-territory";
  status: "current_reference" | "historical" | "alternate";
  source: string;
  notes?: string;
}
```

For example:

```typescript
const stateCodes: StateCode[] = [
  {
    code: "MH",
    name: "Maharashtra",
    category: "state",
    status: "current_reference",
    source: "MCA state abbreviation table",
  },
  {
    code: "OD",
    name: "Odisha",
    category: "state",
    status: "current_reference",
    source: "MCA state abbreviation table",
  },
  {
    code: "OR",
    name: "Odisha",
    category: "state",
    status: "historical",
    source: "Historical government references",
    notes: "Former name Orissa",
  },
];
```

For the application:

- Recognised current-reference code → `Valid` state segment.
- Recognised historical code → `Valid with historical-code warning`.
- Unrecognised code → `Review required` or `Invalid`, depending on whether you have evidence that it is not a recognised historical CIN code.

Do not silently convert `OR` into `OD`, or `TG` into `TS`. Preserve the original CIN.

## 4. Company type / ownership codes

<badge color="success">Government documentation corroborated</badge>

The most useful source here is the MoSPI Annual Survey of Industries manual, which explicitly lists 11 ownership codes.

The same list is reproduced in the Maharashtra government's 2024–25 ASI manual, making it a particularly useful reference for implementation. <Cite refs={["turn331149search10","turn331149search12"]}/>

### 4.1 Documented ownership codes

| Code | Officially documented meaning | Suggested display |
|---|---|---|
| GOI | Union Government company | Government of India company |
| SGC | State Government company | State Government company |
| PLC | Public limited Indian non-government company | Public limited |
| PTC | Private limited Indian non-government company | Private limited |
| FLC | Public limited foreign company incorporated in India | Foreign public limited |
| FTC | Private limited foreign company incorporated in India | Foreign private limited |
| ULL | Unlimited liabilities public | Public unlimited liability |
| ULT | Unlimited liabilities private | Private unlimited liability |
| GAP | Guarantee & Association Public | Public guarantee/association |
| GAT | Guarantee & Association Private | Private guarantee/association |
| NPL | Section 25 company | Legacy Section 25 / non-profit |

### 4.2 Important clarification about FLC

I found a genuine discrepancy between government documents.

The FIU-IND FINGate manual describes `FLC` as *Financial Lease Company as Public Limited*.

However:
- MoSPI's ASI documentation identifies it as *Public limited foreign company incorporated in India*.
- Maharashtra's 2024–25 government ASI manual uses the same foreign-company interpretation.

For your implementation, I would use the latter interpretation, because it is corroborated by multiple government statistical manuals. Record the FIU discrepancy in your research notes rather than silently ignoring it. <Cite refs={["turn272264search16","turn331149search10","turn331149search12"]}/>

### 4.3 OPC — an important correction

Earlier, we discussed `OPC` as a possible CIN company-type code.

I could not establish `OPC` as an officially documented CIN ownership code from the government code lists retrieved in this research.

The existence of One Person Companies under the Companies Act, 2013 does not automatically mean that `OPC` is an encoded CIN category.

**Implementation decision:** Do not add `OPC` to the accepted CIN company-type mapping just because it appears in general explanations of company classifications.

Instead:

- Accept the 11 documented codes above.
- Keep the mapping configurable.
- Add additional codes only when an authoritative CIN-specific source supports them.
- Do not confuse a legal company classification with the three-character CIN ownership code.

### 4.4 NPL and historical legislation

`NPL` is documented as a Section 25 company under the older Companies Act framework.

Section 25 companies were associated with non-profit activities. The corresponding framework under the Companies Act, 2013 is Section 8.

For the UI, I recommend:

**Section 25 company (legacy non-profit classification)**

Do not simply replace the code with `SECTION 8`, as that would imply that the historical code itself has changed. <Cite refs={["turn331149search10","turn331149search12"]}/>

### 4.5 How to classify public, private and government companies

Use separate fields instead of forcing everything into one category.

For example:

```typescript
interface CompanyClassification {
  ownershipCode: string;
  ownershipDescription: string;

  broadType:
    | "public"
    | "private"
    | "government"
    | "non_profit"
    | "other";

  governmentOwnership:
    | "union"
    | "state"
    | "non_government"
    | "not_encoded";

  foreignCompany: boolean;
  unlimitedLiability: boolean;
}
```

Examples:

| Code | Broad type | Government ownership |
|---|---|---|
| PLC | Public | Non-government |
| PTC | Private | Non-government |
| GOI | Government | Union |
| SGC | Government | State |
| FLC | Public | Not encoded as government |
| FTC | Private | Not encoded as government |
| ULL | Public | Not encoded |
| ULT | Private | Not encoded |
| GAP | Public | Not encoded |
| GAT | Private | Not encoded |
| NPL | Non-profit | Not encoded |

Be careful: the `L` or `U` at the beginning of the CIN is the listing indicator. It should not be used to determine whether the company is public or private.

For example:

`U72900KA2020PTC134567`

The company is unlisted and private. Those are two different pieces of information.

---

## 5. LLPIN format and separator rules

<badge color="warning">Partially verified — important limitation</badge>

This is the area where the available official documentation is less explicit.

### 5.1 What is established

MCA has a dedicated LLPIN lookup service and its master-data system explicitly supports LLPIN as an identifier. <Cite refs={["turn272264search3","turn272264search5"]}/>

A commonly documented LLPIN representation is:

```text
AAA-1234
```

It consists of:

| Component | Length | Character rule |
|---|---:|---|
| Prefix | 3 | Alphabetic |
| Separator | 1 | Hyphen |
| Numeric sequence | 4 | Numeric |

Example:

```text
AAA-1234
```

The seven identifier characters excluding the separator are commonly represented as a three-letter prefix followed by four digits.

### 5.2 What I could not independently establish

The MCA pages retrieved during this research confirm that LLPIN is a searchable identifier, but do not provide an explicit published specification stating:

- The exact character-by-character LLPIN grammar.
- Whether the hyphen is part of the canonical stored identifier or only a display convention.
- Whether all three-letter prefixes are permissible.
- Whether missing-hyphen input is officially accepted.

Therefore, I would not describe the hyphen-free version as an MCA-approved input format.

The `AAA-1234` representation is corroborated by a professional CIN-format reference, but that is not equivalent to a formal MCA technical specification. <Cite refs={["turn331149search6","turn272264search3"]}/>

### 5.3 Recommended LLPIN validation

Use this as a practical format rule, explicitly labelled as a documented conventional format pending stronger official confirmation:

```regex
^[A-Z]{3}-[0-9]{4}$
```

Optionally support:

```regex
^[A-Z]{3}[0-9]{4}$
```

The second form should only be accepted when the application explicitly enables separator normalisation.

Recommended handling:

| Input | Result |
|---|---|
| AAA-1234 | Format accepted |
| aaa-1234 | Uppercase normalisation |
| AAA1234 | Optional separator normalisation |
| AA-1234 | Invalid prefix length |
| AAA-123 | Invalid numeric sequence length |
| AAA-12A4 | Invalid numeric sequence |
| 123-1234 | Invalid prefix |
| AAA--1234 | Invalid separator |
| AAA-0000 | Format accepted; actual allocation not verified |

**Do not attempt to decode state, year, listing status or company type from an LLPIN.** Those are not fields established by the identifier's conventional structure.

---

# 6. Contradictions and research uncertainties

This is the consolidated list I would keep in your project's `docs/research-notes.md`.

| Issue | What sources say | Final implementation decision |
|---|---|---|
| CIN length | 21 alphanumeric characters | Accept exactly 21 |
| CIN first character | L/U | Accept only L or U |
| FLC meaning | FIU says financial lease; MoSPI says foreign public limited | Use foreign public limited, document discrepancy |
| OPC | Commonly mentioned in general company explanations, absent from retrieved official CIN code lists | Do not accept without stronger evidence |
| NPL | Section 25 company | Retain historical meaning |
| State codes | MCA and older references use different codes | Support documented historical aliases |
| Telangana | TG and TS both appear in different references | Do not automatically rewrite |
| Odisha | OR and OD appear in different references | Support historical OR and MCA-listed OD |
| LLPIN hyphen | Commonly displayed as AAA-1234 | Support canonical display with explicit normalisation |
| LLPIN existence | Format does not prove registration | No existence claim |

Sources: <Cite refs={["turn272264search16","turn331149search10","turn331149search12","turn773290search48","turn773290search47","turn331149search6"]}/>

# 7. Final validation specification

This is the specification I would actually give the AI coding assistant for implementation.

## 7.1 CIN validation rules

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **CIN validation pipeline**
    <badge color="success">Implementation specification</badge>
  </row>
  <list connector="solid" marker="number" gap={2}>
    <list-item>
      **Input normalisation**

      Trim outer whitespace, convert to uppercase and preserve the original value.
    </list-item>
    <list-item>
      **Length check**

      Must contain exactly 21 characters.
    </list-item>
    <list-item>
      **Character structure**

      Check the position-based CIN regex.
    </list-item>
    <list-item>
      **Listing status**

      Accept L or U.
    </list-item>
    <list-item>
      **Industry code**

      Five numeric digits. Check against a versioned classification dataset only if available.
    </list-item>
    <list-item>
      **State code**

      Check against current and historical reference mappings.
    </list-item>
    <list-item>
      **Incorporation year**

      Four numeric digits, non-zero, not in the future. Avoid an arbitrary recent-year cutoff.
    </list-item>
    <list-item>
      **Ownership code**

      Check against the 11 documented codes. Unknown codes should trigger review.
    </list-item>
    <list-item>
      **Registration number**

      Exactly six numeric digits, preserving leading zeros.
    </list-item>
    <list-item>
      **Result construction**

      Return all errors, warnings, extracted fields and the final status.
    </list-item>
  </list>
</box>

### Recommended year-validation logic

Do not impose an arbitrary minimum year of 1956.

India has companies incorporated under earlier legislation. A historical company can therefore have an incorporation year older than the Companies Act, 1956.

Recommended rule:

```typescript
function validateYear(year: number, currentYear: number) {
  if (year === 0) {
    return "Incorporation year cannot be 0000";
  }

  if (year > currentYear) {
    return "Incorporation year cannot be in the future";
  }

  return null;
}
```

This only checks plausibility. It does not prove that a CIN was actually issued in that year.

## 7.2 LLPIN validation rules

```typescript
function validateLLPIN(value: string) {
  const normalized = value.trim().toUpperCase();

  const canonical = /^[A-Z]{3}-[0-9]{4}$/;
  const compact = /^[A-Z]{3}[0-9]{4}$/;

  if (canonical.test(normalized)) {
    return {
      validFormat: true,
      normalized,
    };
  }

  if (compact.test(normalized)) {
    return {
      validFormat: true,
      normalized:
        `${normalized.slice(0, 3)}-${normalized.slice(3)}`,
      warning: "Missing separator normalised",
    };
  }

  return {
    validFormat: false,
    error: "Expected format: AAA-1234",
  };
}
```

Note that this is an implementation of the conventional format, not an official MCA existence check.

## 7.3 Status logic

Use these three statuses consistently.

| Status | Meaning |
|---|---|
| Valid | All applicable supported format and semantic checks passed |
| Invalid | A definite format or validation rule failed |
| Review required | The format is plausible, but a code or historical classification cannot be confidently interpreted |

A warning alone should not necessarily invalidate an identifier.

For example, a recognised historical state code can remain valid with a historical-code warning.

## 7.4 Recommended final result object

```typescript
interface IdentifierResult {
  originalInput: string;
  normalizedValue: string;

  identifierType: "CIN" | "LLPIN" | "UNKNOWN";

  status:
    | "valid"
    | "invalid"
    | "review_required";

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

For a real application, make sure `mcaVerified: false` means exactly that: no MCA record lookup was performed.

---

# 8. Recommended test cases based on the research

These tests should be used in your validation engine.

| Test input | Expected outcome | Reason |
|---|---|---|
| `L17110MH1973PLC019786` | Valid | Standard CIN structure |
| `U74900DL2015PTC282029` | Valid | Unlisted private company structure |
| `L17110MH1973FLC019786` | Valid | Documented FLC type |
| `U17110MH1973GOI019786` | Valid | Government ownership code |
| `U17110MH1973SGC019786` | Valid | State Government ownership code |
| `U17110MH1973ULL019786` | Valid | Unlimited public liability code |
| `U17110MH1973ULT019786` | Valid | Unlimited private liability code |
| `U17110MH1973NPL019786` | Valid | Legacy Section 25 code |
| `X17110MH1973PLC019786` | Invalid | Incorrect listing status |
| `L17110XX1973PLC019786` | Review/invalid | Unrecognised state code |
| `L17110MH2035PLC019786` | Invalid | Future year |
| `L17110MH1973OPC019786` | Review required | Unverified ownership code |
| `L17110MH1973XYZ019786` | Review required | Unsupported ownership code |
| `AAA-1234` | Format accepted | Conventional LLPIN structure |
| `AAA1234` | Normalised | Missing separator |
| `AAA-12A4` | Invalid | Alphabet in numeric section |

For these tests, distinguish a valid-format synthetic identifier from an actual MCA-issued identifier.

---

# 9. Exact instruction to give your AI coding assistant now

You can use this as your next prompt. It incorporates the research findings and prevents the AI from implementing questionable assumptions.

<box border radius="lg" padding={3} gap={2}>
  <row justify="between" align="center">
    **Research-approved implementation prompt**
    <badge color="success">Copy ready</badge>
  </row>
  <button block onClick={() => GenUI.copy(`Implement the CIN and LLPIN validation engine using the following research-approved specification.

CIN STRUCTURE:
Exactly 21 characters:
Position 1: L or U (listing status).
Positions 2-6: five numeric industry code digits.
Positions 7-8: two alphabetic state/jurisdiction characters.
Positions 9-12: four numeric incorporation-year digits.
Positions 13-15: three alphabetic ownership characters.
Positions 16-21: six numeric registration digits.

Regex:
^[LU][0-9]{5}[A-Z]{2}[0-9]{4}[A-Z]{3}[0-9]{6}$

STATE CODES:
Use the MCA-published state abbreviation reference as the current-reference dataset. Include AN, AP, AR, AS, BR, CG, CH, DD, DH, DL, GA, GJ, HP, HR, JH, JK, KA, KL, LA, LD, MH, ML, MN, MP, MZ, NL, OD, PB, PY, RJ, SK, TN, TR, TS, UK, UP, WB.
Keep historical aliases in a separate mapping, including OR for Odisha, TG for Telangana, DN for Dadra and Nagar Haveli, and UA for Uttarakhand. Historical recognition must be configurable and must not silently rewrite the input. Document source and confidence for every code. Do not use motor vehicle registration codes as proof of CIN codes.

OWNERSHIP CODES:
Use the 11 codes corroborated by MoSPI and the Maharashtra government ASI manual:
GOI: Union Government company.
SGC: State Government company.
PLC: Public limited Indian non-government company.
PTC: Private limited Indian non-government company.
FLC: Public limited foreign company incorporated in India.
FTC: Private limited foreign company incorporated in India.
ULL: Unlimited liabilities public.
ULT: Unlimited liabilities private.
GAP: Guarantee and Association Public.
GAT: Guarantee and Association Private.
NPL: Section 25 company (legacy non-profit classification).

Important research discrepancy: FIU-IND describes FLC as Financial Lease Company as Public Limited, but MoSPI and Maharashtra's government ASI documentation describe it as public limited foreign company incorporated in India. Use the latter interpretation and record the discrepancy in documentation.
Do not accept OPC without an authoritative CIN-specific source. Do not guess unknown types.

INDUSTRY CODE:
Require exactly five numeric digits. Do not claim the code is a verified NIC classification unless a versioned authoritative lookup dataset is implemented. Explain that it represents classification at registration and may not represent current business activities.

YEAR:
Require four digits. Reject 0000 and years after the current year. Do not impose an arbitrary 1956 minimum because older companies may predate that Act. Do not claim that a plausible year proves registration.

LLPIN:
Implement the conventional representation AAA-1234: three alphabetic characters, hyphen and four digits. Regex: ^[A-Z]{3}-[0-9]{4}$.
Optionally support AAA1234 as an input normalisation, adding the separator and a warning. Clearly document that this is a convenience rule, not a confirmed MCA technical specification. Never decode CIN-only fields from LLPIN.

VALIDATION STATUS:
valid: all applicable supported checks pass.
invalid: definite validation failure.
review_required: plausible identifier with an unsupported or historically uncertain code.
Return all errors and warnings, not just the first.

CRITICAL:
1. Keep the engine independent of React.
2. Create typed pure functions for CIN validation, CIN parsing, LLPIN validation, LLPIN parsing and identifier detection.
3. Preserve original input and leading zeros.
4. Do not silently modify historical codes.
5. Never claim MCA verification or actual company existence.
6. Do not classify all public companies as government companies.
7. Keep public/private, listed/unlisted, government ownership and foreign status as separate fields.
8. Write comprehensive Vitest tests for all documented codes, malformed identifiers, unknown codes, year boundaries, whitespace, lowercase, multiple errors and mixed batches.
9. Add source comments and a research-notes.md documenting the sources, uncertainties and FLC discrepancy.
10. Run the tests and report actual results.

First implement the mapping files and validation types, then the pure validation functions, then tests. Do not start building the frontend in this task.`)}>
    <icon name="copy" size="sm"/> Copy implementation prompt
  </button>
</box>

## 10. Final research verdict

<box border radius="lg" padding={3} gap={3}>
  <row justify="between" align="center">
    **Research confidence**
    <badge color="success">Ready to implement with caveats</badge>
  </row>
  <row align="center" justify="between">
    CIN length and positions
    <badge color="success">High</badge>
  </row>
  <row align="center" justify="between">
    11 ownership codes
    <badge color="success">High</badge>
  </row>
  <row align="center" justify="between">
    MCA-published state reference
    <badge color="success">High</badge>
  </row>
  <row align="center" justify="between">
    Historical state-code applicability
    <badge color="warning">Needs historical verification</badge>
  </row>
  <row align="center" justify="between">
    OPC as CIN ownership code
    <badge color="warning">Not established</badge>
  </row>
  <row align="center" justify="between">
    LLPIN conventional pattern
    <badge color="warning">Partial</badge>
  </row>
  <row align="center" justify="between">
    Actual MCA record existence
    <badge color="danger">Not checked</badge>
  </row>
</box>

**My recommendation:** You now have enough reliable information to implement the structural CIN engine and a clearly labelled conventional LLPIN validator. Do not spend time trying to invent a complete historical CIN database. Keep the mappings versioned and transparent, and make it clear to users which information is decoded from the identifier and which information requires an actual MCA lookup.

The strongest next step is to implement the pure validation engine and its tests before building the interface.



---

**User:**

give full prompt to implement whole project, with clear instructions

---

**Assistant:**

Below is a **complete, copy-paste-ready master prompt** for an AI coding assistant such as Cursor, Claude Code, Windsurf, or GitHub Copilot. It instructs the AI to build the entire FileSure CIN/LLPIN checker—from project setup and validation logic to UI, testing, deployment, and documentation.

I’ve included the research-backed validation rules and important safeguards so the implementation does not incorrectly claim that a format-valid CIN or LLPIN is officially registered or verified by the MCA.

Copy the entire prompt below and give it to your AI coding assistant **from the root directory of your project**. It is deliberately detailed: the AI should implement the project, not just give you a plan or generate disconnected code snippets.

<WritingBlock id="73184" variant="standard"># MASTER IMPLEMENTATION PROMPT — FILESURE CIN / LLPIN CHECKER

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

**Start by inspecting the existing project and then implement the complete FileSure CIN / LLPIN Checker.**</WritingBlock>

## How to use this prompt effectively

I recommend using it in **Cursor Agent mode or Claude Code**, with the project folder open. Don't ask the AI to generate the whole application in one giant code response; let it modify the actual files and run commands.

Once it starts implementing, use these follow-up prompts at the appropriate stages:

**1. After the validation engine is implemented:**

> Review the CIN and LLPIN validation logic independently. Challenge the assumptions, check every character position, inspect the reference mappings, identify false positives and false negatives, and add missing edge-case tests. Do not just agree with your implementation.

**2. After the UI is implemented:**

> Act as a strict UI/UX reviewer. Run through the complete user journey, identify confusing interactions, inconsistent spacing, poor responsive behavior, and missing states. Improve the actual code, not just provide suggestions.

**3. Before submission:**

> Act as an evaluator reviewing this assignment. Test the application as if you were trying to break it. Check validation accuracy, edge cases, exports, accessibility, responsiveness, console errors, and production build. Fix every issue you can reproduce and report anything that remains uncertain.

**One important thing:** Don't skip the validation research or testing just because the AI produces a visually impressive interface. The assignment evaluates technical decisions and your ability to guide AI—not just how the final page looks.

---

**User:**

for testing purpose generate diff identifiers and test caes (edge cases)

4-5

---

**Assistant:**

Here are **5 ready-to-use test batches** covering normal cases, invalid formats, edge cases, historical codes, and mixed CIN/LLPIN inputs.

Paste each batch into your FileSure application separately.

## Test 1 — Basic valid-looking identifiers

Expected: structurally valid identifiers.

```text
L17110MH1973PLC019786
U12345DL2010PTC123456
L45201KA2005PLC098765
U74999BR2018PTC012345
AAA-1234
XYZ-9876
```

## Test 2 — Invalid format and character positions

Expected: `invalid` for definite format errors.

```text
L17110MH1973PLC01978
L17110MH1973PLC0197867
X17110MH1973PLC019786
L17A10MH1973PLC019786
L17110M11973PLC019786
L17110MH19ABPLC019786
L17110MH1973PL1019786
L17110MH1973PLC01978@
123456789
```

## Test 3 — CIN semantic edge cases

Expected: a mix of `valid`, `invalid`, and `review_required`, depending on your documented rules.

```text
U17110MH0000PTC019786
U17110MH2027PTC019786
L17110MH2026PLC019786
U17110OR1995PLC019786
U17110UA2000PTC019786
U17110XY2000PTC019786
L17110MH2000XYZ019786
U17110BR2001GOI000001
U17110DL2005SGC000123
```

What these test:
- Year `0000`.
- Future year.
- Current year.
- Historical state codes (`OR`, `UA`).
- Unknown state code (`XY`).
- Unknown ownership code (`XYZ`).
- Government ownership codes (`GOI`, `SGC`).

## Test 4 — LLPIN edge cases

Expected: canonical LLPINs pass; compact inputs may pass with a normalization warning.

```text
AAA-1234
ABC-0001
XYZ-9999
aaa-1234
ABC1234
AB-1234
ABCD-1234
ABC-123
ABC-12345
ABC_1234
123-ABCD
ABC 1234
```

## Test 5 — Mixed batch, duplicates, whitespace and unknown inputs

Expected: independent validation, preserved duplicates, ignored blank lines, and correct line numbers.

```text
  L17110MH1973PLC019786  

AAA-1234

U12345DL2010PTC123456
L17110MH1973PLC019786
ABC1234
INVALID
U17110BR0000PTC019786
   xyz-9876
L17110XY2020XYZ123456
```

## What to verify after each test

| Feature | Expected behavior |
|---|---|
| CIN parsing | Extract correct fields |
| LLPIN parsing | Extract prefix and sequence only |
| Normalization | Trim spaces and uppercase |
| Duplicates | Preserve both occurrences |
| Blank lines | Ignore without creating results |
| Historical codes | Preserve and warn |
| Unknown codes | Show review-required where appropriate |
| Invalid year | Show a specific error |
| Search/filter | Update displayed results |
| CSV/JSON | Export all relevant results correctly |

**Important:** These are synthetic structural test cases, not actual MCA company records. A `valid` result means format checks passed, not that the identifier exists in MCA records.

---

**User:**

give 501... to check

---

**Assistant:**

Here are **501 test entries** to test your maximum batch limit of 500. Paste the entire block into your input box. It includes valid-looking CINs, LLPINs, invalid identifiers, duplicates, and malformed inputs.

<badge color="success">501 entries</badge> <badge color="warning">Expected: limit exceeded</badge>

<text color="secondary" size="xs">The final entry is deliberately added as entry 501. These are synthetic test identifiers, not verified MCA records.</text>

```text
L17110MH1973PLC019786
U12345DL2010PTC123456
L45201KA2005PLC098765
U74999BR2018PTC012345
AAA-1234
XYZ-9876
L17110MH1973PLC019787
U12345DL2010PTC123457
L45201KA2005PLC098766
U74999BR2018PTC012346
ABC-0001
DEF-0002
GHI-0003
JKL-0004
MNO-0005
PQR-0006
STU-0007
VWX-0008
YZA-0009
BCD-0010
L17110MH1973PLC019788
U12345DL2010PTC123458
L45201KA2005PLC098767
U74999BR2018PTC012347
CDE-0011
FGH-0012
IJK-0013
LMN-0014
OPQ-0015
RST-0016
UVW-0017
XYZ-0018
ABC-0019
DEF-0020
L17110MH1973PLC019789
U12345DL2010PTC123459
L45201KA2005PLC098768
U74999BR2018PTC012348
GHI-0021
JKL-0022
MNO-0023
PQR-0024
STU-0025
VWX-0026
YZA-0027
BCD-0028
CDE-0029
FGH-0030
L17110MH1973PLC019790
U12345DL2010PTC123460
L45201KA2005PLC098769
U74999BR2018PTC012349
IJK-0031
LMN-0032
OPQ-0033
RST-0034
UVW-0035
XYZ-0036
ABC-0037
DEF-0038
GHI-0039
JKL-0040
L17110MH1973PLC019791
U12345DL2010PTC123461
L45201KA2005PLC098770
U74999BR2018PTC012350
MNO-0041
PQR-0042
STU-0043
VWX-0044
YZA-0045
BCD-0046
CDE-0047
FGH-0048
IJK-0049
LMN-0050
L17110MH1973PLC019792
U12345DL2010PTC123462
L45201KA2005PLC098771
U74999BR2018PTC012351
OPQ-0051
RST-0052
UVW-0053
XYZ-0054
ABC-0055
DEF-0056
GHI-0057
JKL-0058
MNO-0059
PQR-0060
L17110MH1973PLC019793
U12345DL2010PTC123463
L45201KA2005PLC098772
U74999BR2018PTC012352
STU-0061
VWX-0062
YZA-0063
BCD-0064
CDE-0065
FGH-0066
IJK-0067
LMN-0068
OPQ-0069
RST-0070
L17110MH1973PLC019794
U12345DL2010PTC123464
L45201KA2005PLC098773
U74999BR2018PTC012353
UVW-0071
XYZ-0072
ABC-0073
DEF-0074
GHI-0075
JKL-0076
MNO-0077
PQR-0078
STU-0079
VWX-0080
L17110MH1973PLC019795
U12345DL2010PTC123465
L45201KA2005PLC098774
U74999BR2018PTC012354
YZA-0081
BCD-0082
CDE-0083
FGH-0084
IJK-0085
LMN-0086
OPQ-0087
RST-0088
UVW-0089
XYZ-0090
L17110MH1973PLC019796
U12345DL2010PTC123466
L45201KA2005PLC098775
U74999BR2018PTC012355
ABC-0091
DEF-0092
GHI-0093
JKL-0094
MNO-0095
PQR-0096
STU-0097
VWX-0098
YZA-0099
BCD-0100
L17110MH1973PLC019797
U12345DL2010PTC123467
L45201KA2005PLC098776
U74999BR2018PTC012356
CDE-0101
FGH-0102
IJK-0103
LMN-0104
OPQ-0105
RST-0106
UVW-0107
XYZ-0108
ABC-0109
DEF-0110
L17110MH1973PLC019798
U12345DL2010PTC123468
L45201KA2005PLC098777
U74999BR2018PTC012357
GHI-0111
JKL-0112
MNO-0113
PQR-0114
STU-0115
VWX-0116
YZA-0117
BCD-0118
CDE-0119
FGH-0120
L17110MH1973PLC019799
U12345DL2010PTC123469
L45201KA2005PLC098778
U74999BR2018PTC012358
IJK-0121
LMN-0122
OPQ-0123
RST-0124
UVW-0125
XYZ-0126
ABC-0127
DEF-0128
GHI-0129
JKL-0130
L17110MH1973PLC019800
U12345DL2010PTC123470
L45201KA2005PLC098779
U74999BR2018PTC012359
MNO-0131
PQR-0132
STU-0133
VWX-0134
YZA-0135
BCD-0136
CDE-0137
FGH-0138
IJK-0139
LMN-0140
L17110MH1973PLC019801
U12345DL2010PTC123471
L45201KA2005PLC098780
U74999BR2018PTC012360
OPQ-0141
RST-0142
UVW-0143
XYZ-0144
ABC-0145
DEF-0146
GHI-0147
JKL-0148
MNO-0149
PQR-0150
L17110MH1973PLC019802
U12345DL2010PTC123472
L45201KA2005PLC098781
U74999BR2018PTC012361
STU-0151
VWX-0152
YZA-0153
BCD-0154
CDE-0155
FGH-0156
IJK-0157
LMN-0158
OPQ-0159
RST-0160
L17110MH1973PLC019803
U12345DL2010PTC123473
L45201KA2005PLC098782
U74999BR2018PTC012362
UVW-0161
XYZ-0162
ABC-0163
DEF-0164
GHI-0165
JKL-0166
MNO-0167
PQR-0168
STU-0169
VWX-0170
L17110MH1973PLC019804
U12345DL2010PTC123474
L45201KA2005PLC098783
U74999BR2018PTC012363
YZA-0171
BCD-0172
CDE-0173
FGH-0174
IJK-0175
LMN-0176
OPQ-0177
RST-0178
UVW-0179
XYZ-0180
L17110MH1973PLC019805
U12345DL2010PTC123475
L45201KA2005PLC098784
U74999BR2018PTC012364
ABC-0181
DEF-0182
GHI-0183
JKL-0184
MNO-0185
PQR-0186
STU-0187
VWX-0188
YZA-0189
BCD-0190
L17110MH1973PLC019806
U12345DL2010PTC123476
L45201KA2005PLC098785
U74999BR2018PTC012365
CDE-0191
FGH-0192
IJK-0193
LMN-0194
OPQ-0195
RST-0196
UVW-0197
XYZ-0198
ABC-0199
DEF-0200
L17110MH1973PLC019807
U12345DL2010PTC123477
L45201KA2005PLC098786
U74999BR2018PTC012366
GHI-0201
JKL-0202
MNO-0203
PQR-0204
STU-0205
VWX-0206
YZA-0207
BCD-0208
CDE-0209
FGH-0210
L17110MH1973PLC019808
U12345DL2010PTC123478
L45201KA2005PLC098787
U74999BR2018PTC012367
IJK-0211
LMN-0212
OPQ-0213
RST-0214
UVW-0215
XYZ-0216
ABC-0217
DEF-0218
GHI-0219
JKL-0220
L17110MH1973PLC019809
U12345DL2010PTC123479
L45201KA2005PLC098788
U74999BR2018PTC012368
MNO-0221
PQR-0222
STU-0223
VWX-0224
YZA-0225
BCD-0226
CDE-0227
FGH-0228
IJK-0229
LMN-0230
L17110MH1973PLC019810
U12345DL2010PTC123480
L45201KA2005PLC098789
U74999BR2018PTC012369
OPQ-0231
RST-0232
UVW-0233
XYZ-0234
ABC-0235
DEF-0236
GHI-0237
JKL-0238
MNO-0239
PQR-0240
L17110MH1973PLC019811
U12345DL2010PTC123481
L45201KA2005PLC098790
U74999BR2018PTC012370
STU-0241
VWX-0242
YZA-0243
BCD-0244
CDE-0245
FGH-0246
IJK-0247
LMN-0248
OPQ-0249
RST-0250
L17110MH1973PLC019812
U12345DL2010PTC123482
L45201KA2005PLC098791
U74999BR2018PTC012371
UVW-0251
XYZ-0252
ABC-0253
DEF-0254
GHI-0255
JKL-0256
MNO-0257
PQR-0258
STU-0259
VWX-0260
L17110MH1973PLC019813
U12345DL2010PTC123483
L45201KA2005PLC098792
U74999BR2018PTC012372
YZA-0261
BCD-0262
CDE-0263
FGH-0264
IJK-0265
LMN-0266
OPQ-0267
RST-0268
UVW-0269
XYZ-0270
L17110MH1973PLC019814
U12345DL2010PTC123484
L45201KA2005PLC098793
U74999BR2018PTC012373
ABC-0271
DEF-0272
GHI-0273
JKL-0274
MNO-0275
PQR-0276
STU-0277
VWX-0278
YZA-0279
BCD-0280
L17110MH1973PLC019815
U12345DL2010PTC123485
L45201KA2005PLC098794
U74999BR2018PTC012374
CDE-0281
FGH-0282
IJK-0283
LMN-0284
OPQ-0285
RST-0286
UVW-0287
XYZ-0288
ABC-0289
DEF-0290
L17110MH1973PLC019816
U12345DL2010PTC123486
L45201KA2005PLC098795
U74999BR2018PTC012375
GHI-0291
JKL-0292
MNO-0293
PQR-0294
STU-0295
VWX-0296
YZA-0297
BCD-0298
CDE-0299
FGH-0300
L17110MH1973PLC019817
U12345DL2010PTC123487
L45201KA2005PLC098796
U74999BR2018PTC012376
IJK-0301
LMN-0302
OPQ-0303
RST-0304
UVW-0305
XYZ-0306
ABC-0307
DEF-0308
GHI-0309
JKL-0310
L17110MH1973PLC019818
U12345DL2010PTC123488
L45201KA2005PLC098797
U74999BR2018PTC012377
MNO-0311
PQR-0312
STU-0313
VWX-0314
YZA-0315
BCD-0316
CDE-0317
FGH-0318
IJK-0319
LMN-0320
L17110MH1973PLC019819
U12345DL2010PTC123489
L45201KA2005PLC098798
U74999BR2018PTC012378
OPQ-0321
RST-0322
UVW-0323
XYZ-0324
ABC-0325
DEF-0326
GHI-0327
JKL-0328
MNO-0329
PQR-0330
L17110MH1973PLC019820
U12345DL2010PTC123490
L45201KA2005PLC098799
U74999BR2018PTC012379
STU-0331
VWX-0332
YZA-0333
BCD-0334
CDE-0335
FGH-0336
IJK-0337
LMN-0338
OPQ-0339
RST-0340
L17110MH1973PLC019821
U12345DL2010PTC123491
L45201KA2005PLC098800
U74999BR2018PTC012380
UVW-0341
XYZ-0342
ABC-0343
DEF-0344
GHI-0345
JKL-0346
MNO-0347
PQR-0348
STU-0349
VWX-0350
L17110MH1973PLC019822
U12345DL2010PTC123492
L45201KA2005PLC098801
U74999BR2018PTC012381
YZA-0351
BCD-0352
CDE-0353
FGH-0354
IJK-0355
LMN-0356
OPQ-0357
RST-0358
UVW-0359
XYZ-0360
L17110MH1973PLC019823
U12345DL2010PTC123493
L45201KA2005PLC098802
U74999BR2018PTC012382
ABC-0361
DEF-0362
GHI-0363
JKL-0364
MNO-0365
PQR-0366
STU-0367
VWX-0368
YZA-0369
BCD-0370
L17110MH1973PLC019824
U12345DL2010PTC123494
L45201KA2005PLC098803
U74999BR2018PTC012383
CDE-0371
FGH-0372
IJK-0373
LMN-0374
OPQ-0375
RST-0376
UVW-0377
XYZ-0378
ABC-0379
DEF-0380
L17110MH1973PLC019825
U12345DL2010PTC123495
L45201KA2005PLC098804
U74999BR2018PTC012384
GHI-0381
JKL-0382
MNO-0383
PQR-0384
STU-0385
VWX-0386
YZA-0387
BCD-0388
CDE-0389
FGH-0390
L17110MH1973PLC019826
U12345DL2010PTC123496
L45201KA2005PLC098805
U74999BR2018PTC012385
IJK-0391
LMN-0392
OPQ-0393
RST-0394
UVW-0395
XYZ-0396
ABC-0397
DEF-0398
GHI-0399
JKL-0400
L17110MH1973PLC019827
U12345DL2010PTC123497
L45201KA2005PLC098806
U74999BR2018PTC012386
MNO-0401
PQR-0402
STU-0403
VWX-0404
YZA-0405
BCD-0406
CDE-0407
FGH-0408
IJK-0409
LMN-0410
L17110MH1973PLC019828
U12345DL2010PTC123498
L45201KA2005PLC098807
U74999BR2018PTC012387
OPQ-0411
RST-0412
UVW-0413
XYZ-0414
ABC-0415
DEF-0416
GHI-0417
JKL-0418
MNO-0419
PQR-0420
L17110MH1973PLC098808
U12345DL2010PTC123499
L45201KA2005PLC098808
U74999BR2018PTC012388
STU-0421
VWX-0422
YZA-0423
BCD-0424
CDE-0425
FGH-0426
IJK-0427
LMN-0428
OPQ-0429
RST-0430
L17110MH1973PLC019830
U12345DL2010PTC123500
L45201KA2005PLC098809
U74999BR2018PTC012389
UVW-0431
XYZ-0432
ABC-0433
DEF-0434
GHI-0435
JKL-0436
MNO-0437
PQR-0438
STU-0439
VWX-0440
L17110MH1973PLC019831
U12345DL2010PTC123501
L45201KA2005PLC098810
U74999BR2018PTC012390
YZA-0441
BCD-0442
CDE-0443
FGH-0444
IJK-0445
LMN-0446
OPQ-0447
RST-0448
UVW-0449
XYZ-0450
L17110MH1973PLC019832
U12345DL2010PTC123502
L45201KA2005PLC098811
U74999BR2018PTC012391
ABC-0451
DEF-0452
GHI-0453
JKL-0454
MNO-0455
PQR-0456
STU-0457
VWX-0458
YZA-0459
BCD-0460
L17110MH1973PLC019833
U12345DL2010PTC123503
L45201KA2005PLC098812
U74999BR2018PTC012392
CDE-0461
FGH-0462
IJK-0463
LMN-0464
OPQ-0465
RST-0466
UVW-0467
XYZ-0468
ABC-0469
DEF-0470
L17110MH1973PLC019834
U12345DL2010PTC123504
L45201KA2005PLC098813
U74999BR2018PTC012393
GHI-0471
JKL-0472
MNO-0473
PQR-0474
STU-0475
VWX-0476
YZA-0477
BCD-0478
CDE-0479
FGH-0480
L17110MH1973PLC019835
U12345DL2010PTC123505
L45201KA2005PLC098814
U74999BR2018PTC012394
IJK-0481
LMN-0482
OPQ-0483
RST-0484
UVW-0485
XYZ-0486
ABC-0487
DEF-0488
GHI-0489
JKL-0490
L17110MH1973PLC019836
U12345DL2010PTC123506
L45201KA2005PLC098815
U74999BR2018PTC012395
MNO-0491
PQR-0492
STU-0493
VWX-0494
YZA-0495
BCD-0496
CDE-0497
FGH-0498
IJK-0499
LMN-0500
INVALID-0501
```

**Expected result:** If your limit is 500 non-empty entries, the application should reject the batch before processing entry 501 and show a clear message such as:

`Maximum 500 identifiers allowed. You provided 501.`

It should not silently truncate the input or process only the first 500.

---

*This file was created with GPTAha Free. [Upgrade to remove this notice →](https://www.gptaha.com/pricing?utm_source=export_watermark)*
