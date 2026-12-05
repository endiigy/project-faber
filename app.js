const paths = {
  logo: '<path d="M3 19V9l9-5 9 5v10M3 14h18M8 19v-5m8 5v-5"/>',
  home: '<path d="m3 10 9-7 9 7v10H3zM9 20v-7h6v7"/>',
  work: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M9 5V3h6v2M8 11h8m-8 5h8"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  projects: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
  draw: '<path d="M4 3h12l4 4v14H4zM16 3v5h4M8 12h8v5H8z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m3 0h3m-9 4h3"/>',
  log: '<path d="M5 3h14v18H5zM9 8h6m-6 4h6m-6 4h4"/>',
  alert: '<path d="M12 3 2 20h20zM12 9v4m0 3v.5"/>',
  rfi: '<path d="M4 4h16v12H9l-5 5zM10 8a2 2 0 1 1 3 2c-1 1-1 1-1 2m0 2h.01"/>',
  change: '<path d="M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  arrow: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m14 6-6 6 6 6"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20v-3a6 6 0 0 1 12 0v3m2-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5"/>'
};
const I = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n] || paths.work}</svg>`;
const E = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const typeIcons = { Issue: "alert", RFI: "rfi", Task: "check", Punch: "check", Submittal: "draw", Change: "change", "Daily log": "log" };
const closed = ["Completed", "Answered", "Closed", "Approved", "Accepted"];
const roleNav = {
  PM: ["home", "projects", "work", "capture", "drawings", "logs", "schedule", "integrations", "more"],
  Superintendent: ["home", "projects", "work", "capture", "drawings", "logs", "schedule", "more"],
  Subcontractor: ["home", "projects", "work", "capture", "drawings", "more"]
};
const roleViews = {
  PM: ["home", "projects", "work", "detail", "capture", "drawings", "sheet", "logs", "schedule", "integrations", "team", "more", "outbox"],
  Superintendent: ["home", "projects", "work", "detail", "capture", "drawings", "sheet", "logs", "schedule", "team", "more", "outbox"],
  Subcontractor: ["home", "projects", "work", "detail", "capture", "drawings", "sheet", "team", "more", "outbox"]
};
const navMeta = {
  home: ["home", "Today"],
  projects: ["projects", "Projects"],
  work: ["work", "Work queue"],
  capture: ["plus", "Capture"],
  drawings: ["draw", "Drawings"],
  logs: ["log", "Daily logs"],
  schedule: ["calendar", "Lookahead"],
  integrations: ["change", "Integrations"],
  more: ["more", "More"]
};
const moreTiles = {
  PM: [["projects", "projects", "Projects"], ["drawings", "draw", "Drawings"], ["logs", "log", "Daily logs"], ["schedule", "calendar", "Lookahead"], ["team", "users", "Team"], ["integrations", "change", "Integrations"], ["outbox", "change", "Offline sample"]],
  Superintendent: [["projects", "projects", "Projects"], ["drawings", "draw", "Drawings"], ["logs", "log", "Daily logs"], ["schedule", "calendar", "Lookahead"], ["team", "users", "Team"], ["outbox", "change", "Offline sample"]],
  Subcontractor: [["projects", "projects", "Projects"], ["drawings", "draw", "Drawings"], ["team", "users", "Team"], ["outbox", "change", "Offline sample"]]
};

const ui = { project: "P1", role: "PM", view: "home", filter: "All", query: "", selected: "", sheet: "M-201", rev: "3", captureStep: 0, offline: false, tool: "summary" };

const person = id => DATA.people.find(p => p.id === id);
const project = () => DATA.projects.find(p => p.id === ui.project) || DATA.projects[0];
const actor = () => person(ui.role === "Subcontractor" ? project().sub : ui.role === "Superintendent" ? "JL" : "AM");
const record = id => DATA.records.find(r => r.id === id);
const isOpen = r => !closed.includes(r.status);
const isOverdue = r => isOpen(r) && r.type !== "Daily log" && r.due < DATA.scenarioDate;
const money = n => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n || 0);
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function pretty(iso) {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return `${months[m - 1]} ${d}, ${y}`;
}
function addDays(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d + n);
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}
function weekday(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return weekdays[new Date(y, m - 1, d).getDay()];
}
function ownerLabel(r) {
  const p = person(r.owner);
  return p ? `${p.name}${p.trade ? " · " + p.trade : ""}` : r.owner;
}
function projectRecords() {
  return DATA.records.filter(r => r.project === ui.project);
}
function visibleRecords() {
  const rs = projectRecords();
  if (ui.role === "PM") return rs;
  if (ui.role === "Superintendent") return rs.filter(r => ["Issue", "Daily log", "Task", "Punch"].includes(r.type));
  return rs.filter(r => r.owner === project().sub && ["Issue", "Task", "Punch"].includes(r.type));
}
function drawing(id) {
  return DATA.drawings.find(d => d.id === id && d.project === ui.project) || DATA.drawings.find(d => d.id === id);
}
function exposure(rs) {
  return rs.filter(r => r.type === "Change").reduce((n, r) => n + (r.details.lines || []).reduce((s, line) => s + line.amount, 0), 0);
}

const head = (k, t, d, action = "") => `<div class="head"><div><div class="eyebrow">${k}</div><h1>${t}</h1><p class="muted">${d}</p></div>${action}</div>`;
const button = (text, action, icon = "", kind = "") => `<button class="btn ${kind}" onclick="${action}">${icon ? I(icon) : ""}${text}</button>`;
const panel = (title, inner, link = "") => `<section class="panel"><div class="sectionhead"><h2>${title}</h2>${link}</div>${inner}</section>`;
const linkBtn = (t, act) => `<button class="link" onclick="${act}">${t} ›</button>`;
function badge(r) {
  const label = isOverdue(r) ? "Overdue" : r.status;
  const tone = isOverdue(r) || r.status === "Blocked" ? "red" : r.status === "Draft" || r.status === "In review" ? "amber" : isOpen(r) ? "blue" : "green";
  return `<span class="pill ${tone}">${E(label)}</span>`;
}
function item(r) {
  if (!r) return "";
  return `<button class="item" onclick="openRecord('${E(r.id)}')"><span class="symbol">${I(typeIcons[r.type])}</span><span class="grow"><strong>${E(r.title)}</strong><span class="meta">${E(r.id)} · ${E(ownerLabel(r))} · ${E(r.loc)}</span></span>${badge(r)}${I("arrow")}</button>`;
}
const list = (rs, empty = "No matching records.") => rs.filter(Boolean).length ? rs.filter(Boolean).map(item).join("") : `<div class="empty">${empty}</div>`;
function photoBlock(src, label) {
  if (!src) return "";
  return `<figure class="photoframe"><img src="${E(src)}" alt="${E(label || "Sample field photo")}"><figcaption>${E(label || "Sample field photo")}</figcaption></figure>`;
}
function facts(pairs) {
  return `<div class="facts">${pairs.filter(pair => pair[1]).map(([k, v]) => `<div><small>${E(k)}</small><strong>${E(v)}</strong></div>`).join("")}</div>`;
}

function home() {
  const p = project();
  const story = p.home[ui.role];
  const mine = visibleRecords();
  const open = mine.filter(isOpen);
  const metrics = ui.role === "PM"
    ? [["Open work", open.length, "work", "Open"], ["Overdue", open.filter(isOverdue).length, "alert", "Overdue"], ["Change exposure", money(exposure(projectRecords())), "change", "Change"], ["Daily drafts", mine.filter(r => r.type === "Daily log" && r.status === "Draft").length, "log", "Daily log"]]
    : ui.role === "Superintendent"
      ? [["Open issues", open.filter(r => r.type === "Issue").length, "alert", "Issue"], ["Draft logs", mine.filter(r => r.type === "Daily log" && r.status === "Draft").length, "log", "Daily log"], ["Open tasks", open.filter(r => r.type === "Task").length, "check", "Task"], ["Open punch", open.filter(r => r.type === "Punch").length, "check", "Punch"]]
      : [["My items", open.length, "work", "All"], ["Overdue", open.filter(isOverdue).length, "alert", "Overdue"], ["Tasks", open.filter(r => r.type === "Task").length, "check", "Task"], ["Issues", open.filter(r => r.type === "Issue").length, "alert", "Issue"]];
  const draft = projectRecords().find(r => r.type === "Daily log" && r.status === "Draft") || projectRecords().find(r => r.type === "Daily log");
  const focusSheet = record(story.records[0])?.sheet;
  const tiles = ui.role === "PM"
    ? [["capture", "plus", "Capture", "Walk the field note"], ["drawings", "draw", "Drawings", "Open the current sheet"], ["schedule", "calendar", "Lookahead", "Next two weeks"], ["integrations", "change", "Integrations", "Read a sample answer"]]
    : ui.role === "Superintendent"
      ? [["capture", "plus", "Capture", "Walk the field note"], ["logs", "log", "Daily logs", "Open the reports"], ["schedule", "calendar", "Lookahead", "Next two weeks"], ["drawings", "draw", "Drawings", "Open the current sheet"]]
      : [["capture", "plus", "Capture", "Walk the field note"], ["drawings", "draw", "Drawings", "Open the current sheet"], ["work", "work", "My work", "Open the queue"]];
  const offlineNote = ui.offline ? `<div class="notice">Offline sample is on. ${E(DATA.outbox[p.id].note)} ${linkBtn("Open the outbox", "go('outbox')")}</div>` : "";
  const snapshot = ui.role === "PM"
    ? `<div class="labelrow"><strong>${E(p.phase)}</strong><span class="pill green">${p.progress}% reported</span></div><div class="progress"><span style="width:${p.progress}%"></span></div><small>Sample baseline budget: ${money(p.budget)}</small><div class="actions">${button("View lookahead", "go('schedule')", "calendar", "secondary")}</div>`
    : `<div class="labelrow"><strong>${E(p.phase)}</strong><span class="pill green">${p.progress}% reported</span></div><div class="progress"><span style="width:${p.progress}%"></span></div><small>${E(p.loc)}</small>`;
  const sideSheet = focusSheet ? drawing(focusSheet) : null;
  const side = ui.role === "Subcontractor"
    ? panel("Your sheet", sideSheet ? `<button class="item" onclick="showSheet('${E(sideSheet.id)}')"><img class="thumb" src="${E(sideSheet.revisions.find(r => r.rev === sideSheet.currentRev).image)}" alt=""><span class="grow"><strong>${E(sideSheet.id)} · Rev ${E(sideSheet.currentRev)}</strong><small>${E(sideSheet.title)}</small></span>${I("arrow")}</button>` : "")
    : `${panel("Daily report", draft ? item(draft) : "", linkBtn("All logs", "go('logs')"))}${panel("Project", snapshot)}`;
  return head(DATA.scenarioLabel, E(story.greeting), `${E(p.name)} · ${E(p.phase)}`, button("Capture", "go('capture')", "plus"))
    + `<div class="banner"><div><div class="eyebrow">${I("work")} &nbsp; ${E(story.kicker)}</div><h2>${E(story.title)}</h2><p>${E(story.body)}</p></div>${button("Open the first item", `openRecord('${story.records[0]}')`, "arrow")}</div>`
    + offlineNote
    + `<div class="metrics">${metrics.map(([t, n, icon, f]) => `<button class="metric" onclick="go('work','${f}')">${I(icon)}<span class="num">${n}</span><small>${t}</small></button>`).join("")}</div>`
    + `<div class="columns"><div>${panel(ui.role === "PM" ? "Needs attention" : "On your list", list(story.records.map(record)), linkBtn("Work queue", "go('work')"))}</div><div>${panel("Walkthrough", `<div class="tilegrid">${tiles.map(([v, icon, t, s]) => `<button class="tile" onclick="go('${v}')">${I(icon)}<strong>${t}</strong><small>${s}</small></button>`).join("")}</div>`)}${side}</div></div>`;
}

function work() {
  let rs = visibleRecords();
  if (ui.filter === "Overdue") rs = rs.filter(isOverdue);
  else if (ui.filter === "Open") rs = rs.filter(isOpen);
  else if (ui.filter !== "All") rs = rs.filter(r => r.type === ui.filter);
  if (ui.query) {
    const q = ui.query.toLowerCase();
    rs = rs.filter(r => [r.title, r.id, ownerLabel(r), r.loc, r.details.body, r.details.question].join(" ").toLowerCase().includes(q));
  }
  const types = ui.role === "Subcontractor" ? ["Issue", "Task", "Punch"] : ui.role === "Superintendent" ? ["Issue", "Task", "Punch", "Daily log"] : ["Issue", "RFI", "Task", "Punch", "Submittal", "Change", "Daily log"];
  return head("PROJECT WORKSPACE", ui.role === "Subcontractor" ? "My work" : "Work queue", E(project().name))
    + `<div class="search">${I("search")}<input id="q" value="${E(ui.query)}" placeholder="Search title, ID, person or location" oninput="searchWork(this.value)" aria-label="Search work"></div>`
    + `<div class="filterbar">${["All", "Open", "Overdue", ...types].map(t => `<button class="chip ${ui.filter === t ? "active" : ""}" onclick="setFilter('${t}')">${t}</button>`).join("")}</div>`
    + panel(`${rs.length} record${rs.length === 1 ? "" : "s"}`, list(rs));
}
function searchWork(q) {
  ui.query = q;
  render();
  const x = document.getElementById("q");
  if (x) { x.focus(); x.setSelectionRange(q.length, q.length); }
}
function setFilter(f) { ui.filter = f; render(); }

function detailBlocks(r) {
  const d = r.details;
  if (r.type === "Issue") return facts([["Trade", d.trade], ["Impact", d.impact]]) + `<p class="wrap">${E(d.body)}</p>` + photoBlock(r.photo, r.photoLabel);
  if (r.type === "RFI") return facts([["Spec section", d.spec], ["Ball in court", ownerLabel(r)]]) + `<h3>Question</h3><p class="wrap">${E(d.question)}</p><h3>Response</h3><p class="wrap">${E(d.response)}</p>`;
  if (r.type === "Change") {
    const lines = (d.lines || []).map(line => `<tr><td>${E(line.desc)}</td><td>${money(line.amount)}</td></tr>`).join("");
    const total = (d.lines || []).reduce((n, line) => n + line.amount, 0);
    return `<p class="wrap">${E(d.body)}</p><table class="lines"><tbody>${lines}<tr><td>Potential exposure</td><td>${money(total)}</td></tr></tbody></table>`;
  }
  if (r.type === "Punch") return facts([["Result", d.verdict]]) + `<p class="wrap">${E(d.body)}</p>` + photoBlock(r.photo, r.photoLabel);
  if (r.type === "Submittal") return facts([["Spec section", d.spec], ["Reviewer", d.reviewer], ["Package", d.package]]) + `<p class="wrap">${E(d.body)}</p>`;
  if (r.type === "Daily log") {
    const crew = d.crew.map(row => `<tr><td>${E(row.company)}</td><td>${row.count}</td><td>${row.hours}</td></tr>`).join("");
    const totalPeople = d.crew.reduce((n, row) => n + row.count, 0);
    const totalHours = d.crew.reduce((n, row) => n + row.hours, 0);
    return facts([["Weather", d.weather], ["People / hours", `${totalPeople} / ${totalHours}`]])
      + `<h3>Crew</h3><table class="lines"><tbody><tr><td>Company</td><td>People</td><td>Hours</td></tr>${crew}</tbody></table>`
      + `<h3>Work completed</h3><p>${E(d.work)}</p><h3>Delays</h3><p>${E(d.delays)}</p><h3>Incidents</h3><p>${E(d.incidents)}</p>`;
  }
  return facts([["Trade", d.trade]]) + `<p class="wrap">${E(d.body)}</p>`;
}
function detail() {
  const r = record(ui.selected);
  if (!r || r.project !== ui.project) return head("RECORD", "Not on this job", "Switch project to open that record.");
  const linked = (r.links || []).map(record);
  const sheet = r.sheet ? drawing(r.sheet) : null;
  const rev = sheet && sheet.revisions.find(item => item.rev === sheet.currentRev);
  return `<button class="back" onclick="go('work')">${I("back")} Work queue</button>`
    + head(`${E(r.id)} · ${E(r.type)}`, E(r.title), E(r.loc))
    + `<div class="columns"><div>${panel("Record", badge(r) + facts([["Assigned to", ownerLabel(r)], ["Due", pretty(r.due)], ["Status", r.status]]) + detailBlocks(r))}${panel("Activity", `<div class="timeline">${r.events.map(e => `<div class="event">${E(e)}</div>`).join("")}</div>`)}</div>`
    + `<div>${panel("Linked work", list(linked, "No linked records."))}${panel("Drawing", sheet ? `<button class="item" onclick="showSheet('${E(sheet.id)}')"><img class="thumb" src="${E(rev.image)}" alt=""><span class="grow"><strong>${E(sheet.id)} · Rev ${E(sheet.currentRev)}</strong><small>${E(sheet.title)}</small></span>${I("arrow")}</button>` : "<p class=\"muted\">No drawing linked.</p>")}</div></div>`;
}

function capture() {
  const flow = DATA.capture[ui.project];
  const step = flow.steps[ui.captureStep];
  const chips = flow.steps.map((item, i) => `<button class="chip ${i === ui.captureStep ? "active" : ""}" onclick="setCapture(${i})">${i + 1} · ${E(item.label)}</button>`).join("");
  const nav = `<div class="actions">${ui.captureStep ? button("Back", `setCapture(${ui.captureStep - 1})`, "back", "secondary") : ""}${ui.captureStep < 2 ? button("Next", `setCapture(${ui.captureStep + 1})`, "arrow") : button("Open " + flow.openRecord, `openRecord('${flow.openRecord}')`, "arrow")}</div>`;
  let body;
  if (ui.captureStep === 0) {
    body = facts([["Record type", step.type], ["From", step.from], ["Location", step.loc], ["Sheet", step.sheet]]) + `<p class="wrap">${E(step.body)}</p>` + photoBlock(step.photo, step.photoLabel);
  } else if (ui.captureStep === 1) {
    body = `<div class="labelrow"><span class="pill amber">Ready to review</span></div>` + facts([["Type", step.type], ["Title", step.title], ["Assignee", step.assignee], ["Due", step.due], ["Spec section", step.spec], ["Location", step.loc], ["Sheet", step.sheet], ["Pin", step.pin]]) + `<p class="wrap">${E(step.body)}</p>`;
  } else {
    body = facts([["Type", step.type], ["Record", flow.openRecord]]) + `<p class="wrap">${E(step.body)}</p>` + item(record(flow.openRecord));
  }
  return head("FIELD CAPTURE", step.label, E(flow.intro))
    + `<div class="steps">${chips}</div><div class="columns"><div>${panel(`${ui.captureStep + 1} · ${E(step.label)}`, body + nav)}</div>`
    + `<div>${panel("Capture path", `<div class="stack"><div class="note"><strong>01 / Document</strong><p>The original note and photo stay with the record.</p></div><div class="note"><strong>02 / Structure</strong><p>Type, assignee, date, sheet, and pin are filled in for review.</p></div><div class="note"><strong>03 / Saved</strong><p>The work queue shows the record after it has been reviewed.</p></div></div>`)}</div></div>`;
}
function setCapture(i) { ui.captureStep = i; ui.view = "capture"; render(); window.scrollTo(0, 0); }

function projects() {
  return head("PORTFOLIO", "Projects", "Two sample jobs.")
    + `<div class="tilegrid">${DATA.projects.map(p => {
      const open = DATA.records.filter(r => r.project === p.id && isOpen(r)).length;
      const budget = ui.role === "PM" ? `<small>Sample budget ${money(p.budget)}</small>` : "";
      return `<button class="panel projectcard ${p.id === ui.project ? "active" : ""}" onclick="setProject('${p.id}')"><div class="topline"><span class="pill green">Active</span>${I("projects")}</div><h2>${E(p.name)}</h2><small>${E(p.loc)} · ${E(p.phase)}</small><div class="progress"><span style="width:${p.progress}%"></span></div><small>${p.progress}% reported · ${open} open records</small>${budget}</button>`;
    }).join("")}</div>`;
}

function drawings() {
  const sheets = DATA.drawings.filter(d => d.project === ui.project);
  return head("DOCUMENT CONTROL", "Drawings", E(project().name) + " · current revision first.")
    + panel("Published sheets", sheets.map(d => `<button class="item" onclick="showSheet('${E(d.id)}')"><img class="thumb" src="${E(d.revisions.find(r => r.rev === d.currentRev).image)}" alt=""><span class="grow"><strong>${E(d.id)} · ${E(d.title)}</strong><small>Revision ${E(d.currentRev)} · published</small></span><span class="pill green">Current</span>${I("arrow")}</button>`).join(""))
    + `<p class="footnote">Sample sheets for the walkthrough. They are not construction drawings.</p>`;
}
function showSheet(id) {
  const d = drawing(id);
  ui.sheet = id;
  ui.rev = d.currentRev;
  ui.view = "sheet";
  render();
  window.scrollTo(0, 0);
}
function setRev(rev) { ui.rev = rev; render(); }
function sheetView() {
  const d = drawing(ui.sheet);
  if (!d || d.project !== ui.project) return head("DRAWINGS", "Sheet is on the other job", "Switch project to open it.");
  const cached = ui.offline && DATA.outbox[ui.project].cached && DATA.outbox[ui.project].cached.sheet === d.id;
  const shownRev = cached ? DATA.outbox[ui.project].cached.rev : ui.rev;
  const rev = d.revisions.find(r => r.rev === shownRev) || d.revisions[0];
  const current = rev.rev === d.currentRev && rev.status === "Current";
  const pins = !cached && shownRev === d.currentRev ? projectRecords().filter(r => r.sheet === d.id && r.pin) : [];
  const related = projectRecords().filter(r => r.sheet === d.id);
  const stale = cached ? `<div class="notice">This device has ${E(d.id)} Rev ${E(shownRev)}. The current published revision is Rev ${E(d.currentRev)}, which is not cached here.</div>` : "";
  const revButtons = cached
    ? `<span class="pill red">Cached Rev ${E(shownRev)}</span><span class="pill">Current Rev ${E(d.currentRev)} is not on this device</span>`
    : d.revisions.map(r => `<button class="chip ${r.rev === shownRev ? "active" : ""}" onclick="setRev('${E(r.rev)}')">Rev ${E(r.rev)} · ${E(r.status)}</button>`).join("");
  return `<button class="back" onclick="go('drawings')">${I("back")} Drawings</button>`
    + head(E(d.id), E(d.title), `Revision ${E(shownRev)} · sample sheet`)
    + `<div class="columns"><div>${panel("Sheet", stale + `<div class="filterbar">${revButtons}</div><div class="sheet"><img class="plan" src="${E(rev.image)}" alt="${E(d.id)} revision ${E(rev.rev)}">${pins.map(r => `<button class="pin" style="left:${E(r.pin.left)};top:${E(r.pin.top)}" onclick="openRecord('${E(r.id)}')" aria-label="Open ${E(r.title)}">${E(r.pin.n)}</button>`).join("")}</div><p class="footnote">${E(rev.note)}</p>`)}</div>`
    + `<div>${panel("Revision", `<p>${current ? "This is the current sample revision." : "This revision is not the current sheet."}</p><div class="stack" style="margin-top:12px">${d.revisions.map(r => `<div class="note"><strong>Rev ${E(r.rev)} · ${E(r.status)}</strong><p>${E(r.note)}</p></div>`).join("")}</div>`)}${panel("Records on this sheet", list(related))}</div></div>`;
}

function logs() {
  const rs = projectRecords().filter(r => r.type === "Daily log");
  return head("FIELD REPORTING", "Daily logs", E(project().name))
    + panel("Project reports", list(rs))
    + `<p class="footnote">Weather, crew, work, and delays are part of each report.</p>`;
}

function schedule() {
  const days = Array.from({ length: 14 }, (_, i) => addDays(DATA.scenarioDate, i));
  const rows = DATA.lookahead.filter(row => row.project === ui.project);
  const weeks = [days.slice(0, 7), days.slice(7)];
  const board = weeks.map(week => `<div class="week">${week.map(date => {
    const items = rows.filter(row => row.date === date);
    const cards = items.map(row => `<button class="daycard" onclick="openRecord('${E(row.record)}')"><strong>${E(row.title)}</strong><span class="pill ${row.status === "At risk" ? "red" : "amber"}">${E(row.status)}</span></button>`).join("");
    return `<div class="day ${date === DATA.scenarioDate ? "today" : ""} ${items.length ? "" : "empty"}"><small>${weekday(date)}</small><strong>${pretty(date).replace(", 2026", "")}</strong>${cards}</div>`;
  }).join("")}</div>`).join("");
  return head("NEXT 14 DAYS", "Lookahead", E(project().name) + " · " + pretty(DATA.scenarioDate) + " through " + pretty(days[13]))
    + panel("Upcoming work", `<div class="weeks">${board}</div>`)
    + `<div class="notice">Sample sequence for the walkthrough. It does not calculate the critical path.</div>`;
}

function toolPayload(id) {
  const p = project();
  const rs = projectRecords();
  const open = rs.filter(isOpen);
  const brief = r => ({ id: r.id, type: r.type, title: r.title, status: r.status, owner: ownerLabel(r), due: r.due, drawing: r.sheet || null, links: r.links });
  if (id === "projects") return { prose: DATA.portfolioNote, json: DATA.projects.map(item => ({ id: item.id, name: item.name, phase: item.phase })) };
  if (id === "summary") return { prose: p.assistant.summary, json: { project: p.name, openWork: open.length, overdue: open.filter(isOverdue).map(r => r.id), potentialChangeExposure: exposure(rs), sourceIds: rs.map(r => r.id) } };
  if (id === "search") {
    const q = p.sampleQuery;
    return { prose: p.assistant.search, json: { query: q, matches: rs.filter(r => [r.title, r.id, r.details.body, r.details.question, r.details.response].join(" ").toLowerCase().includes(q)).map(brief) } };
  }
  if (id === "drawings") return { prose: p.assistant.drawings, json: DATA.drawings.filter(d => d.project === p.id).map(d => ({ id: d.id, title: d.title, currentRevision: d.currentRev, revisions: d.revisions.map(r => ({ rev: r.rev, status: r.status })) })) };
  if (id === "weekly") return { prose: p.assistant.weekly, json: rs.filter(r => r.type === "Daily log").map(r => ({ ...brief(r), weather: r.details.weather, work: r.details.work, delays: r.details.delays })) };
  const r = record(p.sampleRecord);
  return { prose: p.assistant.record, json: { ...brief(r), details: r.details } };
}
function integrations() {
  const tools = [["summary", "What needs attention on this job?"], ["search", "Find records for the sample search"], ["drawings", "Which drawing revisions are current?"], ["weekly", "Prepare a weekly note from the daily logs"], ["record", "Open the sample record"], ["projects", "Which jobs are in the walkthrough?"]];
  const result = toolPayload(ui.tool);
  const ask = tools.map(([id, q]) => `<button class="note question ${ui.tool === id ? "active" : ""}" onclick="setTool('${id}')">${E(q)}</button>`).join("");
  return head("SAMPLE ANSWERS", "Integrations", "Read-only examples composed from the sample records.")
    + `<div class="columns"><div>${panel("Answer", `<div class="airesult"><p>${E(result.prose)}</p></div><h3>Sample tool JSON</h3><pre class="json">${E(JSON.stringify(result.json, null, 2))}</pre>`)}</div>`
    + `<div>${panel("Questions", `<div class="stack">${ask}</div>`)}${panel("Boundary", "<p>These answers are written from the sample records in data.js. A production connector would return the same record IDs through a secured read-only endpoint.</p>")}</div></div>`;
}
function setTool(id) { ui.tool = id; ui.view = "integrations"; render(); }

function team() {
  const people = DATA.people.filter(p => p.projects.includes(ui.project));
  return head("PROJECT DIRECTORY", "Team", E(project().name))
    + panel("People on this job", people.map(p => `<div class="item"><span class="avatar">${E(p.initials)}</span><span class="grow"><strong>${E(p.name)}</strong><small>${E(p.role)}</small></span></div>`).join(""));
}

function more() {
  const tiles = moreTiles[ui.role];
  return head("WORKSPACE", "More", E(project().name))
    + `<div class="tilegrid">${tiles.map(([v, icon, t]) => `<button class="tile" onclick="go('${v}')">${I(icon)}<strong>${t}</strong></button>`).join("")}</div>`;
}

function outbox() {
  const box = DATA.outbox[ui.project];
  const cached = box.cached ? `<div class="notice">${E(box.cached.sheet)} Rev ${E(box.cached.rev)} is the copy on this device. Open the sheet to see that cached revision.</div>` : `<div class="note">${E(box.note)}</div>`;
  const rows = box.items.map(entry => {
    const r = record(entry.record);
    return `<div class="outrow">${item(r)}<p class="muted">${E(entry.note)}</p></div>`;
  }).join("");
  return head("OFFLINE SAMPLE", "Waiting on this device", E(project().name))
    + panel("Queued records", `<p>${E(box.note)}</p>${cached}${rows}`)
    + `<div class="actions">${button("Open the cached sheet", box.cached ? `showSheet('${box.cached.sheet}')` : "go('drawings')", "draw", "secondary")}${button(ui.offline ? "Show the online sample" : "Mark the device offline", "toggleOffline()", "change")}</div>`;
}

function go(v, f) {
  if (v === "work") ui.filter = f || "All";
  else if (f) ui.filter = f;
  if (v === "capture") ui.captureStep = 0;
  ui.view = v;
  render();
  window.scrollTo(0, 0);
}
function openRecord(id) {
  ui.selected = id;
  ui.view = "detail";
  render();
  window.scrollTo(0, 0);
}
function setProject(id) {
  ui.project = id;
  ui.selected = "";
  ui.query = "";
  ui.filter = "All";
  ui.captureStep = 0;
  const sheets = DATA.drawings.filter(d => d.project === id);
  ui.sheet = sheets[0].id;
  ui.rev = sheets[0].currentRev;
  if (!roleViews[ui.role].includes(ui.view) || ui.view === "detail" || ui.view === "sheet") ui.view = "home";
  render();
  window.scrollTo(0, 0);
}
function setRole(role) {
  ui.role = role;
  ui.filter = "All";
  ui.query = "";
  if (!roleViews[role].includes(ui.view)) ui.view = "home";
  render();
}
function toggleOffline() {
  ui.offline = !ui.offline;
  ui.view = ui.offline ? "outbox" : "home";
  render();
  window.scrollTo(0, 0);
}

const pages = { home, work, detail, capture, projects, drawings, sheet: sheetView, logs, schedule, integrations, team, more, outbox };
function render() {
  const nav = roleNav[ui.role];
  document.getElementById("sideNav").innerHTML = nav.map(v => {
    const [icon, label] = navMeta[v];
    const on = ui.view === v || (v === "work" && ui.view === "detail") || (v === "drawings" && ui.view === "sheet") || (v === "more" && ["projects", "team", "logs", "schedule", "integrations", "outbox"].includes(ui.view) && !nav.includes(ui.view));
    return `<button class="${on ? "active" : ""} ${v === "integrations" ? "ai" : ""}" onclick="go('${v}')">${I(icon)}${label}</button>`;
  }).join("");
  const bottom = ["home", "work", "capture", "drawings", "more"];
  document.getElementById("bottomNav").innerHTML = bottom.map(v => {
    const [icon, label] = navMeta[v];
    const on = ui.view === v || (v === "work" && ui.view === "detail") || (v === "drawings" && ui.view === "sheet") || (v === "more" && !["home", "work", "detail", "capture", "drawings", "sheet"].includes(ui.view));
    return `<button class="${on ? "active" : ""} ${v === "capture" ? "capture" : ""}" onclick="go('${v}')">${I(icon)}${v === "work" && ui.role === "Subcontractor" ? "My work" : v === "work" ? "Work" : label}</button>`;
  }).join("");
  const select = document.getElementById("projectSelect");
  select.innerHTML = DATA.projects.map(p => `<option value="${p.id}" ${p.id === ui.project ? "selected" : ""}>${E(p.name)}</option>`).join("");
  document.getElementById("roleSelect").value = ui.role;
  document.getElementById("avatar").textContent = actor().initials;
  const sync = document.getElementById("sync");
  sync.className = "sync" + (ui.offline ? " off" : "");
  sync.innerHTML = `<span class="dot"></span>${ui.offline ? "Offline sample" : "Online sample"}`;
  sync.setAttribute("aria-label", ui.offline ? "Offline sample. Show the online sample." : "Online sample. Show the offline sample.");
  document.getElementById("app").innerHTML = (pages[ui.view] || home)();
}

document.getElementById("brandIcon").innerHTML = I("logo");
document.getElementById("mobileIcon").innerHTML = I("logo");
document.getElementById("projectIcon").innerHTML = I("projects");
document.getElementById("projectSelect").onchange = e => setProject(e.target.value);
document.getElementById("roleSelect").onchange = e => setRole(e.target.value);
render();
