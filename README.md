# EMI Compass

A free, no-signup EMI/loan calculator covering five everyday situations —
Personal Loan, Home Loan, Car Loan, Phone & Gadget EMI, and Education
Loan — all on a single page, switched with a dropdown. Built for the
Digital Heroes Custom Software Developer trial task.

## Why one page, not five

Every loan type runs through the exact same EMI math; only the labels and
sensible input ranges differ (a home loan amount slider shouldn't share a
range with a phone purchase). So there's one calculator route with a
"Loan type" dropdown, plus a separate documentation route — not a
duplicated page per loan type.

## Tech stack

- **Next.js (App Router)**, plain **JavaScript** — no `src` directory, routes live directly under `app/`.
- **Plain CSS** via CSS Modules (`*.module.css` next to each component) — no Tailwind or other CSS framework.
- **Framer Motion** for the dial's entrance animation and the rolling EMI number.
- **lucide-react** for icons.
- Self-hosted fonts via `@fontsource` (Space Grotesk, Inter, IBM Plex Mono) — no calls to Google Fonts at runtime.
- No database — everything is client-side math, so there's nothing that can fail at deploy time.

## Routes

| Route | Description |
|---|---|
| `/` | The calculator: hero intro + a dropdown that switches between all five loan types |
| `/documentation` | The EMI formula, a reference table of every loan type's ranges, how the down-payment field works, and validation/disclaimer notes |

## Project structure

```
app/
  layout.js                Root layout: font imports, metadata, header/footer
  globals.css                Design tokens (colors, fonts) + base resets only
  page.js                      Home page: Hero + Calculator
  documentation/
    page.js                      Documentation content
    documentation.module.css      Its prose/table styling

components/
  layout/
    SiteHeader.jsx              Top credit bar (name/email + Digital Heroes button) + brand/nav
    SiteFooter.jsx                Repeats the credit info, plus site links
  landing/
    Hero.jsx                       Headline + a decorative demo dial
  calculator/
    Calculator.jsx                  Owns all state for the active loan type, composes everything below
    LoanTypeSelect.jsx                The dropdown that switches presets
    LoanForm.jsx                       Builds the right ValidatedFields from the active preset
    ResultDial.jsx                      The signature gauge visual (SVG + Framer Motion)
    ResultBreakdown.jsx                   Legend + principal/interest/total figures + the explicit "X + Y = Z" line
  ui/
    ValidatedField.jsx               Reusable text input + slider, driven by parse/validate/format props
    UnitToggle.jsx                     Years/months segmented control
    AnimatedNumber.jsx                   Smoothly counts a number toward its target
    Button.jsx                            Generic CTA button/link

lib/
  calculations.js          Pure EMI math (no React/UI dependencies)
  validation.js               Parsing + range-validation helpers for every text input
  presets.js                    Config for each loan type (labels, copy, min/max ranges) — also drives the documentation table
  format.js                       Currency/number formatting helpers (including compact lakh/crore notation for the docs table)
```

## A note on the inputs

Every numeric field (amount, down payment, rate, tenure) is a real
`<input type="text">`, not `type="number"` — that's what lets the amount
field show `5,00,000` with Indian comma grouping while still being
editable. All sanitizing, parsing, and range-checking goes through the
helper functions in `lib/validation.js`: invalid characters are stripped
as you type, an inline error explains anything out of range, and the
field snaps back to a valid value on blur instead of being left broken.

## A note on the total payment

The breakdown always spells out the arithmetic explicitly — for a
₹50,000 item or loan, it shows "₹50,000 principal + ₹X interest =
₹(50,000 + X) total paid", not just three separate numbers you have to
add up yourself.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploying (free)

1. Push this repo to a public GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in with GitHub (free, no card required).
3. Click **New Project**, import this repo, and deploy — Vercel auto-detects Next.js, no configuration needed.
4. Every push to the main branch redeploys automatically on the free Hobby plan.

## Built by

Tipu Sultan — teepukhan729@gmail.com
