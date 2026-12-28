# Engineering Execution
 (1)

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
$ npm run build; npm run lint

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

✓ built in 150ms

> checks@0.0.0 lint
> eslint .


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git add .                                       
git commit -m "chore: configure Vitest and React t
esting environment"
warning: in the working copy of 'package-lock.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'vite.config.ts', LF will be replaced by CRLF the next time Git touches it
[feature/project-setup 632aebe] chore: configure Vitest and React testing environment
 5 files changed, 877 insertions(+), 4 deletions(-)
 create mode 100644 src/test/setup.test.ts
 create mode 100644 src/test/setup.ts

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git status --short --branch
git log --oneline -3
## feature/project-setup
632aebe (HEAD -> feature/project-setup) chore: configure Vitest and React testing environment
3a8217f chore: scaffold React TypeScript application with Vite

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$

## ChatGPT

BROOOOO. WE HAVE OUR FIRST COMPLETED ENGINEERING MILESTONE. 😂🤝

Everything is clean.

<box border radius="lg" padding={3} gap={2}>
  <row align="center" justify="between">
    **Project setup**
    <badge color="success">Complete</badge>
  </row>
  | Check | Result |
  |---|---|
  | React + TypeScript + Vite | Passed |
  | Production build | Passed |
  | ESLint | Passed |
  | Vitest | 1/1 passed |
  | Git working tree | Clean |
  | Setup commits | 2 |
</box>

Your two commits:

```text
632aebe chore: configure Vitest and React testing environment
3a8217f chore: scaffold React TypeScript application with Vite
```

The LF/CRLF warnings are normal Git line-ending warnings on Windows. They didn't prevent the commit.

## Step 8 — Merge project setup into main

Now we close the first feature branch.

Run these commands one at a time:

**1. Switch to main**

```bash
git switch main
```

**2. Merge the completed setup branch**

```bash
git merge --no-ff feature/project-setup -m "chore: complete project foundation"
```

**3. Verify**

```bash
git log --oneline --graph --all
git status --short --branch
```

**4. Create our next feature branch**

```bash
git switch -c feature/cin-validation
```

Send me the output.

---

## What's our next milestone?

<badge color="info">Milestone 2</badge> **CIN validation engine**

This is where the actual business logic begins.

We'll build it in this order:

1. Define the CIN structure and character positions.
2. Establish validation rules and error messages.
3. Build a pure TypeScript CIN validator.
4. Build a separate CIN decoder.
5. Write tests for valid, invalid, and edge-case CINs.

One important architectural decision: **validation and decoding will be separate operations.** We should never decode an identifier as though it were valid before its structure has passed validation.

We'll also distinguish format validity from actual MCA registry verification.

No UI yet. First, we make the engine trustworthy.

Let's merge. 💪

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
$ npm run build; npm run lint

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

✓ built in 150ms

> checks@0.0.0 lint
> eslint .


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git add .                                       
git commit -m "chore: configure Vitest and React t
esting environment"
warning: in the working copy of 'package-lock.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'vite.config.ts', LF will be replaced by CRLF the next time Git touches it
[feature/project-setup 632aebe] chore: configure Vitest and React testing environment
 5 files changed, 877 insertions(+), 4 deletions(-)
 create mode 100644 src/test/setup.test.ts
 create mode 100644 src/test/setup.ts

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git status --short --branch
git log --oneline -3
## feature/project-setup
632aebe (HEAD -> feature/project-setup) chore: configure Vitest and React testing environment
3a8217f chore: scaffold React TypeScript application with Vite

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git switch main
fatal: invalid reference: main

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git switch main
fatal: invalid reference: main

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$

## ChatGPT

AHA. Found it. 😂 Don't worry, nothing is broken.

The issue is that your repository was initialized with:

```bash
git init -b main
```

But your terminal history shows only `feature/project-setup`. That means the `main` branch doesn't currently exist locally.

We can fix this without losing any commits.

## Step 8.1 — Create `main` at the original scaffold commit

