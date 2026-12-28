# Engineering Execution


## You

Alright. Let's finalize this as an engineering design, not just a list of technologies.

I want us to approach it as if we're a small engineering team receiving a product requirement from FileSure's founders.

We have three days. We have AI coding tools. We have a relatively constrained problem, but the assessment explicitly awards 20 points for system architecture and 35 for AI steering.

That gives us an opportunity to demonstrate proper engineering fundamentals without unnecessarily building distributed infrastructure.

My proposed approach is:

* Finalize the technology stack.

* Establish the architectural principles.

* Define the HLD.

* Define the LLD and module contracts.

* Define the data model and processing pipeline.

* Establish testing and quality requirements.

* Only then start implementation.

### 1\. Final technology stack

CIN Checker — Technology stack

Proposed final

![File:React-icon.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/rlkBUXTa3cxUZuEOJXHf7pTbkSDXx4aB_NqvixuVDXHHznKuj2YDx19YaWRtNdpGsIlcIfhDygU979PJnruAj_oaIb6261VA_fXyok781vPNapjake9HkXEzW5znt08Z_tdNa8GgqzlN7lnx1tbrj5SypZpCKdcgOhFDn1BKiql8FQwhzQzDPBARdOApBEc4?purpose=fullsize)

React

Frontend component architecture

UI

