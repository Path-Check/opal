# OPAL

Clickable web prototype of the OPAL MVP, built from the **"Mobile Version"** flow in the Figma board *OPAL MVP | Patient journey (Scope V2)*.

OPAL lets patients keep their health records in b.well, add paper records by photo or upload, and share them with a clinic through a time-limited code. Providers sign in through their hospital, open shared records, write patient reports and verify records that patients upload.

Live prototype: **https://opal-mvp.netlify.app** (deploys automatically from `main`; pull requests get preview links)

Also available as a Claude artifact: https://claude.ai/artifact/6NLW7mhxyABSDAztzEQa4L

## Demo mode

Nothing blocks a demo: leave any form blank and press the main button to continue with sample data (sign-in, registration, hospital login, share code, patient report). "Continue with a sample record" skips the upload, and every screen has a Back link. Use the **Phone / Desktop** switch (bottom right) to show either layout at any window size.

## Look and feel

PathCheck Foundation brand: indigo `#4051DB` (logo, primary), sky blue `#1E90FF`, navy text `#00052C`, Inter, on white. The PathCheck logo appears on every screen (`design/pathcheck-logo.svg`).

## Layouts

One file, two layouts. Under 1024px wide it shows the phone screens from the Figma flow. At 1024px and wider it switches to a desktop layout: a sidebar app shell for patients and providers, split sign-in and registration screens, desktop dashboards for both homes, a side-by-side verify queue, and step/summary panels beside the share, add-a-record and patient-report flows. Resize the window to switch.

## Running it

It's one self-contained file. No build step, no dependencies.

```sh
open index.html          # macOS
# or serve the folder, e.g.
python3 -m http.server 8000   # then visit http://localhost:8000
```

Hosted on Netlify from the repo root with no build command. Every merge to `main` redeploys https://opal-mvp.netlify.app.

All data is sample data held in memory (and `sessionStorage`) in the browser tab. Nothing is sent anywhere. CLEAR1, b.well and hospital EHR sign-in are **simulated**.

## Demo shortcuts

| What | Value |
| --- | --- |
| Patient login | `kayla@opal.health` / `Opal2026!` |
| Active share code (provider side) | `OPL-4K7` |
| Expired share code | `OPL-9X2` |
| Failed identity check during registration | SSN last 4 = `0000` |
| Provider hospital login | any username, any password, any 6-digit MFA code |
| Upload that fails extraction | "Use a blurry sample" link, or any file whose name contains `blur` |

The **All screens** button (bottom right) jumps to any screen and has **Reset demo data**. Each screen also has its own URL hash, e.g. `index.html#p-home`.

A share code created on the patient side opens on the provider side in the same tab, and records a patient uploads show up in the provider's "Verify records" queue.

## Screen map

### Patient

| Flow | Screens (hash) |
| --- | --- |
| Start | `landing` (Who am I: patient / provider) |
| Sign in | `p-welcome`, `p-signin` (CLEAR1 or manual; CLEAR1 failure banner), `p-manual-signin` (incorrect-password banner), `p-forgot` (error + sent states) |
| Register | `p-register` (CLEAR1 or manual; failure banners), `p-reg-1` personal info, `p-reg-2` contact & account, `p-reg-3` identity (with field-level errors on each step) |
| Home | `p-home`, `notifications` |
| Add a record | `p-consent` → `p-add` → `p-analyzing` → `p-found` or `p-invalid` → `p-review` (read-only; confirm & save or retake) → `p-success`; `p-bwell` (what is saved to b.well) |
| Share with a clinic | `p-consent` → `p-none` (no records) or `p-records` → `p-choose` → `p-duration` → `p-confirm` → `p-code` |

### Provider

| Flow | Screens (hash) |
| --- | --- |
| Sign in (standalone launch) | `d-hospital` (pick hospital) → `d-ehr` (hospital login, simulated) → `d-token` (token exchange) |
| Home | `d-home` |
| View records | `d-code` (error banner for unknown codes) → `d-record` or `d-expired`; `d-patients` (with empty state) |
| Patient report | `d-report` steps 1–6, with "go back" and "back to home" confirmation prompts and per-step validation |
| Verify records | `d-verify` → `d-verify-review` (✓/✗ per field) → `d-verified` or `d-reason` |

## How closely it follows Figma

Built directly from Figma (layout, copy and states match the board's screenshots): landing, patient welcome, sign in, manual sign in, forgot password, create account, manual registration 1–3, patient home, add a record, analyzing, required details found.

**Inferred** from each screen's name, its position in the flow and the reviewer sticky notes, because the Figma API limit was reached before these images could be pulled. Expect these to differ from the mockups:

- Patient: notifications, consent, invalid upload, full report review, success, b.well saved report, no records, available records, choose what to share, how long, confirm, sharing code
- Provider: hospital selection and EHR login, doctor home, sharing-code entry, patient record view, access expired, patient list and empty state, patient report steps 1–6, verify / review / verified / reason not to verify

Reviewer notes applied: review screen is read-only with "Confirm and save" / "Retake"; empty share state shows only "Upload Record"; consent step before uploading and sharing.

## Code layout

`index.html` contains everything:

- `<style>` blocks: design tokens (light and dark), layout, components
- `P` / `ic()`: inline SVG icon set
- `fresh()`: sample data and initial state
- `V`: one entry per screen, `{t: title, g: group, r: render()}`
- `A`: click actions (`data-act="..."`), navigation via `data-go="screen"`
- `go()` / `back()`: hash-based router with a back stack
