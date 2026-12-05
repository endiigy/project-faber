# Faber — construction management feasibility demo

Faber is an internal working name, not a cleared commercial brand. Static, mobile-first click-through prototype; all project data is fictional. No authentication, backend, real sync, live MCP connector or LLM. Data is stored locally per browser (not shared between visitors). Do not enter real jobsite data.

## Run locally
Open `index.html` or run `python -m http.server 8000` in this directory and open http://localhost:8000.

## Publish via GitHub Pages
Create a repository (e.g. `faber-demo`), commit the contents of this folder to `main`, then Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save. GitHub provides the site URL after deployment. Pages is static and may be publicly accessible, so do not publish private project data or secrets.

## Demo flow
Today → overdue issue → linked RFI → Capture → sample note → Prepare draft → confirm assignee/date → save → linked change event. Drawings and offline simulation are available. More → Integrations shows proposed read-only MCP tool responses from local demo data. No external calls occur.

## Future architecture
React + TypeScript frontend, ASP.NET Core REST API, relational DB and object storage. Optional authenticated remote MCP endpoint using the C# SDK and the same application services. Start read-only; defer in-app AI and write tools. Host API/MCP separately from Pages.

## Files
- `index.html`: application shell
- `styles.css`: responsive styling
- `app.js`: fictional records, view rendering, interactions and mock MCP tool responses