Run:

```bash
git branch main 3a8217f
```

This creates `main` pointing to the original Vite scaffold commit.

Now verify:

```bash
git branch
```

You should see:

```text
* feature/project-setup
  main
```

## Step 8.2 — Merge the setup branch

Now run:

```bash
git switch main
```

Then:

```bash
git merge --no-ff feature/project-setup -m "chore: complete project foundation"
```

Finally:

```bash
git log --oneline --graph --all
git status --short --branch
```

Send me that output.

**Why this happened:** Git doesn't automatically create a `main` branch just because we intended to use one. Our original branch setup left us on the feature branch, so we're explicitly creating `main` at the scaffold commit before merging.

No need to reset, delete, or recreate anything. Your two commits are safe. 🤝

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
$ npm run build; npm run lint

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

✓ built in 150ms

> checks@0.0.0 lint
> eslint .


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git add .                                       
git commit -m "chore: configure Vitest and React t
esting environment"
warning: in the working copy of 'package-lock.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'vite.config.ts', LF will be replaced by CRLF the next time Git touches it
[feature/project-setup 632aebe] chore: configure Vitest and React testing environment
 5 files changed, 877 insertions(+), 4 deletions(-)
 create mode 100644 src/test/setup.test.ts
 create mode 100644 src/test/setup.ts

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git status --short --branch
git log --oneline -3
## feature/project-setup
632aebe (HEAD -> feature/project-setup) chore: configure Vitest and React testing environment
3a8217f chore: scaffold React TypeScript application with Vite

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git switch main
fatal: invalid reference: main

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git switch main
fatal: invalid reference: main

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git branch main 3a8217f

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/project-setup)
$ git switch main
Switched to branch 'main'

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (main)
$ git merge --no-ff feature/project-setup -m "chore: complete project foundation"
Merge made by the 'ort' strategy.
 package-lock.json      | 855 ++++++++++++++++++++++++++++++++++++++++++++++++-
 package.json           |  11 +-
 src/test/setup.test.ts |   7 +
 src/test/setup.ts      |   1 +
 vite.config.ts         |   7 +-
 5 files changed, 877 insertions(+), 4 deletions(-)
 create mode 100644 src/test/setup.test.ts
 create mode 100644 src/test/setup.ts

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (main)
$ git log --oneline --graph --all
git status --short --branch
*   1b12487 (HEAD -> main) chore: complete project foundation
|\  
| * 632aebe (feature/project-setup) chore: configure Vitest and React testing environment
|/  
* 3a8217f chore: scaffold React TypeScript application with Vite
## main

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (main)
$

## ChatGPT

BRO. CLEAN MERGE. WE'RE OFFICIALLY ON `main`. 😂🤝

Your Git history is exactly what we wanted:

```text
*   1b12487 (HEAD -> main) chore: complete project foundation
|\
| * 632aebe (feature/project-setup) chore: configure Vitest and React testing environment
|/
*  3a8217f chore: scaffold React TypeScript application with Vite
```

<badge color="success">Milestone 1 complete</badge>

- Feature branch merged using `--no-ff`.
- All three commits preserved.
- Working tree clean.
- `main` is now our stable baseline.

## Step 9 — Start CIN validation

Create our next feature branch:

```bash
git switch -c feature/cin-validation
```

Then let's inspect the current source structure before designing the domain module:

```bash
find src -maxdepth 3 -type f
```

And inspect the current application entry points:

```bash
cat src/App.tsx
cat src/main.tsx
```

Send me the output.

### What we're building next

Our first domain module will look roughly like this:

```text
src/
├── domain/
│   └── cin/
│       ├── cin.types.ts
│       ├── cin.constants.ts
│       ├── cin.validator.ts
│       ├── cin.decoder.ts
│       └── cin.validator.test.ts
├── test/
│   ├── setup.ts
│   └── setup.test.ts
```

We'll establish the CIN specification before writing the validator.