![Download Typescript Logo Vector Free | Logowik](https://images.openai.com/static-rsc-4/ccKhrmD0klNYYkKqhoji0rXcj_YQDRUrns4fyqEHQAF5xstpNmg3-Wlq7CfkcJY3lKJeTW0jJSjzRGpE4k_4at0cMBdK-K9Y1KoIkLUySOyQljla3xh-J9-tkEWrTIY_8mqsXGY63pcTpa_C24b37AVkNGQeva-Zslt_myNb-Ie6YtCPMnN1EE3aRMWrBsZU?purpose=fullsize)

TypeScript

Strongly typed domain models and business logic

Language

![File:Vitejs-logo.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/CrpqN4lAxZuj6O581iBgtIO9lcNvUVagfYaPJtn05tJ2ILcSnBnScdSIWwlyYK7_oEEi033-m3kH6Qa4rLcT7KJ9vLWznXccuoXy80n2btFMAVzzg5JL5nx1c7uNsQMUXKtID1LvbAKyNpg692Aq3VdoTdG5u9Li5Ov6RlB1MO8c19Q5Br9NBht3xjQd-wA2?purpose=fullsize)

Vite

Development server and build tooling

Build

![Logo Tailwind CSS – Logos PNG](https://images.openai.com/static-rsc-4/_LuijnO0N92EQcLPlGnTCtpumM0eoCNyNDQYKJbnJLOfXdbOadzeYFMf8DvayopAKJyeQE5DllyfhSagU26KejMmfKozjLiMx2PsZJePtGv0-1gRAasXNncOpy1DXTPQsYATK0lf1X9TOZ3PHLDMdzYnG7uCxU3tSAyN6CWOvn7VIf9ZjiCiK9dkb5raqeCU?purpose=fullsize)

Tailwind CSS

Responsive design system and styling

CSS

![lucide CDN by jsDelivr - A CDN for npm and GitHub](https://images.openai.com/static-rsc-4/XWeSODCXCXqqS61h9cXHeBs0F29eB5jBbs31_x4sen1801LCJZ7J9PCvYsdc30nIMj5CyC3TkLV3GTTnPP0bbi96qk0rSDoM0EpdQwr2dIUZVUw5-l5i1A6LnUm4xjFVS9Q9_dSo4kUTbqxJ4scKJNcKyhfdIsrGLMtgjIF8F2xaA9zv-m48tv-8y3c-e_pC?purpose=fullsize)

Lucide React

Consistent iconography

UI

![Vitest · GitHub](https://images.openai.com/static-rsc-4/x8UbgqVLMCalLkKy2t5_iqcQs5-407RgHJ8uNYfMrqU-a2jmLvVhqKzQ1gb9lvz15-NekGA3nWxyMwb53ltVbfNW0Wf22Ovu4yHKLw30qEt33q91S3Ova3__btvIjQ7ap7sj08pp41XM5vne0yiwzVCnQbDZT5nPv9Y0LRHfDY-d-AQipj3XYCTS3wNR5Rwv?purpose=fullsize)

Vitest

Unit and integration testing

Testing

![Migrating from enzyme to testing-library/react | geOps](https://images.openai.com/static-rsc-4/KVgCpfLOQgW3c9qTVyBi9R3HQizfiMXVSPLigfgk2ceJfFsdyLwUw3PKOMeUSjWTa1v6GS12t_iWhjGgJYS1pnbyFeRolTOhw1j7y4-kzy0cs8B_UcCKAMX_0jxmeT-4kslflg-qFoIf1PRgad7uRdWC7NQAyt_zzgA7MoHY8ERxuJ2yT_yaQkNxg45zAw0m?purpose=fullsize)

React Testing Library

Component behaviour testing

Testing

![Microsoft to acquire GitHub - AfterDawn](https://images.openai.com/static-rsc-4/MQxBAceGnrUEa4aVYtruFN9023LDri6zwP0riUdkhozgQlDZr5pSjhV80Bw7bGSRJbX3q8HIL-_DEnJVkQp0R8Uc_BE_R-LJUvdgSIVU0wUUviW6N-SykoKlMvY_cSkwsPRwaeCKImnN-Rn-5r80G6ZcC9MFlmuAI2dkxWTMrpjpoOccSANo_rLDTpqgRwGH?purpose=fullsize)

GitHub

Version control and public repository

Source

![Image Component with Next.js](https://images.openai.com/static-rsc-4/sttmHO2ArEjoNasmTb4pqQlLLpHO-ujGN8xgKEcTF5hGMw97xtAlCyZTSIONk_zPv0w7qJ5htrPDmLtmQM3rf_nvH1JU7g4kLUMkwmmHj8rTpLps1Vpq1qPMz7vwrnY6DF9E2XBQnH5_EN76umE4gGtt2SXnJjVErcH71saQp2J-MK7nCXZ59Lh9T--MK4LE?purpose=fullsize)

Vercel

Public production deployment

Hosting

### Why this particular combination?

* React gives us component reusability.

* TypeScript gives us type safety across the application.

* Vite keeps development and production builds simple.

* Tailwind lets us iterate quickly on the interface.

* Vitest lets us thoroughly test our domain logic.

* React Testing Library checks the actual user experience.

I would also use ESLint and Prettier for consistency.

What we're deliberately not choosing:

| Technology       | Decision | Reason                                  |
| ---------------- | -------- | --------------------------------------- |
| Next.js          | No       | No SSR or server functionality required |
| Express          | No       | No backend requirement                  |
| PostgreSQL/MySQL | No       | No persistent application data          |
| Redis            | No       | No background jobs                      |
| Redux/Zustand    | No       | React state is sufficient               |
| Prisma           | No       | No database                             |
| Docker           | No       | Unnecessary for this deployment         |

One important clarification: these are architectural decisions, not limitations. We can introduce these technologies if the product requirements change.

### 2\. System design fundamentals

This is the part I particularly want us to get right.

We don't need microservices, load balancers, message queues or distributed caching.

We need to demonstrate that we understand the fundamentals of good system design.

I want to implement eight principles.

### Principle 1: Separation of concerns

Each part of the application should have one clearly defined responsibility.

For example:

* UI handles presentation.

* Input processing handles parsing.

* Validators handle correctness.

* Decoders handle interpretation.

* Reference datasets handle mappings.

* Result aggregation handles output.

The React components should never contain CIN character-position validation logic.

### Principle 2: Single responsibility principle

Each module should have one reason to change.

For instance, if the government changes a state-code mapping, we should not have to modify our UI.

If the UI design changes, we should not have to modify the validation algorithm.

### Principle 3: Modularity and loose coupling

Our CIN and LLPIN validators should be independent.

Both should implement a shared contract, but neither should depend on the internal implementation of the other.

This means we can add new identifier types in the future without rewriting the entire application.

### Principle 4: High cohesion

Related functionality should live together.

For example, all CIN-specific rules belong in the CIN domain module.

We shouldn't scatter CIN-related regular expressions and mapping logic across ten React components.

### Principle 5: Deterministic processing

The same identifier and same specification version should always produce the same result.

This is especially important because the output is business information.

Our validators should be pure functions wherever possible.

```ts
validateCIN(identifier, referenceData)
```

No network requests, hidden state or random behaviour.

### Principle 6: Fail safely

We need to handle:

* Malformed input.

* Unknown codes.

* Unexpected characters.

* Empty lines.

* Unsupported identifier formats.

* Missing mapping entries.

One malformed identifier must never crash the entire batch.

### Principle 7: Scalability and performance

Even though this is a small application, it needs to handle bulk input.

We should design around:

* Linear-time processing.

* No unnecessary repeated mapping lookups.

* No unnecessary component re-renders.

* Efficient result rendering.

* Sensible input limits or graceful handling of exceptionally large batches.

We don't need distributed scalability. We need efficient local computation.

### Principle 8: Extensibility and maintainability

Suppose FileSure later wants to introduce:

* DIN validation.

* GSTIN validation.

* PAN validation.

* More identifier types.

We should be able to extend the domain layer without redesigning the UI or replacing the entire application.

That's where our modular architecture pays off.

### 3\. High-Level Design (HLD)

Now let's define the application as a system.

### Architectural style: Modular client-side application

We're choosing a layered, modular frontend architecture.

We have one deployable application, with independently testable domain modules.

We do not need a backend service for the defined scope.

### HLD diagram

```mermaid

flowchart TD
    U["User"] --> UI["Presentation Layer"]

    subgraph APP["React Application"]
        UI --> INPUT["Input Processing Layer"]
        INPUT --> ORCH["Validation Orchestrator"]

        ORCH --> CLASS["Identifier Classifier"]

        CLASS --> CIN["CIN Domain Module"]
        CLASS --> LLP["LLPIN Domain Module"]

        CIN --> VALID["Validation"]
        LLP --> VALID

        VALID --> DECODE["Decoding"]

        DECODE --> REF["Reference Data Catalog"]

        DECODE --> RESULT["Result Aggregator"]
        RESULT --> UI
    end
```

Let's examine the components.

### A. Presentation layer

Responsible for the complete user experience.

Components:

* `App`

* `Header`

* `InputPanel`

* `ResultsSummary`

* `ResultsTable`

* `ResultCard`

* `StatusBadge`

* `EmptyState`

* `ErrorList`

It accepts user input and displays the structured output.

It doesn't know how identifiers are validated internally.

### B. Input processing layer

Responsible for preparing raw input.

Operations:

* Accept multiline input.

* Split into individual lines.

* Trim whitespace.

* Normalize case where appropriate.

* Preserve original input and line number.

* Handle empty lines.

* Preserve duplicates and ordering.

Example:

```text
 L17110MH1973PLC019786

AAA-1234
invalid123
```

Produces three records, with original line positions preserved.

### C. Validation orchestration layer

This is the central coordinator.

Its responsibility is to:

* Receive parsed identifiers.

* Classify each identifier.

* Route it to the correct validator.

* Collect the result.

* Aggregate batch statistics.

* Return a consistent response.

It should not implement the individual CIN or LLPIN rules itself.

### D. Domain layer

This contains the actual business logic.

Two independent modules:

CIN domain

* Structural validation.

* Position-specific validation.

* State-code validation.

* Classification validation.

* Industry-code validation, subject to verified specification.

* Field extraction.

LLPIN domain

* Structural validation.

* Permitted character validation.

* LLP identification.

* Appropriate unavailable-field representation.

### E. Reference data layer

This is where our researched data lives.

For example:

```text
reference-data/
  state-codes.json
  company-classifications.json
  industry-codes.json
  specification-metadata.json
```

These should be sourced, versioned and documented.

We must not assume every five-digit industry number is valid merely because it contains five digits.

Likewise, historical state codes and classification variants need research.

### F. Result aggregation layer

This converts individual validation outputs into a single batch response.

For example:

```ts
interface BatchResult {
  total: number;
  valid: number;
  invalid: number;
  results: IdentifierResult[];
}
```

The UI can then display summary counts without recalculating validation logic.

### 4\. Low-Level Design (LLD)

Now we're getting into implementation contracts.

### A. Project directory structure

I'd finalize this structure:

```text
filesure-cin-checker/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── InputPanel.tsx
│   │   ├── ResultsSummary.tsx
│   │   ├── ResultsTable.tsx
│   │   ├── ResultCard.tsx
│   │   ├── StatusBadge.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── features/
│   │   └── identifier-checker/
│   │       ├── parser.ts
│   │       ├── classifier.ts
│   │       ├── orchestrator.ts
│   │       └── types.ts
│   │
│   ├── domain/
│   │   ├── cin/
│   │   │   ├── validator.ts
│   │   │   └── decoder.ts
│   │   │
│   │   └── llpin/
│   │       ├── validator.ts
│   │       └── decoder.ts
│   │
│   ├── data/
│   │   ├── state-codes.json
│   │   ├── company-types.json
│   │   ├── industry-codes.json
│   │   └── metadata.ts
│   │
│   ├── hooks/
│   │   └── useIdentifierChecker.ts
│   │
│   ├── utils/
│   │   └── formatters.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── tests/
│   ├── parser.test.ts
│   ├── classifier.test.ts
│   ├── cin.test.ts
│   ├── llpin.test.ts
│   ├── orchestrator.test.ts
│   └── ui.test.tsx
│
├── ai-chats/
│
├── README.md
├── package.json
├── vite.config.ts
└── tsconfig.json
```

This is enough modularity without turning a small application into an enterprise architecture exercise.

### B. Core data contracts

I want us to use TypeScript discriminated unions rather than one enormous interface containing optional fields for everything.

For example:

```ts
type IdentifierKind = "CIN" | "LLPIN" | "UNKNOWN";

type ValidationIssue = {
  code: string;
  message: string;
  position?: number;
};

interface BaseResult {
  originalInput: string;
  normalizedInput: string;
  lineNumber: number;
  kind: IdentifierKind;
  valid: boolean;
  errors: ValidationIssue[];
}
```

Then we define separate entity results.

```ts
interface CINResult extends BaseResult {
  kind: "CIN";
  entityType: "Company";

  listingStatus?: "Listed" | "Unlisted";
  state?: string;
  incorporationYear?: number;
  companyType?: string;
  industryCode?: string;
}
```

```ts
interface LLPINResult extends BaseResult {
  kind: "LLPIN";
  entityType: "LLP";
  listingStatus: "Not applicable";
  state: "Not encoded";
  incorporationYear: "Not encoded";
  companyType: "Not applicable";
}
```

The final type should also include an unknown-identifier result.

Why is this useful?

Because a CIN and an LLPIN have different information structures.

We shouldn't force them into an identical schema just to make the code look uniform.

We can still use a shared base contract for rendering and aggregation.

One further refinement: we should distinguish invalid identifiers from unrecognized formats and incomplete input. Those aren't necessarily the same failure.

### C. Core module contracts

These are the functions I expect our architecture to expose:

| Module          | Function             | Responsibility                    |
| --------------- | -------------------- | --------------------------------- |
| Parser          | parseInput()         | Split and normalize input         |
| Classifier      | classifyIdentifier() | Determine identifier category     |
| CIN validator   | validateCIN()        | Verify CIN structure              |
| CIN decoder     | decodeCIN()          | Extract encoded information       |
| LLPIN validator | validateLLPIN()      | Verify LLPIN structure            |
| LLPIN decoder   | decodeLLPIN()        | Return applicable LLP information |
| Orchestrator    | validateBatch()      | Coordinate all operations         |

An important design choice: validation and decoding should be separate.

We should not decode an identifier as though it were valid before completing the relevant checks.

### D. End-to-end execution flow

```mermaid

sequenceDiagram
    actor User
    participant UI as React UI
    participant Parser
    participant Engine as Orchestrator
    participant Validator as Domain Validator
    participant Decoder
    participant Data as Reference Data

    User->>UI: Paste multiple identifiers
    User->>UI: Click Validate
    UI->>Parser: parseInput(text)
    Parser-->>Engine: Parsed identifiers

    loop Each identifier
        Engine->>Engine: Classify identifier
        Engine->>Validator: Validate format
        Validator-->>Engine: Validation result

        alt Structurally valid CIN
            Engine->>Decoder: Decode CIN
            Decoder->>Data: Resolve code mappings
            Data-->>Decoder: Reference values
            Decoder-->>Engine: Decoded fields
        else Structurally valid LLPIN
            Engine->>Decoder: Decode LLPIN
            Decoder-->>Engine: Applicable LLP fields
        else Invalid or unknown
            Engine->>Engine: Collect exact errors
        end
    end

    Engine-->>UI: BatchResult
    UI-->>User: Render individual results
```

This gives us a clean request-response lifecycle without an HTTP API.

### 5\. Data architecture: the most important domain decision

I want to make one distinction explicit in the implementation.

Our reference datasets must be treated as first-class application data, not random constants scattered across the codebase.

Every dataset should have:

* A documented source.

* A specification/version reference.

* A clear mapping structure.

* Tests against known examples.

* An explicit policy for unknown values.

For example:

```ts
interface ReferenceMetadata {
  source: string;
  specificationVersion: string;
  lastReviewed: string;
}
```

The date and source must represent actual research, not something generated by AI.

Also, an unknown mapping should not automatically mean the whole identifier is invalid. We need to distinguish an invalid code from a valid code that our reference catalogue doesn't yet support.

That distinction will matter when the tool encounters older registrations.

### 6\. Non-functional requirements

These are the basic quality attributes I'd include in our design.

| Attribute       | Our implementation                         |
| --------------- | ------------------------------------------ |
| Performance     | O(n) batch processing                      |
| Reliability     | Isolated per-identifier errors             |
| Maintainability | Separate domain modules                    |
| Testability     | Pure validation functions                  |
| Security        | No unnecessary transmission of identifiers |
| Privacy         | Entire validation happens locally          |
| Accessibility   | Keyboard support, labels, semantic HTML    |
| Responsiveness  | Mobile-first layout                        |
| Extensibility   | New identifier validators can be added     |
| Consistency     | Stable typed result contracts              |

For extremely large batches, we can consider chunked processing or virtualization if profiling shows that rendering becomes a bottleneck. We don't need to introduce that complexity prematurely.

### 7\. Testing strategy

I want three testing levels.

Level 1 — Unit testing

Test the domain logic independently.

* CIN format validation.

* LLPIN format validation.

* Character positions.

* State mappings.

* Classification mappings.

* Invalid characters.

* Incorrect lengths.

* Boundary cases.

Level 2 — Integration testing

Test the entire processing pipeline.

For example:

```text
Raw multiline input
       ↓
Parser
       ↓
Classifier
       ↓
Validator
       ↓
Decoder
       ↓
Batch result
```

We verify that the correct output is generated for every input.

Level 3 — UI testing

Test actual user interactions:

* Paste identifiers.

* Click Validate.

* Clear the input.

* Switch between results.

* View invalid errors.

* Handle large batches.

* Use the interface on mobile.

We should also manually test the deployed application, not just localhost.

### 8\. Final architectural decisions

Here's the architecture decision record I'd put in our README.

| Decision         | Final choice                        |
| ---------------- | ----------------------------------- |
| Application type | Client-side SPA                     |
| Architecture     | Modular, layered frontend           |
| Frontend         | React + TypeScript                  |
| Build tool       | Vite                                |
| Styling          | Tailwind CSS                        |
| Domain logic     | Independent pure TypeScript modules |
| Reference data   | Versioned static datasets           |
| Backend          | Not required                        |
| Database         | Not required                        |
| Processing       | Browser-side batch processing       |
| Testing          | Vitest + React Testing Library      |
| Hosting          | Vercel                              |
| Source control   | Public GitHub                       |

### 9\. What we will NOT do

I want to explicitly protect us against overengineering.

We're not implementing:

* Microservices.

* Event-driven architecture.

* Distributed caching.

* Database persistence.

* Authentication.

* API gateways.

* Message queues.

* Container orchestration.

Those would be technically possible but architecturally unjustified for this requirement.

Good system design is not about using more components. It's about choosing the minimum components that correctly satisfy the requirements while remaining maintainable and extensible.

### 10\. Our next execution phase

### Architecture sign-off

Design proposed

What we have established

* React + TypeScript + Vite

* Modular client-side architecture

* Separate CIN and LLPIN domain modules

* Shared result contracts

* Independent reference-data layer

* Batch-processing orchestration

* Three-level testing strategy

* Public deployment strategy

    What remains before implementation

* Research authoritative CIN specification.

* Research authoritative LLPIN specification.

* Build verified reference datasets.

* Define exact validation rules.

* Prepare positive and negative test fixtures.

* Start implementation.

### One thing I want to emphasize

There is a reason I want the research phase before the implementation phase.

AI can generate a beautiful CIN validator in 30 seconds. It can also confidently generate an incorrect one in 30 seconds.

Our competitive advantage in this assignment won't be how quickly we generate code.

It will be how effectively we establish the correct specification, constrain the AI, verify the result, and correct its mistakes.

That's the 35-point category.

My recommendation is that we freeze this architecture now, subject only to changes justified by actual specification research.

Next, let's build the CIN/LLPIN technical specification and reference-data inventory. Once those are verified, we can give the AI a precise implementation contract instead of asking it to guess what a CIN means. 🤝


BRO. 😂 We're finally naming the damn thing.

I actually like Checks. It's short, clean, memorable, and tells you what the product does without sounding like some boring government portal.

But let's explore a few variations before we lock it in.

### Name contenders

### C

Checks

My favourite

Simple, confident, product-like. "Check your identifiers."

### V

VeriCheck

Communicates validation immediately. A little more conventional.

### C

CINdex

A clever CIN + index combination. More niche and technical.

### I

IDCheck

Broad enough to support more identifier types later.

### F

Firmly

Friendly, brandable, and business-oriented.

### My vote: Checks

I'd give it a clean identity:

Checks

Identifier validator

### Know what you're checking.

Validate CINs and LLPINs in bulk. Understand every identifier, one line at a time.

Format validation · Instant results · No uploads

One thing: we'd need to check name/domain conflicts before publishing. But for the project itself, Checks is a strong working name.

And bro, being outside your comfort zone is fine. We're going to build this one piece at a time. No pretending you understand something you don't. 🤝


Worked for 22s

BRO. Now we're setting this up like an actual engineering project. 😂🤝

Checks it is. And I'm treating the Git workflow as a project rule, not an afterthought.

### 1\. Our Git workflow

We'll use:

* `main` — stable, working code only.

* `feature/<name>` — one focused feature or milestone per branch.

* Scoped commits — each commit represents one coherent, reviewable change.

* Frequent commits — no need to cram everything into one giant commit.

* Merge completed branches into `main` using `--no-ff`.

* Tag meaningful milestones.

For example:

```text
main
 ├── feature/project-setup
 ├── feature/cin-validation
 ├── feature/llpin-validation
 ├── feature/batch-processing
 ├── feature/results-ui
 └── feature/testing-polish
```

We'll merge each branch only when its scope is complete and tested. We'll push branches to GitHub as we go.

### 2\. What should we build first?

I recommend starting with project setup, not the validator.

Our first milestone should establish a clean, runnable React + TypeScript + Vite application.

### First branch: `feature/project-setup`

We'll keep the initial setup deliberately small:

* Scaffold React + TypeScript + Vite.

* Install dependencies.

* Confirm the development server runs.

* Inspect the generated project structure.

* Commit the completed setup.

### 3\. Let's create the repository

Open your terminal and run:

```bash
mkdir Checks
cd Checks

git init -b main
git switch -c feature/project-setup

npm create vite@latest . -- --template react-ts
npm install
```

Then start the app:

```bash
npm run dev
```

Open the local URL Vite prints in your terminal. You should see the default React + Vite starter page.

Once that works, stop the server with `Ctrl + C` and make our first scoped commit:

```bash
git add .
git commit -m "chore: scaffold React TypeScript application with Vite"
```

Our commit convention:

| Prefix    | Purpose                 |
| --------- | ----------------------- |
| chore:    | Setup and configuration |
| feat:     | New functionality       |
| fix:      | Bug fixes               |
| test:     | Tests                   |
| docs:     | Documentation           |
| refactor: | Code restructuring      |

We'll push the feature branch and merge it into `main` once the milestone is complete.

### 4\. One important rule

We're not going to ask AI to generate the entire application in one shot.

We'll build, inspect, test, understand, and commit each meaningful piece. I want you to be able to explain every important architectural decision in that interview.

Your first mission: get the Vite starter running and make that first commit.

Send me the terminal output if anything goes wrong, or tell me when it's running. Then we'll inspect the generated files together before changing anything. 🤝


Next steps are yours man

## ChatGPT

BRO. 🤝 We're officially switching from planning mode to engineering mode.

I'm taking the lead as our engineering lead. You're the developer working alongside me. We'll make decisions together, but I'll control the sequence so we don't jump ahead, overengineer, or lose track of what we're building.

And one rule: **We do not move to the next milestone until the current one works.**

# Checks — Engineering execution roadmap

<box border radius="lg" gap={3} padding={3}>
  <row align="center" justify="between">
    **Project milestones**
    <badge color="info">In progress</badge>
  </row>
  <list connector="solid" marker="number" gap={3}>
    <list-item>
      **M1 — Project foundation**

      React, TypeScript, Vite, dependencies, Git configuration.
      <badge color="info">Starting here</badge>
    </list-item>
    <list-item>
      **M2 — Technical specification**

      CIN/LLPIN rules, authoritative sources, reference datasets.
    </list-item>
    <list-item>
      **M3 — Domain implementation**

      Independent CIN and LLPIN validators and decoders.
    </list-item>
    <list-item>
      **M4 — Processing engine**

      Parsing, classification, orchestration and batch results.
    </list-item>
    <list-item>
      **M5 — User interface**

      Input, validation, result tables, summaries and errors.
    </list-item>
    <list-item>
      **M6 — Testing and quality**

      Unit, integration, UI and edge-case testing.
    </list-item>
    <list-item>
      **M7 — Release**

      Documentation, GitHub, Vercel deployment and final verification.
    </list-item>
  </list>
</box>

## Our three-day execution strategy

| Day | Engineering objective |
|---|---|
| Day 1 | Foundation, research, specifications, domain logic |
| Day 2 | Processing engine, UI, integration |
| Day 3 | Testing, AI evaluation, documentation, deployment |

We'll protect time for AI steering documentation throughout, not write it all at the end.

# Milestone 1 — Project foundation

First, I need to establish where we currently stand.

**Have you already created the Checks project using the Vite commands from our previous step?**

{@body const [status,setStatus] = DIL.useState("not_started")}
<box border radius="lg" padding={3} gap={3}>
  <radio-group direction="col" value={status} onChange={setStatus}>
    <radio value="not_started">No, I haven't started setup yet.</radio>
    <radio value="running">Yes, Vite is running and I see the starter page.</radio>
    <radio value="committed">Yes, setup is complete and I've committed it.</radio>
    <radio value="error">I encountered an error during setup.</radio>
  </radio-group>
  <button block onClick={()=>GenUI.issueNewTurn(status==="not_started"?"I haven't started Checks setup. Guide me through it one command at a time.":status==="running"?"Vite is running and I see the starter page. Let's inspect the project structure.":status==="committed"?"Project setup is complete and committed. Let's inspect the repository and move forward.":"I encountered an error during Checks setup. Help me debug it.")}>Continue</button>
</box>

Once we establish that, we'll inspect the actual project files before making changes.

**One more engineering rule:** after every feature passes its tests, we'll create a scoped Git commit. No giant commits at the end.

Let's build something we can confidently defend in an engineering interview. Not just something that happens to work. 🔥

## You

Alright. Let's finalize this as an engineering design, not just a list of technologies.

I want us to approach it as if we're a small engineering team receiving a product requirement from FileSure's founders.

We have three days. We have AI coding tools. We have a relatively constrained problem, but the assessment explicitly awards 20 points for system architecture and 35 for AI steering.

That gives us an opportunity to demonstrate proper engineering fundamentals without unnecessarily building distributed infrastructure.

My proposed approach is:

* Finalize the technology stack.

* Establish the architectural principles.

* Define the HLD.

* Define the LLD and module contracts.

* Define the data model and processing pipeline.

* Establish testing and quality requirements.

* Only then start implementation.

### 1\. Final technology stack

CIN Checker — Technology stack

Proposed final

![File:React-icon.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/rlkBUXTa3cxUZuEOJXHf7pTbkSDXx4aB_NqvixuVDXHHznKuj2YDx19YaWRtNdpGsIlcIfhDygU979PJnruAj_oaIb6261VA_fXyok781vPNapjake9HkXEzW5znt08Z_tdNa8GgqzlN7lnx1tbrj5SypZpCKdcgOhFDn1BKiql8FQwhzQzDPBARdOApBEc4?purpose=fullsize)

React

Frontend component architecture

UI

![Download Typescript Logo Vector Free | Logowik](https://images.openai.com/static-rsc-4/ccKhrmD0klNYYkKqhoji0rXcj_YQDRUrns4fyqEHQAF5xstpNmg3-Wlq7CfkcJY3lKJeTW0jJSjzRGpE4k_4at0cMBdK-K9Y1KoIkLUySOyQljla3xh-J9-tkEWrTIY_8mqsXGY63pcTpa_C24b37AVkNGQeva-Zslt_myNb-Ie6YtCPMnN1EE3aRMWrBsZU?purpose=fullsize)

TypeScript

Strongly typed domain models and business logic

Language

![File:Vitejs-logo.svg - Wikimedia Commons](https://images.openai.com/static-rsc-4/CrpqN4lAxZuj6O581iBgtIO9lcNvUVagfYaPJtn05tJ2ILcSnBnScdSIWwlyYK7_oEEi033-m3kH6Qa4rLcT7KJ9vLWznXccuoXy80n2btFMAVzzg5JL5nx1c7uNsQMUXKtID1LvbAKyNpg692Aq3VdoTdG5u9Li5Ov6RlB1MO8c19Q5Br9NBht3xjQd-wA2?purpose=fullsize)

Vite

Development server and build tooling

Build

![Logo Tailwind CSS – Logos PNG](https://images.openai.com/static-rsc-4/_LuijnO0N92EQcLPlGnTCtpumM0eoCNyNDQYKJbnJLOfXdbOadzeYFMf8DvayopAKJyeQE5DllyfhSagU26KejMmfKozjLiMx2PsZJePtGv0-1gRAasXNncOpy1DXTPQsYATK0lf1X9TOZ3PHLDMdzYnG7uCxU3tSAyN6CWOvn7VIf9ZjiCiK9dkb5raqeCU?purpose=fullsize)

Tailwind CSS

Responsive design system and styling

CSS

![lucide CDN by jsDelivr - A CDN for npm and GitHub](https://images.openai.com/static-rsc-4/XWeSODCXCXqqS61h9cXHeBs0F29eB5jBbs31_x4sen1801LCJZ7J9PCvYsdc30nIMj5CyC3TkLV3GTTnPP0bbi96qk0rSDoM0EpdQwr2dIUZVUw5-l5i1A6LnUm4xjFVS9Q9_dSo4kUTbqxJ4scKJNcKyhfdIsrGLMtgjIF8F2xaA9zv-m48tv-8y3c-e_pC?purpose=fullsize)

Lucide React

Consistent iconography

UI

![Vitest · GitHub](https://images.openai.com/static-rsc-4/x8UbgqVLMCalLkKy2t5_iqcQs5-407RgHJ8uNYfMrqU-a2jmLvVhqKzQ1gb9lvz15-NekGA3nWxyMwb53ltVbfNW0Wf22Ovu4yHKLw30qEt33q91S3Ova3__btvIjQ7ap7sj08pp41XM5vne0yiwzVCnQbDZT5nPv9Y0LRHfDY-d-AQipj3XYCTS3wNR5Rwv?purpose=fullsize)

Vitest

Unit and integration testing

Testing

![Migrating from enzyme to testing-library/react | geOps](https://images.openai.com/static-rsc-4/KVgCpfLOQgW3c9qTVyBi9R3HQizfiMXVSPLigfgk2ceJfFsdyLwUw3PKOMeUSjWTa1v6GS12t_iWhjGgJYS1pnbyFeRolTOhw1j7y4-kzy0cs8B_UcCKAMX_0jxmeT-4kslflg-qFoIf1PRgad7uRdWC7NQAyt_zzgA7MoHY8ERxuJ2yT_yaQkNxg45zAw0m?purpose=fullsize)

React Testing Library

Component behaviour testing

Testing

![Microsoft to acquire GitHub - AfterDawn](https://images.openai.com/static-rsc-4/MQxBAceGnrUEa4aVYtruFN9023LDri6zwP0riUdkhozgQlDZr5pSjhV80Bw7bGSRJbX3q8HIL-_DEnJVkQp0R8Uc_BE_R-LJUvdgSIVU0wUUviW6N-SykoKlMvY_cSkwsPRwaeCKImnN-Rn-5r80G6ZcC9MFlmuAI2dkxWTMrpjpoOccSANo_rLDTpqgRwGH?purpose=fullsize)

GitHub

Version control and public repository

Source

![Image Component with Next.js](https://images.openai.com/static-rsc-4/sttmHO2ArEjoNasmTb4pqQlLLpHO-ujGN8xgKEcTF5hGMw97xtAlCyZTSIONk_zPv0w7qJ5htrPDmLtmQM3rf_nvH1JU7g4kLUMkwmmHj8rTpLps1Vpq1qPMz7vwrnY6DF9E2XBQnH5_EN76umE4gGtt2SXnJjVErcH71saQp2J-MK7nCXZ59Lh9T--MK4LE?purpose=fullsize)

Vercel

Public production deployment

Hosting

### Why this particular combination?

* React gives us component reusability.

* TypeScript gives us type safety across the application.

* Vite keeps development and production builds simple.

* Tailwind lets us iterate quickly on the interface.

* Vitest lets us thoroughly test our domain logic.

* React Testing Library checks the actual user experience.

I would also use ESLint and Prettier for consistency.

What we're deliberately not choosing:

| Technology       | Decision | Reason                                  |
| ---------------- | -------- | --------------------------------------- |
| Next.js          | No       | No SSR or server functionality required |
| Express          | No       | No backend requirement                  |
| PostgreSQL/MySQL | No       | No persistent application data          |
| Redis            | No       | No background jobs                      |
| Redux/Zustand    | No       | React state is sufficient               |
| Prisma           | No       | No database                             |
| Docker           | No       | Unnecessary for this deployment         |

One important clarification: these are architectural decisions, not limitations. We can introduce these technologies if the product requirements change.

### 2\. System design fundamentals

This is the part I particularly want us to get right.

We don't need microservices, load balancers, message queues or distributed caching.

We need to demonstrate that we understand the fundamentals of good system design.

I want to implement eight principles.

### Principle 1: Separation of concerns

Each part of the application should have one clearly defined responsibility.

For example:

* UI handles presentation.

* Input processing handles parsing.

* Validators handle correctness.

* Decoders handle interpretation.

* Reference datasets handle mappings.

* Result aggregation handles output.

The React components should never contain CIN character-position validation logic.

### Principle 2: Single responsibility principle

Each module should have one reason to change.

For instance, if the government changes a state-code mapping, we should not have to modify our UI.

If the UI design changes, we should not have to modify the validation algorithm.

### Principle 3: Modularity and loose coupling

Our CIN and LLPIN validators should be independent.

Both should implement a shared contract, but neither should depend on the internal implementation of the other.

This means we can add new identifier types in the future without rewriting the entire application.

### Principle 4: High cohesion

Related functionality should live together.

For example, all CIN-specific rules belong in the CIN domain module.

We shouldn't scatter CIN-related regular expressions and mapping logic across ten React components.

### Principle 5: Deterministic processing

The same identifier and same specification version should always produce the same result.

This is especially important because the output is business information.

Our validators should be pure functions wherever possible.

```ts
validateCIN(identifier, referenceData)
```

No network requests, hidden state or random behaviour.

### Principle 6: Fail safely

We need to handle:

* Malformed input.

* Unknown codes.

* Unexpected characters.

* Empty lines.

* Unsupported identifier formats.

* Missing mapping entries.

One malformed identifier must never crash the entire batch.

### Principle 7: Scalability and performance

Even though this is a small application, it needs to handle bulk input.

We should design around:

* Linear-time processing.

* No unnecessary repeated mapping lookups.

* No unnecessary component re-renders.

* Efficient result rendering.

* Sensible input limits or graceful handling of exceptionally large batches.

We don't need distributed scalability. We need efficient local computation.

### Principle 8: Extensibility and maintainability

Suppose FileSure later wants to introduce:

* DIN validation.

* GSTIN validation.

* PAN validation.

* More identifier types.

We should be able to extend the domain layer without redesigning the UI or replacing the entire application.

That's where our modular architecture pays off.

### 3\. High-Level Design (HLD)

Now let's define the application as a system.

### Architectural style: Modular client-side application

We're choosing a layered, modular frontend architecture.

We have one deployable application, with independently testable domain modules.

We do not need a backend service for the defined scope.

### HLD diagram

```mermaid

flowchart TD
    U["User"] --> UI["Presentation Layer"]

    subgraph APP["React Application"]
        UI --> INPUT["Input Processing Layer"]
        INPUT --> ORCH["Validation Orchestrator"]

        ORCH --> CLASS["Identifier Classifier"]

        CLASS --> CIN["CIN Domain Module"]
        CLASS --> LLP["LLPIN Domain Module"]

        CIN --> VALID["Validation"]
        LLP --> VALID

        VALID --> DECODE["Decoding"]

        DECODE --> REF["Reference Data Catalog"]

        DECODE --> RESULT["Result Aggregator"]
        RESULT --> UI
    end
```

Let's examine the components.

### A. Presentation layer

Responsible for the complete user experience.

Components:

* `App`

* `Header`

* `InputPanel`

* `ResultsSummary`

* `ResultsTable`

* `ResultCard`

* `StatusBadge`

* `EmptyState`

* `ErrorList`

It accepts user input and displays the structured output.

It doesn't know how identifiers are validated internally.

### B. Input processing layer

Responsible for preparing raw input.

Operations:

* Accept multiline input.

* Split into individual lines.

* Trim whitespace.

* Normalize case where appropriate.

* Preserve original input and line number.

* Handle empty lines.

* Preserve duplicates and ordering.

Example:

```text
 L17110MH1973PLC019786

AAA-1234
invalid123
```

Produces three records, with original line positions preserved.

### C. Validation orchestration layer

This is the central coordinator.

Its responsibility is to:

* Receive parsed identifiers.

* Classify each identifier.

* Route it to the correct validator.

* Collect the result.

* Aggregate batch statistics.

* Return a consistent response.

It should not implement the individual CIN or LLPIN rules itself.

### D. Domain layer

This contains the actual business logic.

Two independent modules:

CIN domain

* Structural validation.

* Position-specific validation.

* State-code validation.

* Classification validation.

* Industry-code validation, subject to verified specification.

* Field extraction.

LLPIN domain

* Structural validation.

* Permitted character validation.

* LLP identification.

* Appropriate unavailable-field representation.

### E. Reference data layer

This is where our researched data lives.

For example:

```text
reference-data/
  state-codes.json
  company-classifications.json
  industry-codes.json
  specification-metadata.json
```

These should be sourced, versioned and documented.

We must not assume every five-digit industry number is valid merely because it contains five digits.

Likewise, historical state codes and classification variants need research.

### F. Result aggregation layer

This converts individual validation outputs into a single batch response.

For example:

```ts
interface BatchResult {
  total: number;
  valid: number;
  invalid: number;
  results: IdentifierResult[];
}
```

The UI can then display summary counts without recalculating validation logic.

### 4\. Low-Level Design (LLD)

Now we're getting into implementation contracts.

### A. Project directory structure

I'd finalize this structure:

```text
filesure-cin-checker/
│
├── public/
│
├── src/
│   │
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── InputPanel.tsx
│   │   ├── ResultsSummary.tsx
│   │   ├── ResultsTable.tsx
│   │   ├── ResultCard.tsx
│   │   ├── StatusBadge.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── features/
│   │   └── identifier-checker/
│   │       ├── parser.ts
│   │       ├── classifier.ts
│   │       ├── orchestrator.ts
│   │       └── types.ts
│   │
│   ├── domain/
│   │   ├── cin/
│   │   │   ├── validator.ts
│   │   │   └── decoder.ts
│   │   │
│   │   └── llpin/
│   │       ├── validator.ts
│   │       └── decoder.ts
│   │
│   ├── data/
│   │   ├── state-codes.json
│   │   ├── company-types.json
│   │   ├── industry-codes.json
│   │   └── metadata.ts
│   │
│   ├── hooks/
│   │   └── useIdentifierChecker.ts
│   │
│   ├── utils/
│   │   └── formatters.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── tests/
│   ├── parser.test.ts
│   ├── classifier.test.ts
│   ├── cin.test.ts
│   ├── llpin.test.ts
│   ├── orchestrator.test.ts
│   └── ui.test.tsx
│
├── ai-chats/
│
├── README.md
├── package.json
├── vite.config.ts
└── tsconfig.json
```

This is enough modularity without turning a small application into an enterprise architecture exercise.

### B. Core data contracts

I want us to use TypeScript discriminated unions rather than one enormous interface containing optional fields for everything.

For example:

```ts
type IdentifierKind = "CIN" | "LLPIN" | "UNKNOWN";

type ValidationIssue = {
  code: string;
  message: string;
  position?: number;
};

interface BaseResult {
  originalInput: string;
  normalizedInput: string;
  lineNumber: number;
  kind: IdentifierKind;
  valid: boolean;
  errors: ValidationIssue[];
}
```

Then we define separate entity results.

```ts
interface CINResult extends BaseResult {
  kind: "CIN";
  entityType: "Company";

  listingStatus?: "Listed" | "Unlisted";
  state?: string;
  incorporationYear?: number;
  companyType?: string;
  industryCode?: string;
}
```

```ts
interface LLPINResult extends BaseResult {
  kind: "LLPIN";
  entityType: "LLP";
  listingStatus: "Not applicable";
  state: "Not encoded";
  incorporationYear: "Not encoded";
  companyType: "Not applicable";
}
```

The final type should also include an unknown-identifier result.

Why is this useful?

Because a CIN and an LLPIN have different information structures.

We shouldn't force them into an identical schema just to make the code look uniform.

We can still use a shared base contract for rendering and aggregation.

One further refinement: we should distinguish invalid identifiers from unrecognized formats and incomplete input. Those aren't necessarily the same failure.

### C. Core module contracts

These are the functions I expect our architecture to expose:

| Module          | Function             | Responsibility                    |
| --------------- | -------------------- | --------------------------------- |
| Parser          | parseInput()         | Split and normalize input         |
| Classifier      | classifyIdentifier() | Determine identifier category     |
| CIN validator   | validateCIN()        | Verify CIN structure              |
| CIN decoder     | decodeCIN()          | Extract encoded information       |
| LLPIN validator | validateLLPIN()      | Verify LLPIN structure            |
| LLPIN decoder   | decodeLLPIN()        | Return applicable LLP information |
| Orchestrator    | validateBatch()      | Coordinate all operations         |

An important design choice: validation and decoding should be separate.

We should not decode an identifier as though it were valid before completing the relevant checks.

### D. End-to-end execution flow

```mermaid

sequenceDiagram
    actor User
    participant UI as React UI
    participant Parser
    participant Engine as Orchestrator
    participant Validator as Domain Validator
    participant Decoder
    participant Data as Reference Data

    User->>UI: Paste multiple identifiers
    User->>UI: Click Validate
    UI->>Parser: parseInput(text)
    Parser-->>Engine: Parsed identifiers

    loop Each identifier
        Engine->>Engine: Classify identifier
        Engine->>Validator: Validate format
        Validator-->>Engine: Validation result

        alt Structurally valid CIN
            Engine->>Decoder: Decode CIN
            Decoder->>Data: Resolve code mappings
            Data-->>Decoder: Reference values
            Decoder-->>Engine: Decoded fields
        else Structurally valid LLPIN
            Engine->>Decoder: Decode LLPIN
            Decoder-->>Engine: Applicable LLP fields
        else Invalid or unknown
            Engine->>Engine: Collect exact errors
        end
    end

    Engine-->>UI: BatchResult
    UI-->>User: Render individual results
```

This gives us a clean request-response lifecycle without an HTTP API.

### 5\. Data architecture: the most important domain decision

I want to make one distinction explicit in the implementation.

Our reference datasets must be treated as first-class application data, not random constants scattered across the codebase.

Every dataset should have:

* A documented source.

* A specification/version reference.

* A clear mapping structure.

* Tests against known examples.

* An explicit policy for unknown values.

For example:

```ts
interface ReferenceMetadata {
  source: string;
  specificationVersion: string;
  lastReviewed: string;
}
```

The date and source must represent actual research, not something generated by AI.

Also, an unknown mapping should not automatically mean the whole identifier is invalid. We need to distinguish an invalid code from a valid code that our reference catalogue doesn't yet support.

That distinction will matter when the tool encounters older registrations.

### 6\. Non-functional requirements

These are the basic quality attributes I'd include in our design.

| Attribute       | Our implementation                         |
| --------------- | ------------------------------------------ |
| Performance     | O(n) batch processing                      |
| Reliability     | Isolated per-identifier errors             |
| Maintainability | Separate domain modules                    |
| Testability     | Pure validation functions                  |
| Security        | No unnecessary transmission of identifiers |
| Privacy         | Entire validation happens locally          |
| Accessibility   | Keyboard support, labels, semantic HTML    |
| Responsiveness  | Mobile-first layout                        |
| Extensibility   | New identifier validators can be added     |
| Consistency     | Stable typed result contracts              |

For extremely large batches, we can consider chunked processing or virtualization if profiling shows that rendering becomes a bottleneck. We don't need to introduce that complexity prematurely.

### 7\. Testing strategy

I want three testing levels.

Level 1 — Unit testing

Test the domain logic independently.

* CIN format validation.

* LLPIN format validation.

* Character positions.

* State mappings.

* Classification mappings.

* Invalid characters.

* Incorrect lengths.

* Boundary cases.

Level 2 — Integration testing

Test the entire processing pipeline.

For example:

```text
Raw multiline input
       ↓
Parser
       ↓
Classifier
       ↓
Validator
       ↓
Decoder
       ↓
Batch result
```

We verify that the correct output is generated for every input.

Level 3 — UI testing

Test actual user interactions:

* Paste identifiers.

* Click Validate.

* Clear the input.

* Switch between results.

* View invalid errors.

* Handle large batches.

* Use the interface on mobile.

We should also manually test the deployed application, not just localhost.

### 8\. Final architectural decisions

Here's the architecture decision record I'd put in our README.

| Decision         | Final choice                        |
| ---------------- | ----------------------------------- |
| Application type | Client-side SPA                     |
| Architecture     | Modular, layered frontend           |
| Frontend         | React + TypeScript                  |
| Build tool       | Vite                                |
| Styling          | Tailwind CSS                        |
| Domain logic     | Independent pure TypeScript modules |
| Reference data   | Versioned static datasets           |
| Backend          | Not required                        |
| Database         | Not required                        |
| Processing       | Browser-side batch processing       |
| Testing          | Vitest + React Testing Library      |
| Hosting          | Vercel                              |
| Source control   | Public GitHub                       |

### 9\. What we will NOT do

I want to explicitly protect us against overengineering.

We're not implementing:

* Microservices.

* Event-driven architecture.

* Distributed caching.

* Database persistence.

* Authentication.

* API gateways.

* Message queues.

* Container orchestration.

Those would be technically possible but architecturally unjustified for this requirement.

Good system design is not about using more components. It's about choosing the minimum components that correctly satisfy the requirements while remaining maintainable and extensible.

### 10\. Our next execution phase

### Architecture sign-off

Design proposed

What we have established

* React + TypeScript + Vite

* Modular client-side architecture

* Separate CIN and LLPIN domain modules

* Shared result contracts

* Independent reference-data layer

* Batch-processing orchestration

* Three-level testing strategy

* Public deployment strategy

    What remains before implementation

* Research authoritative CIN specification.

* Research authoritative LLPIN specification.

* Build verified reference datasets.

* Define exact validation rules.

* Prepare positive and negative test fixtures.

* Start implementation.

### One thing I want to emphasize

There is a reason I want the research phase before the implementation phase.

AI can generate a beautiful CIN validator in 30 seconds. It can also confidently generate an incorrect one in 30 seconds.

Our competitive advantage in this assignment won't be how quickly we generate code.

It will be how effectively we establish the correct specification, constrain the AI, verify the result, and correct its mistakes.

That's the 35-point category.

My recommendation is that we freeze this architecture now, subject only to changes justified by actual specification research.

Next, let's build the CIN/LLPIN technical specification and reference-data inventory. Once those are verified, we can give the AI a precise implementation contract instead of asking it to guess what a CIN means. 🤝


BRO. 😂 We're finally naming the damn thing.

I actually like Checks. It's short, clean, memorable, and tells you what the product does without sounding like some boring government portal.

But let's explore a few variations before we lock it in.

### Name contenders

### C

Checks

My favourite

Simple, confident, product-like. "Check your identifiers."

### V

VeriCheck

Communicates validation immediately. A little more conventional.

### C

CINdex

A clever CIN + index combination. More niche and technical.

### I

IDCheck

Broad enough to support more identifier types later.

### F

Firmly

Friendly, brandable, and business-oriented.

### My vote: Checks

I'd give it a clean identity:

Checks

Identifier validator

### Know what you're checking.

Validate CINs and LLPINs in bulk. Understand every identifier, one line at a time.

Format validation · Instant results · No uploads

One thing: we'd need to check name/domain conflicts before publishing. But for the project itself, Checks is a strong working name.

And bro, being outside your comfort zone is fine. We're going to build this one piece at a time. No pretending you understand something you don't. 🤝


Worked for 22s

BRO. Now we're setting this up like an actual engineering project. 😂🤝

Checks it is. And I'm treating the Git workflow as a project rule, not an afterthought.

### 1\. Our Git workflow

We'll use:

* `main` — stable, working code only.

* `feature/<name>` — one focused feature or milestone per branch.

* Scoped commits — each commit represents one coherent, reviewable change.

* Frequent commits — no need to cram everything into one giant commit.

* Merge completed branches into `main` using `--no-ff`.

* Tag meaningful milestones.

For example:

```text
main
 ├── feature/project-setup
 ├── feature/cin-validation
 ├── feature/llpin-validation
 ├── feature/batch-processing
 ├── feature/results-ui
 └── feature/testing-polish
```

We'll merge each branch only when its scope is complete and tested. We'll push branches to GitHub as we go.

### 2\. What should we build first?

I recommend starting with project setup, not the validator.

Our first milestone should establish a clean, runnable React + TypeScript + Vite application.

### First branch: `feature/project-setup`

We'll keep the initial setup deliberately small:

* Scaffold React + TypeScript + Vite.

* Install dependencies.

* Confirm the development server runs.

* Inspect the generated project structure.

* Commit the completed setup.

### 3\. Let's create the repository

Open your terminal and run:

```bash
mkdir Checks
cd Checks

git init -b main
git switch -c feature/project-setup

npm create vite@latest . -- --template react-ts
npm install
```

Then start the app:

```bash
npm run dev
```

Open the local URL Vite prints in your terminal. You should see the default React + Vite starter page.

Once that works, stop the server with `Ctrl + C` and make our first scoped commit:

```bash
git add .
git commit -m "chore: scaffold React TypeScript application with Vite"
```

Our commit convention:

| Prefix    | Purpose                 |
| --------- | ----------------------- |
| chore:    | Setup and configuration |
| feat:     | New functionality       |
| fix:      | Bug fixes               |
| test:     | Tests                   |
| docs:     | Documentation           |
| refactor: | Code restructuring      |

We'll push the feature branch and merge it into `main` once the milestone is complete.

### 4\. One important rule

We're not going to ask AI to generate the entire application in one shot.

We'll build, inspect, test, understand, and commit each meaningful piece. I want you to be able to explain every important architectural decision in that interview.

Your first mission: get the Vite starter running and make that first commit.

Send me the terminal output if anything goes wrong, or tell me when it's running. Then we'll inspect the generated files together before changing anything. 🤝

CIN checker
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Wednesday, 30 December at 11:59 pm India time.

The task: build a CIN checker
Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means:

Valid or not (and if not, exactly what is wrong)
Company or LLP
Listed or unlisted
State
Year of incorporation
Company type (public, private, one-person company, government company, …)
Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:

How clear and pleasant it is to use, the first time, with no instructions
Layout, typography, spacing and colour
How it looks and works on a phone as well as on a laptop
What it shows when the input is empty, wrong, or very long
What to send
Live link to the page. It must open for anyone, without signing in.
Code repository. A public GitHub link, with all your code pushed.
Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.

What we look at
Does it work? We’ll paste in tricky numbers.
Is it well designed? Would a first-time visitor understand it and enjoy it?
How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
Do you understand what you built? Can you explain it simply?
Send my project

Send your work
We need all four, and every link must open for anyone without signing in. We test each link when you press Send and tell you which one to fix. You can send only once.

The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:

What you built. Open the page and use it, the way a customer would.
How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
The decisions you made. What did you choose, and why? What did you decide against?
How you steered the AI. What did you ask for, and where did you have to change its direction?
What the AI got wrong. Show us a real example.
How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.

Live page
The working page, open to anyone. Not a file and not localhost

https://your-project.vercel.app
GitHub repository
It must be public. We read your code from here, so push all of it

https://github.com/your-name/your-project
Your AI chats
Use each chat’s Share button and paste that link, one on each line, up to 10. The address in your browser bar is private. Also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository, with a chat-export browser extension. We don’t accept a project without it: we can’t always open share links, and a chat we can’t read counts as not sent

https://claude.ai/share/…
0 of 10 links

Video
YouTube (unlisted), Loom or Google Drive. About 5 minutes, 10 at most, with your screen, face and voice. Share it so anyone with the link can watch

https://www.loom.com/share/…
Anything we should know? optional
0 of 600 characters


I have read how to make the video and I followed it: I explain my project in my own words, and I don’t read from a script

My video shows my screen, face and voice, and every link opens without signing in
Send my project


Next steps are yours man 

We have three days

## ChatGPT

BRO. NOW we have the actual assignment. 😂🤝

I've read the entire FileSure requirement, including the assessment criteria, submission instructions and video expectations.

We're going to approach this differently from a normal college project.

**Our objective is not to build the most complicated CIN checker. It's to build the most reliable, polished and well-engineered CIN checker we can, while proving that we know how to steer AI.**

And we have three days: December 27–30, 2026.

First, one important correction to our earlier plan: the founders estimate this as a three-hour task. We can spend more time making it excellent, but we must not let architecture documentation consume time that should go into functionality, testing and presentation.

# 1. What FileSure is actually evaluating

<box border radius="lg" padding={3} gap={3}>
  <title size="2xl" color="default" tabularNums>100 points</title>
  <text color="secondary" size="xs">Assessment breakdown</text>
  {#each [{n:"AI steering",v:35,c:"#16A34A"},{n:"System architecture",v:20,c:"#3B82F6"},{n:"Functionality",v:20,c:"#8B5CF6"},{n:"Presentation",v:15,c:"#D97706"},{n:"Design",v:10,c:"#64748B"}] as x}
    <box gap={1}>
      <row justify="between">
        **{x.n}**
        <text tabularNums weight="semibold">{x.v}/100</text>
      </row>
      <box background="surface-tertiary" height="9px" radius="full" clip>
        <box background={x.c} height="9px" radius="full" width={`${x.v}%`}/>
      </box>
    </box>
  {/each}
</box>

The interesting thing is that AI steering and architecture account for 55% of the score.

But functionality and presentation are still 35%. We cannot sacrifice the actual product to write impressive documentation.

Our priorities:

1. Correctness backed by research.
2. Evidence of effective AI steering.
3. Clean, explainable architecture.
4. Excellent user experience.
5. A convincing demonstration.

# 2. Freeze the actual product scope

We're building:

**Checks — CIN & LLPIN Identifier Checker**

A browser-based tool where a user pastes multiple identifiers and receives an individual explanation for every entry.

The required outputs are:

| Field | CIN | LLPIN |
|---|---|---|
| Validity | Yes | Yes |
| Identifier type | Company | LLP |
| Listed/unlisted | Applicable | Not applicable |
| State | Decode where supported | Not encoded |
| Incorporation year | Decode | Not encoded |
| Company type | Decode | Not applicable |

We will distinguish between:
- Valid identifiers.
- Invalid identifiers.
- Unrecognized formats.
- Valid structures with unknown reference mappings.

That last distinction is particularly important.

# 3. One important technical finding from initial research

Before implementation, there are two things we must get right.

**CIN structure**

The Government of India's Ministry of Statistics and Programme Implementation publishes a CIN breakdown in its Annual Survey of Industries instruction manual.

It documents this structure:

| Positions | Meaning |
|---|---|
| 1 | Listing status |
| 2–6 | Industry code |
| 7–8 | State code |
| 9–12 | Incorporation year |
| 13–15 | Ownership/company type |
| 16–21 | ROC registration number |

<Cite refs={["turn237487search47","turn237487search4"]}/>

For example:

`L17110MH1973PLC019786`

<box border radius="lg" padding={3} gap={2}>
  <title size="lg">CIN anatomy</title>
  <grid columns={6} gap={1}>
    {#each [{v:"L",l:"Listing"},{v:"17110",l:"Industry"},{v:"MH",l:"State"},{v:"1973",l:"Year"},{v:"PLC",l:"Type"},{v:"019786",l:"ROC number"}] as p}
      <grid-item>
        <box background="surface-secondary" radius="md" padding={1} align="center" gap={1}>
          <title size="lg" color="default">{p.v}</title>
          <caption>{p.l}</caption>
        </box>
      </grid-item>
    {/each}
  </grid>
  <text color="secondary" size="xs">Illustrative breakdown of the supplied CIN.</text>
</box>

**LLPIN structure**

The supplied example `AAA-1234` represents seven alphanumeric characters separated by a hyphen.

Crucially, unlike CIN, an LLPIN does not encode the state, incorporation year or company type.

The MCA provides an official <Link ref="turn237487search2" title="Find LLPIN service"/>. We will verify the exact format rules and test cases before treating a regular expression as authoritative. <Cite refs={["turn237487search6","turn237487search48"]}/>

**Another important distinction:** our local application can verify identifier structure and decode embedded information. It cannot independently prove that a CIN or LLPIN exists in the MCA registry or that the entity is currently active. We must not misrepresent format validation as official registry verification.

# 4. Architecture: what we're actually going to implement

We're retaining our modular architecture, with one small refinement.

<box border radius="lg" padding={3} gap={2}>
  <title size="lg">Checks — system architecture</title>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    **React presentation layer**

    <caption>Input · Results · Summary · Errors</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    **Application layer**

    <caption>Parser · Classifier · Orchestrator</caption>
  </box>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <grid columns={2} gap={2}>
    <grid-item>
      <box border radius="md" padding={2} align="center" gap={1}>
        **CIN module**
        <caption>Validator</caption>
        <caption>Decoder</caption>
      </box>
    </grid-item>
    <grid-item>
      <box border radius="md" padding={2} align="center" gap={1}>
        **LLPIN module**
        <caption>Validator</caption>
        <caption>Decoder</caption>
      </box>
    </grid-item>
  </grid>
  <box align="center">
    <icon name="arrow-down" color="secondary" size="lg"/>
  </box>
  <box background="surface-secondary" radius="md" padding={3} align="center">
    **Reference data + result aggregation**

    <caption>Mappings · Specification metadata · Batch statistics</caption>
  </box>
</box>

No backend. No database. No unnecessary infrastructure.

One additional architectural decision: the validator should return structured errors with codes and positions, rather than just `true` or `false`.

That allows the interface to explain exactly what's wrong.

# 5. Our three-day execution schedule

<box border radius="lg" padding={3} gap={3}>
  <row justify="between" align="center">
    **December 27 — Foundation**
    <badge color="info">Day 1</badge>
  </row>
  - [ ] Establish project repository.
  - [ ] Install and configure stack.
  - [ ] Research authoritative specifications.
  - [ ] Define validation rules.
  - [ ] Create test fixtures.
  - [ ] Document architecture decisions.
  <divider color="subtle"/>
  <row justify="between" align="center">
    **December 28 — Engineering**
    <badge>Day 2</badge>
  </row>
  - [ ] Implement CIN validator.
  - [ ] Implement LLPIN validator.
  - [ ] Implement decoders.
  - [ ] Implement batch-processing engine.
  - [ ] Build complete UI.
  - [ ] Run integration tests.
  <divider color="subtle"/>
  <row justify="between" align="center">
    **December 29 — Quality and release**
    <badge>Day 3</badge>
  </row>
  - [ ] Test edge cases and long inputs.
  - [ ] Polish desktop and mobile experience.
  - [ ] Document AI steering decisions.
  - [ ] Export complete AI conversations.
  - [ ] Deploy on Vercel.
  - [ ] Push public GitHub repository.
  - [ ] Record demonstration video.
  - [ ] Verify all four submission requirements.
</box>

<text color="secondary" size="xs">Final deadline: December 30, 2026, 11:59 PM IST. Our target is to finish on December 29, leaving a buffer.</text>

# 6. The 35-point AI steering strategy

This deserves its own attention.

We're going to maintain an `ai-chats/` folder containing the actual unedited conversations, as FileSure requires.

But we'll also maintain an engineering decision log.

For each meaningful AI-assisted task, record:

| Item | What we document |
|---|---|
| Task | What we wanted to build |
| Context | Requirements given to AI |
| Constraints | What AI was allowed to change |
| Verification | How we tested its output |
| Mistake | What AI got wrong, if anything |
| Correction | How we redirected it |
| Decision | What we accepted and why |

We'll preserve genuine examples of AI mistakes and corrections. We won't manufacture mistakes to make the documentation look impressive.

This will help us explain our engineering process during the interview.

---

# 7. Our immediate next action

We're not writing the CIN validator yet.

First, we establish the repository state and then build our technical specification.

I need one answer before giving you commands, because I don't want us accidentally creating a second project or overwriting anything.

**Have you already created the `Checks` React + TypeScript + Vite project, or are we starting from scratch?**

We'll proceed one terminal step at a time.

And remember: I'll explain why we're doing something, not just give you commands to copy. I want you to understand this project well enough to modify it live in that 30-minute interview.

Let's get this shortlisted, bro. 🤝🔥

## You

Yes done and dusted 

Worked for 22s

BRO. Now we're setting this up like an actual engineering project. 😂🤝

Checks it is. And I'm treating the Git workflow as a project rule, not an afterthought.

### 1\. Our Git workflow

We'll use:

* `main` — stable, working code only.

* `feature/<name>` — one focused feature or milestone per branch.

* Scoped commits — each commit represents one coherent, reviewable change.

* Frequent commits — no need to cram everything into one giant commit.

* Merge completed branches into `main` using `--no-ff`.

* Tag meaningful milestones.

For example:

```text
main
 ├── feature/project-setup
 ├── feature/cin-validation
 ├── feature/llpin-validation
 ├── feature/batch-processing
 ├── feature/results-ui
 └── feature/testing-polish
```

We'll merge each branch only when its scope is complete and tested. We'll push branches to GitHub as we go.

### 2\. What should we build first?

I recommend starting with project setup, not the validator.

Our first milestone should establish a clean, runnable React + TypeScript + Vite application.

### First branch: `feature/project-setup`

We'll keep the initial setup deliberately small:

* Scaffold React + TypeScript + Vite.

* Install dependencies.

* Confirm the development server runs.

* Inspect the generated project structure.

* Commit the completed setup.

### 3\. Let's create the repository

Open your terminal and run:

```bash
mkdir Checks
cd Checks

git init -b main
git switch -c feature/project-setup

npm create vite@latest . -- --template react-ts
npm install
```

Then start the app:

```bash
npm run dev
```

Open the local URL Vite prints in your terminal. You should see the default React + Vite starter page.

Once that works, stop the server with `Ctrl + C` and make our first scoped commit:

```bash
git add .
git commit -m "chore: scaffold React TypeScript application with Vite"
```

Our commit convention:

| Prefix    | Purpose                 |
| --------- | ----------------------- |
| chore:    | Setup and configuration |
| feat:     | New functionality       |
| fix:      | Bug fixes               |
| test:     | Tests                   |
| docs:     | Documentation           |
| refactor: | Code restructuring      |

We'll push the feature branch and merge it into `main` once the milestone is complete.

### 4\. One important rule

We're not going to ask AI to generate the entire application in one shot.

We'll build, inspect, test, understand, and commit each meaningful piece. I want you to be able to explain every important architectural decision in that interview.

Your first mission: get the Vite starter running and make that first commit.

Send me the terminal output if anything goes wrong, or tell me when it's running. Then we'll inspect the generated files together before changing anything. 🤝


So now from here what

## ChatGPT

LET'S GO BRO. 😂🤝 First milestone down.

Before we write any application code, let's verify the project is clean and understand exactly what Vite generated.

### Step 2 — Inspect the project

In your `Checks` folder, run these commands in Git Bash:

```bash
git status --short --branch
git log -1 --oneline
git remote -v
ls
```

Then inspect the dependencies:

```bash
cat package.json
```

**Send me the complete output.**

Here's what we're checking:

- Are we on `feature/project-setup`?
- Did the initial commit succeed?
- Is the working tree clean?
- Is a GitHub remote configured?
- What dependencies and scripts do we have?

Don't install anything or modify files yet.

Once we verify this, we'll finish the project foundation: testing, linting, formatting, and the folder architecture. Then we'll start building the CIN validator.

One milestone at a time. And yes, we'll commit after each tested milestone. 💪

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git status --short --branch
git log -1 --oneline
git remote -v
ls
## feature/project-setup
3a8217f (HEAD -> feature/project-setup) chore: scaffold React TypeScript application with Vite
eslint.config.js   README.md
index.html         src/
node_modules/      tsconfig.app.json
package.json       tsconfig.json
package-lock.json  tsconfig.node.json
public/            vite.config.ts

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ cat package.json
{
  "name": "checks",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "@vitejs/devtools": "^0.9.2",
    "@vitejs/devtools-rolldown": "^0.9.2",
    "@vitejs/devtools-vite": "^0.9.2",
    "@vitejs/plugin-react": "^6.3.1",
    "eslint": "^10.17.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.8",
    "globals": "^17.15.0",
    "typescript": "~6.0.3",
    "typescript-eslint": "^8.76.0",
    "vite": "^8.4.5"
  }
}

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (featu

remote aint hre yet it will be at end when i merge all branches in main

## ChatGPT

BRO, clean start. 🤝 Your setup is correct.

Here's what I can confirm:

- <badge color="success">Passed</badge> You're on `feature/project-setup`.
- <badge color="success">Passed</badge> Initial commit exists: `3a8217f`.
- <badge color="success">Passed</badge> Working tree is clean.
- <badge color="success">Passed</badge> React 19, TypeScript 6 and Vite 8 are installed.
- No GitHub remote yet — that's fine. We can connect GitHub later, although I recommend pushing completed branches as we go for backup rather than waiting until the very end.

One thing: your output is cut off after `featu...`, but we have enough to proceed.

## Step 3 — Verify the foundation

Before installing more tools or changing the project, let's establish whether the current starter builds and passes linting.

Run:

```bash
npm run build
```

Then:

```bash
npm run lint
```

Send me both outputs.

**Why this matters:** We want a known-good baseline. If something breaks after we introduce our own code, we'll know the problem came from our changes rather than the original setup.

Don't install anything yet. Once these checks pass, we'll add our testing setup with Vitest and React Testing Library.

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm run build

> checks@0.0.0 build
> tsc -b && vite build

vite v8.4.6 building client environment for production...
✓ 20 modules transformed.
computing gzip size...
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/react-CHdo91hT.svg    4.12 kB │ gzip:  2.06 kB
dist/assets/vite-BF8QNONU.svg     8.70 kB │ gzip:  1.60 kB
dist/assets/hero-CLDdwZDr.png    13.05 kB
dist/assets/index-D64VDMd1.css    4.10 kB │ gzip:  1.47 kB
dist/assets/index-BJp7vQGc.js   221.01 kB │ gzip: 69.02 kB

✓ built in 178ms

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm run lint

> checks@0.0.0 lint
> eslint .


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$

## ChatGPT

BRO. Both checks passed. 🔥

<row align="center" gap={2}>
  <badge color="success">Build passed</badge>
  <badge color="success">Lint passed</badge>
  <badge color="success">TypeScript passed</badge>
</row>

We now have a verified baseline. No errors from the original scaffold.

## Step 4 — Set up automated testing

This is important because our CIN and LLPIN validators will contain rules that must be tested independently of the UI.

We'll use:

| Tool | Purpose |
|---|---|
| Vitest | Run automated tests |
| React Testing Library | Test React components |
| jest-dom | Convenient DOM assertions |
| User Event | Simulate user interactions |
| jsdom | Simulate a browser environment |

### 4.1 Install dependencies

Run:

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

This installs development dependencies only. They won't become runtime dependencies of the deployed application.

### 4.2 Verify installation

After installation, run:

```bash
npm ls vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

Send me the output.

**Don't modify any configuration files yet.** Next, we'll configure Vitest properly, create our first actual test, and verify that the testing environment works.

We'll commit this milestone after the test passes. 🤝

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm run build

> checks@0.0.0 build
> tsc -b && vite build

vite v8.4.6 building client environment for production...
✓ 20 modules transformed.
computing gzip size...
dist/index.html                   0.45 kB │ gzip:  0.29 kB
dist/assets/react-CHdo91hT.svg    4.12 kB │ gzip:  2.06 kB
dist/assets/vite-BF8QNONU.svg     8.70 kB │ gzip:  1.60 kB
dist/assets/hero-CLDdwZDr.png    13.05 kB
dist/assets/index-D64VDMd1.css    4.10 kB │ gzip:  1.47 kB
dist/assets/index-BJp7vQGc.js   221.01 kB │ gzip: 69.02 kB

✓ built in 178ms

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm run lint

> checks@0.0.0 lint
> eslint .


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom

added 63 packages, and audited 274 packages in 31s

59 packages are looking for funding
  run `npm fund` for details

found 0 vulnerabilities

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm ls vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
checks@0.0.0 C:\Users\hibaz\Desktop\Checks
├─┬ @testing-library/jest-dom@8.0.0
│ └── vitest@5.1.2 deduped
├── @testing-library/react@16.3.3
├── @testing-library/user-event@14.6.15
├── jsdom@31.3.0
└─┬ vitest@5.1.2
  └── jsdom@31.3.0 deduped


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git status
On branch feature/project-setup
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   package-lock.json
        modified:   package.json

no changes added to commit (use "git add" and/or "git commit -a")

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$

## ChatGPT

Perfect. Installation succeeded, and **zero vulnerabilities** were reported. 🤝

We now have all five testing packages installed:

- Vitest 5.1.2
- React Testing Library 16.3.3
- jest-dom 8.0.0
- User Event 14.6.15
- jsdom 31.3.0

Your `package.json` and `package-lock.json` are modified, which is expected.

## Step 5 — Configure the testing environment

Before editing configuration, I want to inspect how Vite and TypeScript are currently configured. We should integrate Vitest without accidentally breaking the existing build.

Run these commands:

```bash
cat vite.config.ts
```

```bash
cat tsconfig.app.json
```

```bash
cat package.json
```

Send me all three outputs.

**Why are we inspecting first?**

Vitest integrates with Vite, but we need to configure its test environment, setup file, and TypeScript types correctly. We'll also add an `npm test` script.

No changes yet. Once I see those files, I'll give you the exact edits.

We're building a foundation that should make testing our actual CIN/LLPIN rules straightforward—not just installing packages for the sake of it. 💪

## You

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})


{
  "compilerOptions": {
    "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
    "target": "es2023",
    "lib": ["ES2023", "DOM"],
    "module": "esnext",
    "types": ["vite/client"],
    "allowArbitraryExtensions": true,
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "verbatimModuleSyntax": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "erasableSyntaxOnly": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}

{
  "name": "checks",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@eslint/js": "^10.0.1",
    "@testing-library/jest-dom": "^8.0.0",
    "@testing-library/react": "^16.3.3",
    "@testing-library/user-event": "^14.6.15",
    "@types/node": "^26.6.12",
    "@types/react": "^19.3.4",
    "@types/react-dom": "^19.3.0",
    "@vitejs/devtools": "^0.9.2",
    "@vitejs/devtools-rolldown": "^0.9.2",
    "@vitejs/devtools-vite": "^0.9.2",
    "@vitejs/plugin-react": "^6.3.1",
    "eslint": "^10.17.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.8",
    "globals": "^17.15.0",
    "jsdom": "^31.3.0",
    "typescript": "~6.0.3",
    "typescript-eslint": "^8.76.0",
    "vite": "^8.4.5",
    "vitest": "^5.1.2"
  }
}

## ChatGPT

Nice. I've inspected all three. Your configuration is clean, and we can integrate Vitest without changing your TypeScript build settings.

One important decision: we'll use **explicit imports from Vitest** (`describe`, `it`, `expect`) rather than enabling global test functions. This keeps our tests predictable and makes dependencies clear.

## Step 5.1 — Configure Vitest

### 1. Update `vite.config.ts`

Replace its contents with:



```typescript
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    apply: 'serve',
  },
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    clearMocks: true,
  },
})
```



We're preserving your existing React plugin and Vite DevTools configuration.

### 2. Create the test setup file

Inside `src`, create a folder named `test`.

Inside that folder, create `setup.ts`:



```typescript
import '@testing-library/jest-dom/vitest'
```



This enables convenient DOM assertions such as `toBeInTheDocument()`.

Your structure should now include:

```text
src/
├── test/
│   └── setup.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

### 3. Add test scripts

Run this in your terminal:

```bash
npm pkg set "scripts.test=vitest" "scripts.test:run=vitest run"
```

We'll have two commands:

| Command | Purpose |
|---|---|
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |

### 4. Verify the configuration

Run:

```bash
npm run build
```

Then:

```bash
npm run lint
```

Send me the outputs.

**Don't commit yet.** We haven't demonstrated that Vitest can actually execute a test. Our next step will be creating a small test, running it, and confirming the whole setup works.

That's how we establish a trustworthy testing foundation rather than merely assuming the configuration is correct. 🤝

## You

all of em i did


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git log --oneline; git status --short
3a8217f (HEAD -> feature/project-setup) chore: scaffold React TypeScript application with Vite
 M package-lock.json
 M package.json
 M vite.config.ts
?? src/test/

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$

## ChatGPT

Good bro. The configuration files are in place, and Git correctly shows our uncommitted changes. 🤝

But I need to distinguish two things:

- Configuration created: yes.
- Configuration verified by an actual test: not yet.

Let's prove it works.

## Step 6 — Write our first test

Create this file:

`src/test/setup.test.ts`

Paste:



```typescript
import { describe, expect, it } from 'vitest'

describe('Testing environment', () => {
  it('runs a basic assertion', () => {
    expect(1 + 1).toBe(2)
  })
})
```



Now run:

```bash
npm run test:run
```

You should see one test file passing and one test passing.

Then run all three checks:

```bash
npm run build
npm run lint
```

Send me the output.

**Why this test?** It's deliberately simple. We're not testing CIN logic yet; we're checking that Vitest, TypeScript, and our test environment are wired up correctly.

Once all three pass, we'll commit this milestone:

```bash
git add package.json package-lock.json vite.config.ts src/test/
git commit -m "chore: configure Vitest and React testing environment"
```

Then we'll merge the completed setup branch into `main` and start the actual CIN/LLPIN domain architecture.

One step closer to Checks. 💪

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git log --oneline; git status --short
3a8217f (HEAD -> feature/project-setup) chore: scaffold React TypeScript application with Vite
 M package-lock.json
 M package.json
 M vite.config.ts
?? src/test/

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm run test:run

> checks@0.0.0 test:run
> vitest run


 RUN  v5.1.2 C:/Users/hibaz/Desktop/Checks

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/.git/**


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$

## ChatGPT

Ahh, found the issue. 😂

Vitest itself is running correctly, but it says:

`No test files found`

That means it cannot find a file matching its test naming convention.

Expected filenames include:
- `setup.test.ts`
- `App.test.tsx`
- `validator.spec.ts`

## Step 6.1 — Check the test file

Go to:

```text
src/test/
```

Make sure you have this exact file:

```text
src/test/setup.test.ts
```

And that its contents are:

```typescript
import { describe, expect, it } from 'vitest'

describe('Testing environment', () => {
  it('runs a basic assertion', () => {
    expect(1 + 1).toBe(2)
  })
})
```

**Important:** `setup.ts` and `setup.test.ts` are two different files.

Your folder should look like this:

```text
src/
└── test/
    ├── setup.ts
    └── setup.test.ts
```

- `setup.ts` loads jest-dom.
- `setup.test.ts` contains the actual test.

Now run:

```bash
npm run test:run
```

Send me the output. Don't change the configuration or commit yet. We'll fix the actual cause first. 🤝

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git log --oneline; git status --short
3a8217f (HEAD -> feature/project-setup) chore: scaffold React TypeScript application with Vite
 M package-lock.json
 M package.json
 M vite.config.ts
?? src/test/

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm run test:run

> checks@0.0.0 test:run
> vitest run


 RUN  v5.1.2 C:/Users/hibaz/Desktop/Checks

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/.git/**


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ npm run test:run

> checks@0.0.0 test:run
> vitest run


 RUN  v5.1.2 C:/Users/hibaz/Desktop/Checks

 ✓ src/test/setup.test.ts (1 test) 3ms
   ✓ Testing environment (1)
     ✓ runs a basic assertion 1ms

 Test Files  1 passed (1)
      Tests  1 passed (1)
   Start at  23:04:36
   Duration  1.76s (environment 82%, setup 15%, transform 2%)


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$

## ChatGPT

THERE WE GO. 😂🔥

<badge color="success">Vitest working</badge>

Your second run confirms:

- Test files: **1 passed**
- Tests: **1 passed**
- jsdom environment: loaded successfully
- Setup file: loaded successfully

The first failure was simply because Vitest ran before the test file existed. The second run proves the configuration works.

## Step 7 — Final verification

Before committing, run:

```bash
npm run build
```

```bash
npm run lint
```

If both pass, commit the completed testing setup:

```bash
git add package.json package-lock.json vite.config.ts src/test/
git commit -m "chore: configure Vitest and React testing environment"
```

Then show me:

```bash
git status --short --branch
git log --oneline -3
```

**What's next?**

We'll merge `feature/project-setup` into `main`, then create our next branch:

`feature/cin-validation`

That's where we begin the actual product engineering: understanding CIN structure, defining validation rules, and writing domain-level tests before touching the UI.

We're doing this properly, bro. 🤝

---

If you want, I can:

- Commit testing setup
- Merge feature branch into main
- Create validation feature branch