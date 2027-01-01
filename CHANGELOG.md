# Changelog

## 1.1.0, 2027-01-01
- External pre-paint theme.js with saved choice, else system preference, WCAG AA text in both themes including the dark primary button and error text, 48px controls, overlap-free layout 320 to 2560px.
- CSP _headers with external scripts only, script-src 'self' plus the auth host, no unsafe-inline. Inline style block and footer style attributes moved to the stylesheet.
- Scores limited to 1 to 5 and weights to 0 to 1,000 in this planner, inside the 0 to 1,000,000 guard, limits explained on the page and in the exported record. Scores never NaN or Infinity. No interactive 3D added, a decision record is clearer flat.


## 1.0.0, 2026-12-17
- First local build for approval. Free, no payments, not yet deployed.