**Important engineering distinction:** A CIN that matches the official structural format isn't automatically confirmed as an existing or active company. Our application must communicate that accurately.

We'll research and encode the rules, test them independently, and only then connect them to the UI.

One step at a time. Let's inspect the source. 💪

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (main)
$ git switch -c feature/cin-validation
Switched to a new branch 'feature/cin-validation'

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/cin-validation)
$ find src -maxdepth 3 -type f
src/App.css
src/App.tsx
src/assets/hero.png
src/assets/react.svg
src/assets/vite.svg
src/index.css
src/main.tsx
src/test/setup.test.ts
src/test/setup.ts

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/cin-validation)
$ cat src/App.tsx
cat src/main.tsx
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/cin-validation)
$

## ChatGPT

Excellent. We're on `feature/cin-validation`, and the source inspection confirms we're still working with the untouched Vite starter.

That's good. We haven't mixed application UI code with domain logic.

**Our next task is to establish the CIN specification before implementing validation.** This matters because a validator that merely checks string length and a few letters can accept structurally incorrect CINs.

## Step 10 — Understand the CIN structure

A CIN (Corporate Identity Number) has 21 characters.

Example:

```text
L17110MH1973PLC019786
```

The structure is:

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">CIN anatomy</title>
  <grid columns={6} gap={1}>
    {#each [{v:"L",n:"1",d:"Listing"},{v:"17110",n:"5",d:"Industry"},{v:"MH",n:"2",d:"State"},{v:"1973",n:"4",d:"Year"},{v:"PLC",n:"3",d:"Type"},{v:"019786",n:"6",d:"ROC number"}] as p}
      <grid-item>
        <box background="surface-secondary" radius="md" padding={2} align="center" gap={1}>
          <title size="xl" color="default">{p.v}</title>
          <text color="secondary" weight="medium" size="xs">{p.n} chars</text>
        </box>
        <text textAlign="center" size="xs" weight="medium">{p.d}</text>
      </grid-item>
    {/each}
  </grid>
  <text color="secondary" size="xs">1 + 5 + 2 + 4 + 3 + 6 = 21 characters</text>
</box>

| Segment | Meaning | Example |
|---|---|---|
| 1 | Listing status | L = Listed, U = Unlisted |
| 2–6 | Industry code | 17110 |
| 7–8 | State code | MH |
| 9–12 | Incorporation year | 1973 |
| 13–15 | Company type | PLC |
| 16–21 | ROC registration number | 019786 |

This structure is documented in the Government of India's Ministry of Statistics and Programme Implementation's Annual Survey of Industries instruction manual.

### A few important details before implementation

There are some subtleties we need to account for:

1. **Telangana:** `TG` is the state code. MCA officially revised affected Telangana companies' CIN codes from `AP` to `TG` when Telangana was formed in 2014. We should account for historical records rather than assume every older CIN follows today's state mapping. <Cite refs={["turn642167search47"]}/>
2. **Industry code:** The CIN uses a five-digit NIC-2004 industry code. We must not assume every five-digit number is a recognized industry code. <Cite refs={["turn642167search46"]}/>
3. **Company types:** The government manual explicitly documents `GOI`, `SGC`, `PLC`, `PTC`, `FLC` and `FTC`. We'll research additional codes such as OPC and Section 8 before including them. <Cite refs={["turn642167search46","turn642167search4"]}/>
4. **Registration number:** The final six characters must be numeric.
5. **Registry verification:** MCA provides a separate <Link ref="turn642167search1" title="Find CIN service"/>. Our local validator cannot claim that a structurally valid CIN exists in the registry.

One more architectural decision: an unknown industry or company-type code should produce a precise, understandable diagnostic. We shouldn't silently invent a meaning for it.

## Step 11 — Prepare the CIN domain module

Let's create the directory structure first. Run:

```bash
mkdir -p src/domain/cin
```

Then verify:

```bash
find src/domain -maxdepth 2 -type d
```

We will build these files in sequence:

```text
src/domain/cin/
├── cin.types.ts          # Types for validation results
├── cin.constants.ts      # Known code catalogues
├── cin.validator.ts      # Structural validation
├── cin.decoder.ts        # Extract CIN information
└── cin.validator.test.ts # Validation tests
```

**Why separate these files?**

- `types`: defines the contract between modules.
- `constants`: holds researched reference data.
- `validator`: determines whether the input follows the supported format.
- `decoder`: extracts the information encoded in a valid CIN.
- `tests`: verifies expected behaviour and edge cases.

We won't build all five at once. First, we'll establish the types and rules, then test the validator.

Run the two commands and send me the output. We're officially moving from project setup into product logic now. 💪

## You

done now do next

## ChatGPT

Let's build the first piece of the CIN engine: **the validation result contract**.

Before writing validation logic, we need to decide what the validator returns. This prevents the UI, decoder and tests from each inventing their own interpretation of errors.

## Step 12 — Create `cin.types.ts`

Create:

```text
src/domain/cin/cin.types.ts
```

Paste this:



```typescript
export type CinSegment =
  | 'length'
  | 'listingStatus'
  | 'industryCode'
  | 'stateCode'
  | 'incorporationYear'
  | 'companyType'
  | 'registrationNumber'

export type CinValidationIssueCode =
  | 'EMPTY_INPUT'
  | 'INVALID_LENGTH'
  | 'INVALID_LISTING_STATUS'
  | 'INVALID_INDUSTRY_CODE'
  | 'INVALID_STATE_CODE'
  | 'INVALID_INCORPORATION_YEAR'
  | 'INVALID_COMPANY_TYPE'
  | 'INVALID_REGISTRATION_NUMBER'

export interface CinValidationIssue {
  code: CinValidationIssueCode
  segment: CinSegment
  message: string
}

interface CinValidationBase {
  original: string
  normalized: string
}

export interface ValidCin extends CinValidationBase {
  isValid: true
  issues: []
}

export interface InvalidCin extends CinValidationBase {
  isValid: false
  issues: CinValidationIssue[]
}

export type CinValidationResult = ValidCin | InvalidCin
```



### Why this design?

We're using a **discriminated union**.

A valid result must have:

```typescript
{
  isValid: true,
  issues: []
}
```

An invalid result must have:

```typescript
{
  isValid: false,
  issues: [...]
}
```

TypeScript can distinguish these automatically when we check `isValid`.

We're also preserving two versions of the input:

- `original`: exactly what the user entered.
- `normalized`: the trimmed, uppercase version used for validation.

This will help us explain errors without losing the user's original input.

## Your task

1. Create the file.
2. Paste the code.
3. Save it.
4. Run:

```bash
npm run build
npm run lint
```

Send me the output.

Don't commit yet. Next we'll establish the reference constants and validation rules before implementing the validator itself. 🤝

## You

next now...

## ChatGPT

Next up: **CIN reference constants**.

This is where we define the known CIN codes in one place instead of scattering hardcoded values throughout the validator.

We'll keep the initial catalogue conservative: only codes we can support with evidence. Unknown codes will be reported as unrecognized, not assigned invented meanings.

I checked the government documentation and found something useful: the ownership-code catalogue is broader than the six codes in the first manual we examined.

The 2024–25 government instruction manual also documents `ULL`, `ULT`, `GAP`, `GAT` and `NPL`. We'll include these, but won't add `OPC` yet because we haven't established it from an authoritative source. <Cite refs={["turn132454search27","turn132454search24"]}/>

### 12.1 Create `cin.constants.ts`

Create:

```text
src/domain/cin/cin.constants.ts
```

Paste:



```typescript
/**
 * CIN structural constants.
 *
 * Reference:
 * Government of India, Annual Survey of Industries
 * Instruction Manual 2024-25.
 */

export const CIN_LENGTH = 21

export const CIN_SEGMENTS = {
  listingStatus: { start: 0, end: 1, length: 1 },
  industryCode: { start: 1, end: 6, length: 5 },
  stateCode: { start: 6, end: 8, length: 2 },
  incorporationYear: { start: 8, end: 12, length: 4 },
  companyType: { start: 12, end: 15, length: 3 },
  registrationNumber: { start: 15, end: 21, length: 6 },
} as const

export const CIN_LISTING_STATUSES = {
  L: 'Listed',
  U: 'Unlisted',
} as const

export const CIN_COMPANY_TYPES = {
  GOI: 'Union Government company',
  SGC: 'State Government company',
  PLC: 'Public limited Indian non-government company',
  PTC: 'Private limited Indian non-government company',
  FLC: 'Public limited foreign company incorporated in India',
  FTC: 'Private limited foreign company incorporated in India',
  ULL: 'Unlimited liability public company',
  ULT: 'Unlimited liability private company',
  GAP: 'Guarantee and association public',
  GAT: 'Guarantee and association private',
  NPL: 'Section 25 company',
} as const

export const CIN_PATTERNS = {
  numeric: /^\d+$/,
  alphabetic: /^[A-Z]+$/,
} as const
```



### Why these constants?

- `CIN_LENGTH` prevents us from scattering `21` throughout the code.
- `CIN_SEGMENTS` defines exact zero-based character positions.
- `CIN_LISTING_STATUSES` defines the two documented listing codes.
- `CIN_COMPANY_TYPES` contains the documented ownership codes.
- `CIN_PATTERNS` gives us reusable character checks.

Notice that the state and industry catalogues aren't included yet. We need to research their complete supported values before treating an unknown value as invalid.

### 12.2 Verify

Run:

```bash
npm run build
npm run lint
```

Send me the results.

Don't commit yet.

Next we'll implement the actual validator, including precise diagnostics such as incorrect length, invalid listing character, non-numeric industry segment and invalid registration number.

We're building rules from evidence, not guessing what a CIN should look like. 🤝

## You

next

## ChatGPT

Now we build the **CIN validator** — the first actual business-logic function in Checks.

One important rule: this module will validate the identifier's structure, not claim that the company exists in MCA records.

It will:
- Normalize lowercase input and surrounding whitespace.
- Check the exact 21-character length.
- Validate each segment independently.
- Collect multiple errors instead of stopping at the first one.
- Return the structured result we defined in `cin.types.ts`.

We will also make the current-year boundary injectable so our tests can be deterministic.

## Step 13 — Create `cin.validator.ts`

Create:

```text
src/domain/cin/cin.validator.ts
```

Paste this implementation:



```typescript
import {
  CIN_COMPANY_TYPES,
  CIN_LENGTH,
  CIN_LISTING_STATUSES,
} from './cin.constants'

import type {
  CinValidationIssue,
  CinValidationResult,
} from './cin.types'

export function validateCin(
  input: string,
  currentYear: number = new Date().getFullYear(),
): CinValidationResult {
  const normalized = input.trim().toUpperCase()
  const issues: CinValidationIssue[] = []

  const addIssue = (
    code: CinValidationIssue['code'],
    segment: CinValidationIssue['segment'],
    message: string,
  ) => {
    issues.push({ code, segment, message })
  }

  if (!normalized) {
    addIssue(
      'EMPTY_INPUT',
      'length',
      'CIN cannot be empty.',
    )
  } else if (normalized.length !== CIN_LENGTH) {
    addIssue(
      'INVALID_LENGTH',
      'length',
      `CIN must contain exactly ${CIN_LENGTH} characters; received ${normalized.length}.`,
    )
  }

  // Segment positions are reliable only after the length check.
  if (issues.length > 0) {
    return {
      original: input,
      normalized,
      isValid: false,
      issues,
    }
  }

  const listingStatus = normalized.slice(0, 1)
  const industryCode = normalized.slice(1, 6)
  const stateCode = normalized.slice(6, 8)
  const incorporationYear = normalized.slice(8, 12)
  const companyType = normalized.slice(12, 15)
  const registrationNumber = normalized.slice(15, 21)

  if (!Object.hasOwn(CIN_LISTING_STATUSES, listingStatus)) {
    addIssue(
      'INVALID_LISTING_STATUS',
      'listingStatus',
      `Unknown listing status code "${listingStatus}". Expected L or U.`,
    )
  }

  if (!/^\d{5}$/.test(industryCode)) {
    addIssue(
      'INVALID_INDUSTRY_CODE',
      'industryCode',
      'Industry code must contain exactly five digits.',
    )
  }

  if (!/^[A-Z]{2}$/.test(stateCode)) {
    addIssue(
      'INVALID_STATE_CODE',
      'stateCode',
      'State code must contain exactly two uppercase letters.',
    )
  }

  if (!/^\d{4}$/.test(incorporationYear)) {
    addIssue(
      'INVALID_INCORPORATION_YEAR',
      'incorporationYear',
      'Incorporation year must contain exactly four digits.',
    )
  } else {
    const year = Number(incorporationYear)

    if (year === 0 || year > currentYear) {
      addIssue(
        'INVALID_INCORPORATION_YEAR',
        'incorporationYear',
        `Incorporation year must be between 0001 and ${currentYear}.`,
      )
    }
  }

  if (!Object.hasOwn(CIN_COMPANY_TYPES, companyType)) {
    addIssue(
      'INVALID_COMPANY_TYPE',
      'companyType',
      `Unrecognized company type code "${companyType}".`,
    )
  }

  if (!/^\d{6}$/.test(registrationNumber)) {
    addIssue(
      'INVALID_REGISTRATION_NUMBER',
      'registrationNumber',
      'ROC registration number must contain exactly six digits.',
    )
  }

  if (issues.length > 0) {
    return {
      original: input,
      normalized,
      isValid: false,
      issues,
    }
  }

  return {
    original: input,
    normalized,
    isValid: true,
    issues: [],
  }
}
```



### Understand an important design decision

We currently validate the state segment as two letters, but we do not yet claim that every two-letter combination is an officially recognized state code.

Similarly, we check that the industry segment contains five digits, but don't yet verify it against the complete NIC-2004 catalogue.

These are separate reference-data checks. We'll address them after researching the catalogues.

## Step 13.1 — Run the checks

```bash
npm run build
npm run lint
```

Send me the output.

Don't commit yet.

**Next:** we'll write proper unit tests for the validator, including valid CINs, lowercase input, whitespace, incorrect lengths, multiple simultaneous errors and future incorporation years. That's where we'll find out whether our implementation actually behaves correctly.

## You

done now next

## ChatGPT

Good. Next, let's test the CIN validator before adding more logic.

### Step 1 — Create CIN validator unit tests

Create this file:

`src/domain/cin/cin.validator.test.ts`

Paste:

```ts
import { describe, expect, it } from 'vitest'
import { validateCin } from './cin.validator'

describe('validateCin', () => {
  it('accepts a structurally valid CIN', () => {
    const result = validateCin('L17110MH1973PLC019786')

    expect(result.isValid).toBe(true)
    expect(result.issues).toHaveLength(0)
  })

  it('normalizes lowercase input', () => {
    const result = validateCin('l17110mh1973plc019786')

    expect(result.isValid).toBe(true)
    expect(result.normalized).toBe('L17110MH1973PLC019786')
  })

  it('trims surrounding whitespace', () => {
    const result = validateCin('  L17110MH1973PLC019786  ')

    expect(result.isValid).toBe(true)
    expect(result.normalized).toBe('L17110MH1973PLC019786')
  })

  it('rejects empty input', () => {
    const result = validateCin('   ')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues[0].code).toBe('EMPTY_INPUT')
    }
  })

  it('rejects an incorrect length', () => {
    const result = validateCin('L17110MH1973PLC')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues[0].code).toBe('INVALID_LENGTH')
    }
  })

  it('reports multiple invalid segments', () => {
    const result = validateCin('XABCDEZZ9999XYZABCDEF')

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues.length).toBeGreaterThan(1)

      const issueCodes = result.issues.map((issue) => issue.code)

      expect(issueCodes).toContain('INVALID_LISTING_STATUS')
      expect(issueCodes).toContain('INVALID_INDUSTRY_CODE')
      expect(issueCodes).toContain('INVALID_COMPANY_TYPE')
    }
  })

  it('rejects a future incorporation year', () => {
    const result = validateCin('L17110MH2099PLC019786', 2026)

    expect(result.isValid).toBe(false)

    if (!result.isValid) {
      expect(result.issues.map((issue) => issue.code)).toContain(
        'INVALID_INCORPORATION_YEAR',
      )
    }
  })
})
```

Now run:

```bash
npm run test:run
```

Send me the complete terminal output. We'll fix any failures before moving on.

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/cin-validation)
$ npm run test:run

