# Faber — construction management feasibility walkthrough

Faber is an internal working name, not a cleared commercial brand. Static, mobile-first screens for a discovery session. All project data is fictional and lives in `data.js`. Nothing is saved, edited, or sent to a server.

## Run locally
Open `index.html` in a browser.

## Walkthrough
Today shows the role you pick: the PM sees the duct-clash chain and change exposure, the superintendent sees the log and lookahead, and the subcontractor sees that trade's work. Open the issue, the answered RFI, and the draft change. Drawings has separate sheets; M-201 Rev 2 is the superseded route and Rev 3 has the pin. Capture walks a field note, a prepared draft, and the saved record. Daily logs, punch, submittals, and the two-week lookahead are filled in. The header switches to an offline sample with a cached older sheet. Integrations shows a written answer and the sample JSON. Oak Ridge is the second job.

## Later
A production pilot would be a separate hosted app: a React client, an ASP.NET Core API, and optional read-only MCP. This folder stays a static walkthrough.

## Files
- `index.html`: application shell
- `styles.css`: responsive styling
- `data.js`: sample projects, people, records, sheets, and walkthrough copy
- `app.js`: screen rendering
- `img/`: sample sheet and photo placeholders