> checks@0.0.0 test:run
> vitest run


 RUN  v5.1.2 C:/Users/hibaz/Desktop/Checks

 ✓ src/test/setup.test.ts (1 test) 3ms
 ✓ src/domain/cin/cin.validator.test.ts (7 tests) 6ms

 Test Files  2 passed (2)
      Tests  8 passed (8)
   Start at  23:22:49
   Duration  1.57s (environment 76%, setup 19%, transform 3%, worker 1%)


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/cin-validation)
$ 

next man

## ChatGPT

Excellent — all 8 tests pass. The validator is working, so we can move to the next part of the CIN feature.

Before decoding CINs into human-readable details, we need a reliable state-code mapping. We should avoid guessing state names or treating an unfamiliar code as proof that a CIN is invalid.

### Step 2 — Add CIN decoding

Validation answers **“Is the format structurally valid?”** Decoding answers **“What information does each segment represent?”**

We'll keep them separate. The state mapping below includes `TS` from MCA's published state-code table and `TG` as an alternate spelling found in CIN references. Unknown codes will remain `null` rather than being guessed. <Cite refs={["turn847034search35","turn847034search36","turn847034search3"]}/>

Create `src/domain/cin/cin.decoder.ts`:



```typescript
import {
  CIN_COMPANY_TYPES,
  CIN_LISTING_STATUSES,
} from './cin.constants'

import type { ValidCin } from './cin.types'

const CIN_STATE_CODES: Record<string, string> = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CG: 'Chhattisgarh',
  CH: 'Chandigarh',
  DD: 'Daman and Diu',
  DH: 'Dadra and Nagar Haveli',
  DL: 'Delhi',
  GA: 'Goa',
  GJ: 'Gujarat',
  HR: 'Haryana',
  HP: 'Himachal Pradesh',
  JK: 'Jammu and Kashmir',
  JH: 'Jharkhand',
  KA: 'Karnataka',
  KL: 'Kerala',
  LD: 'Lakshadweep',
  LA: 'Ladakh',
  MP: 'Madhya Pradesh',
  MH: 'Maharashtra',
  MN: 'Manipur',
  ML: 'Meghalaya',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OD: 'Odisha',
  OR: 'Odisha',
  PB: 'Punjab',
  PY: 'Puducherry',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TR: 'Tripura',
  TS: 'Telangana',
  TG: 'Telangana',
  UK: 'Uttarakhand',
  UL: 'Uttarakhand',
  UP: 'Uttar Pradesh',
  WB: 'West Bengal',
}

export interface DecodedCin {
  listingStatus: string
  industryCode: string
  stateCode: string
  stateName: string | null
  incorporationYear: number
  companyTypeCode: keyof typeof CIN_COMPANY_TYPES
  companyType: string
  registrationNumber: string
}

export function decodeCin(cin: ValidCin): DecodedCin {
  const value = cin.normalized

  const listingStatusCode = value.slice(0, 1) as keyof typeof CIN_LISTING_STATUSES
  const stateCode = value.slice(6, 8)
  const companyTypeCode = value.slice(12, 15) as keyof typeof CIN_COMPANY_TYPES

  return {
    listingStatus: CIN_LISTING_STATUSES[listingStatusCode],
    industryCode: value.slice(1, 6),
    stateCode,
    stateName: CIN_STATE_CODES[stateCode] ?? null,
    incorporationYear: Number(value.slice(8, 12)),
    companyTypeCode,
    companyType: CIN_COMPANY_TYPES[companyTypeCode],
    registrationNumber: value.slice(15, 21),
  }
}
```



**Why does `decodeCin` accept `ValidCin` instead of any string?** It makes invalid input harder to decode accidentally. The caller must validate first.

Create `src/domain/cin/cin.decoder.test.ts`:



```typescript
import { describe, expect, it } from 'vitest'
import { decodeCin } from './cin.decoder'
import { validateCin } from './cin.validator'

describe('decodeCin', () => {
  it('decodes the segments of a valid CIN', () => {
    const validation = validateCin('L17110MH1973PLC019786')

    if (!validation.isValid) {
      throw new Error('Test CIN should be valid')
    }

    const result = decodeCin(validation)

    expect(result).toEqual({
      listingStatus: 'Listed',
      industryCode: '17110',
      stateCode: 'MH',
      stateName: 'Maharashtra',
      incorporationYear: 1973,
      companyTypeCode: 'PLC',
      companyType: 'Public limited Indian non-government company',
      registrationNumber: '019786',
    })
  })

  it('decodes Telangana state codes', () => {
    const validation = validateCin('U12345TG2020PTC123456')

    if (!validation.isValid) {
      throw new Error('Test CIN should be valid')
    }

    expect(decodeCin(validation).stateName).toBe('Telangana')
  })

  it('preserves an unrecognized state code without guessing its name', () => {
    const validation = validateCin('U12345ZZ2020PTC123456')

    if (!validation.isValid) {
      throw new Error('Test CIN should be valid')
    }

    const result = decodeCin(validation)

    expect(result.stateCode).toBe('ZZ')
    expect(result.stateName).toBeNull()
  })
})
```



Run the tests:

```bash
npm run test:run
```

Send me the output. We'll handle any failures, then move to the next CIN edge cases. **Don't commit yet** — we'll commit the CIN feature once its full test suite passes.

## You

hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/cin-validation)
$ npm run test:run

> checks@0.0.0 test:run
> vitest run


 RUN  v5.1.2 C:/Users/hibaz/Desktop/Checks



 ✓ src/domain/cin/cin.validator.test.ts (7 tests) 6ms
 ✓ src/test/setup.test.ts (1 test) 3ms
 ✓ src/domain/cin/cin.decoder.test.ts (3 tests) 7ms

 Test Files  3 passed (3)
      Tests  11 passed (11)
   Start at  23:26:41
   Duration  2.19s (environment 80%, setup 18%, transform 2%)


hibaz@DESKTOP-T0VT7DB MINGW64 ~/Desktop/Checks (feature/cin-validation)
$

## ChatGPT

11 tests passing. Nice. One important behaviour to lock down before we finish CIN: **an unknown state mapping must not automatically make a CIN structurally invalid.** The validator checks that the state segment has the right shape; the decoder reports whether it recognizes the code.

### Step 3 — Add an edge-case test

Open `src/domain/cin/cin.validator.test.ts` and add this test inside the existing `describe('validateCin', ...)` block:

```ts
it('accepts an unknown state code when the CIN structure is valid', () => {
  const result = validateCin('U12345ZZ2020PTC123456')

  expect(result.isValid).toBe(true)
})
```

This protects an intentional design decision: **unknown reference data is not the same as invalid syntax.**

Now run:

```bash
npm run test:run
npm run build
npm run lint
```

Send me the output. If all pass, we'll review the CIN feature's Git diff and commit it before moving to LLPIN validation.

---

If you want, I can:

- Add edge-case test for unknown state code
- Run tests and build after edge-case addition
- Prepare to review and commit CIN feature changes