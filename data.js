const DATA = {
  scenarioDate: "2026-12-04",
  scenarioLabel: "Friday · Dec 4, 2026",
  portfolioNote: "Two sample jobs are in this walkthrough: Riverside Medical Center and Oak Ridge Warehouse.",
  people: [
    { id: "AM", name: "Alex Morgan", role: "Project manager", initials: "AM", projects: ["P1", "P2"] },
    { id: "JL", name: "Jordan Lee", role: "Superintendent", initials: "JL", projects: ["P1", "P2"] },
    { id: "CP", name: "Chris Patel", role: "Mechanical subcontractor", initials: "CP", trade: "Mechanical", projects: ["P1"] },
    { id: "SR", name: "Sam Rivera", role: "Carpentry subcontractor", initials: "SR", trade: "Carpentry", projects: ["P1"] },
    { id: "DT", name: "Design team", role: "Architect / engineer", initials: "DT", projects: ["P1", "P2"] },
    { id: "RC", name: "Riley Chen", role: "Concrete subcontractor", initials: "RC", trade: "Concrete", projects: ["P2"] }
  ],
  projects: [
    {
      id: "P1",
      name: "Riverside Medical Center",
      loc: "Macon, GA",
      phase: "Interior build-out",
      progress: 62,
      budget: 2400000,
      pm: "AM",
      sub: "CP",
      sampleQuery: "duct",
      sampleRecord: "RFI-007",
      home: {
        PM: {
          greeting: "Good afternoon, Alex",
          kicker: "Needs a decision",
          title: "Grid B3 is holding mechanical work.",
          body: "The duct clash, the answered RFI, and the unapproved change exposure are one chain. Review them before the next activity.",
          records: ["ISS-014", "RFI-007", "CE-003"]
        },
        Superintendent: {
          greeting: "Your site, Jordan",
          kicker: "Field today",
          title: "Mechanical work at B3 is still on hold.",
          body: "Friday's log is a draft. Drywall is waiting on clearance in the east corridor.",
          records: ["ISS-014", "LOG-005", "TSK-021"]
        },
        Subcontractor: {
          greeting: "Your work, Chris",
          kicker: "Your trade",
          title: "Hold the duct at grid B3.",
          body: "Installation stays stopped until the design offset is released to the field.",
          records: ["ISS-014", "TSK-022"]
        }
      },
      assistant: {
        summary: "Riverside Medical Center is in interior build-out. ISS-014 is blocked: the duct clashes with beam B3. RFI-007 is answered: offset the duct below the beam and keep 2 inches of clearance. CE-003 records $4,200 of potential exposure and is not an approved change. Friday's daily log is still a draft.",
        search: "Two Riverside records mention the duct: blocked issue ISS-014 and answered RFI-007. Change event CE-003 is the linked cost exposure.",
        drawings: "Current sheets on Riverside: M-201 Rev 3, A-102 Rev 2, and S-101 Rev 1. M-201 Rev 2 is superseded because the duct ran through beam B3.",
        weekly: "Thursday, Dec 3: 18 people and 144 hours. Framing finished in exam rooms 101–104. Mechanical rough-in was held at B3. No incidents were written in the notes. Friday, Dec 4 is still a draft: 12 people on drywall at level 1, waiting on mechanical clearance.",
        record: "RFI-007 asks for a duct offset at grid B3. The design response says to drop the duct below beam B3 and maintain 2 inches of clearance. The linked change event is still a draft."
      }
    },
    {
      id: "P2",
      name: "Oak Ridge Warehouse",
      loc: "Warner Robins, GA",
      phase: "Foundation",
      progress: 24,
      budget: 1250000,
      pm: "AM",
      sub: "RC",
      sampleQuery: "rebar",
      sampleRecord: "ISS-041",
      home: {
        PM: {
          greeting: "Good afternoon, Alex",
          kicker: "Foundation",
          title: "Bay A is waiting on inspection.",
          body: "Rebar cover looks low. The pour on Dec 7 stays dependent until the inspection is signed.",
          records: ["ISS-041", "TSK-031", "LOG-031"]
        },
        Superintendent: {
          greeting: "Your site, Jordan",
          kicker: "Field today",
          title: "Confirm Bay A before concrete.",
          body: "The morning log is in. The inspection task is still open.",
          records: ["ISS-041", "LOG-031", "TSK-031"]
        },
        Subcontractor: {
          greeting: "Your work, Riley",
          kicker: "Your trade",
          title: "Bay A cover needs a check.",
          body: "Hold the pour until inspection confirms the bars.",
          records: ["ISS-041", "TSK-031"]
        }
      },
      assistant: {
        summary: "Oak Ridge Warehouse is in foundation work. ISS-041 says rebar cover at Bay A is below the plan. TSK-031 asks Riley Chen to confirm inspection before the Dec 7 pour. The morning log records the crew on site and the unsigned inspection.",
        search: "ISS-041 and TSK-031 are the Bay A rebar records. Both are open and linked to each other.",
        drawings: "The current foundation sheet is S-001 Rev 1. Bay A is marked for a cover check.",
        weekly: "Friday, Dec 4: 9 people and 72 hours placing rebar at Bay A and Bay B. Inspection was not signed when the log was written. Concrete placement remains scheduled for Dec 7.",
        record: "ISS-041 records low rebar cover at Bay A on S-001. The linked task is the inspection confirmation before the pour."
      }
    }
  ],
  drawings: [
    {
      id: "M-201",
      project: "P1",
      title: "Mechanical · Level 2",
      currentRev: "3",
      revisions: [
        { rev: "3", status: "Current", image: "img/m-201-r3.svg", note: "Duct offset below beam B3. This is the sheet for new field work." },
        { rev: "2", status: "Superseded", image: "img/m-201-r2.svg", note: "Duct route crosses beam B3. Superseded. Do not build from this revision." }
      ]
    },
    {
      id: "A-102",
      project: "P1",
      title: "Architectural · Level 1",
      currentRev: "2",
      revisions: [
        { rev: "2", status: "Current", image: "img/a-102.svg", note: "Level 1 lobby, waiting, and exam rooms." }
      ]
    },
    {
      id: "S-101",
      project: "P1",
      title: "Structural · Level 2 grid",
      currentRev: "1",
      revisions: [
        { rev: "1", status: "Current", image: "img/s-101.svg", note: "Beam B3 is the structural member in the duct clash." }
      ]
    },
    {
      id: "S-001",
      project: "P2",
      title: "Foundation plan",
      currentRev: "1",
      revisions: [
        { rev: "1", status: "Current", image: "img/s-001.svg", note: "Bay A is marked for a rebar cover check before the pour." }
      ]
    }
  ],
  records: [
    {
      id: "ISS-014",
      project: "P1",
      type: "Issue",
      title: "Duct conflicts with beam",
      loc: "Level 2 · East corridor",
      owner: "CP",
      due: "2026-12-03",
      status: "Blocked",
      sheet: "M-201",
      pin: { left: "64%", top: "44%", n: "1" },
      photo: "img/duct-clash.svg",
      photoLabel: "Field photo at beam B3",
      links: ["RFI-007", "CE-003", "TSK-022", "LOG-004"],
      events: ["Dec 2 · Chris reported the field conflict", "Dec 3 · Linked RFI-007 and stopped installation", "Dec 4 · Design response received; change exposure still draft"],
      details: { trade: "Mechanical", impact: "Schedule hold · installation stopped", body: "The duct route meets structural beam B3. Installation stays on hold until the field is released to the Rev 3 offset." }
    },
    {
      id: "RFI-007",
      project: "P1",
      type: "RFI",
      title: "Confirm duct offset at grid B3",
      loc: "Level 2 · East corridor",
      owner: "DT",
      due: "2026-12-04",
      status: "Answered",
      sheet: "M-201",
      links: ["ISS-014", "CE-003"],
      events: ["Dec 2 · Alex prepared the RFI from the field note", "Dec 3 · Sent to the design team", "Dec 4 · Design response posted"],
      details: {
        spec: "23 31 00",
        question: "Can the duct be offset below beam B3? Confirm the clearance and the revised route. Reference M-201.",
        response: "Offset the duct below beam B3 and maintain 2 inches of clearance. The revised route is the current M-201 Rev 3. Rev 2 is superseded."
      }
    },
    {
      id: "CE-003",
      project: "P1",
      type: "Change",
      title: "Potential duct reroute cost",
      loc: "Level 2 · East corridor",
      owner: "AM",
      due: "2026-12-07",
      status: "Draft",
      links: ["RFI-007", "ISS-014"],
      events: ["Dec 3 · Potential exposure recorded", "Dec 4 · Still a draft after the design response"],
      details: {
        body: "Extra fittings and labor for the offset. This is not an approved change order.",
        lines: [
          { desc: "Sheet metal fittings", amount: 1800 },
          { desc: "Mechanical labor, 16 hours", amount: 2400 }
        ]
      }
    },
    {
      id: "SUB-012",
      project: "P1",
      type: "Submittal",
      title: "Fire-rated door hardware",
      loc: "Level 1 · Lobby",
      owner: "DT",
      due: "2026-12-05",
      status: "In review",
      sheet: "A-102",
      links: [],
      events: ["Dec 1 · Package received", "Dec 2 · Routed to the design reviewer"],
      details: { spec: "08 71 00", reviewer: "Design team", package: "Door hardware · Level 1 lobby", body: "Hardware package is in review against the specification. Installation stays off the current sheet until the review is returned." }
    },
    {
      id: "TSK-021",
      project: "P1",
      type: "Task",
      title: "Verify corridor wall backing",
      loc: "Level 2 · East corridor",
      owner: "SR",
      due: "2026-12-04",
      status: "Open",
      links: [],
      events: ["Dec 2 · Assigned to carpentry"],
      details: { trade: "Carpentry", body: "Verify blocking before drywall closure in the east corridor." }
    },
    {
      id: "TSK-022",
      project: "P1",
      type: "Task",
      title: "Hold duct installation at grid B3",
      loc: "Level 2 · East corridor",
      owner: "CP",
      due: "2026-12-04",
      status: "Open",
      sheet: "M-201",
      links: ["ISS-014"],
      events: ["Dec 3 · Assigned with the field hold"],
      details: { trade: "Mechanical", body: "Do not set the duct at B3 until the Rev 3 offset is released." }
    },
    {
      id: "PUN-008",
      project: "P1",
      type: "Punch",
      title: "Replace damaged ceiling tile",
      loc: "Level 1 · Exam room 104",
      owner: "SR",
      due: "2026-12-08",
      status: "Open",
      sheet: "A-102",
      photo: "img/ceiling-tile.svg",
      photoLabel: "Damaged tile in exam room 104",
      links: [],
      events: ["Dec 3 · Added during the level 1 walk"],
      details: { verdict: "Open · replacement not accepted", body: "Tile was damaged during above-ceiling work. Replace it and walk the room again before closure." }
    },
    {
      id: "PUN-004",
      project: "P1",
      type: "Punch",
      title: "Lobby base repair",
      loc: "Level 1 · Lobby",
      owner: "SR",
      due: "2026-12-02",
      status: "Accepted",
      sheet: "A-102",
      links: [],
      events: ["Dec 1 · Noted on the walk", "Dec 2 · Replacement accepted"],
      details: { verdict: "Accepted", body: "Scuffed lobby base was replaced and accepted on the return walk." }
    },
    {
      id: "LOG-004",
      project: "P1",
      type: "Daily log",
      title: "Thursday field report",
      loc: "Site-wide",
      owner: "JL",
      due: "2026-12-03",
      status: "Completed",
      links: ["ISS-014"],
      events: ["Dec 3 · Report completed"],
      details: {
        weather: "Clear, 58°F",
        work: "Framing complete in exam rooms 101–104.",
        delays: "Mechanical rough-in held at grid B3.",
        incidents: "None written in the submitted notes.",
        crew: [
          { company: "Carpentry", count: 8, hours: 64 },
          { company: "Mechanical", count: 6, hours: 48 },
          { company: "Drywall", count: 4, hours: 32 }
        ]
      }
    },
    {
      id: "LOG-005",
      project: "P1",
      type: "Daily log",
      title: "Friday field report",
      loc: "Site-wide",
      owner: "JL",
      due: "2026-12-04",
      status: "Draft",
      links: [],
      events: ["Dec 4 · Draft started on site"],
      details: {
        weather: "Clear, 61°F",
        work: "Drywall crew working on level 1.",
        delays: "Still waiting on mechanical clearance at B3.",
        incidents: "None written in the draft.",
        crew: [
          { company: "Drywall", count: 7, hours: 56 },
          { company: "Mechanical", count: 5, hours: 40 }
        ]
      }
    },
    {
      id: "ISS-041",
      project: "P2",
      type: "Issue",
      title: "Rebar cover low at Bay A",
      loc: "Foundation · Bay A",
      owner: "RC",
      due: "2026-12-04",
      status: "Open",
      sheet: "S-001",
      pin: { left: "22%", top: "42%", n: "1" },
      photo: "img/rebar-bay.svg",
      photoLabel: "Rebar at Bay A",
      links: ["TSK-031", "LOG-031"],
      events: ["Dec 4 · Riley flagged the cover at Bay A", "Dec 4 · Linked the inspection task"],
      details: { trade: "Concrete", impact: "Pour hold if inspection disagrees with the bars", body: "Cover at Bay A looks below the foundation plan. Confirm before the Dec 7 placement." }
    },
    {
      id: "TSK-031",
      project: "P2",
      type: "Task",
      title: "Confirm rebar inspection",
      loc: "Foundation · Bay A",
      owner: "RC",
      due: "2026-12-04",
      status: "Open",
      sheet: "S-001",
      links: ["ISS-041"],
      events: ["Dec 4 · Assigned with the Bay A issue"],
      details: { trade: "Concrete", body: "Walk Bay A with the inspector and record the result before concrete is scheduled." }
    },
    {
      id: "LOG-031",
      project: "P2",
      type: "Daily log",
      title: "Friday foundation report",
      loc: "Site-wide",
      owner: "JL",
      due: "2026-12-04",
      status: "Completed",
      links: ["ISS-041"],
      events: ["Dec 4 · Morning report completed"],
      details: {
        weather: "Clear, 57°F",
        work: "Rebar placement underway at Bay A and Bay B.",
        delays: "Inspection at Bay A was not signed when this log was written.",
        incidents: "None written in the notes.",
        crew: [
          { company: "Concrete", count: 6, hours: 48 },
          { company: "Supervision", count: 3, hours: 24 }
        ]
      }
    }
  ],
  lookahead: [
    { project: "P1", date: "2026-12-04", title: "Mechanical rough-in", status: "At risk", record: "ISS-014" },
    { project: "P1", date: "2026-12-04", title: "Friday field report", status: "Draft", record: "LOG-005" },
    { project: "P1", date: "2026-12-05", title: "Door hardware review due", status: "In review", record: "SUB-012" },
    { project: "P1", date: "2026-12-07", title: "Drywall closure starts", status: "Dependent", record: "TSK-021" },
    { project: "P1", date: "2026-12-07", title: "Review change exposure", status: "Draft", record: "CE-003" },
    { project: "P1", date: "2026-12-08", title: "Ceiling tile replacement", status: "Open", record: "PUN-008" },
    { project: "P1", date: "2026-12-09", title: "Door hardware installation", status: "Review pending", record: "SUB-012" },
    { project: "P2", date: "2026-12-04", title: "Rebar inspection", status: "Pending", record: "ISS-041" },
    { project: "P2", date: "2026-12-07", title: "Concrete placement", status: "Dependent", record: "TSK-031" }
  ],
  outbox: {
    P1: {
      note: "Two Riverside records are waiting on this device. M-201 Rev 3 is not cached.",
      items: [
        { record: "ISS-014", note: "Field photo attached on the device at 2:10 p.m." },
        { record: "LOG-005", note: "Friday report edited on the device at 3:40 p.m." }
      ],
      cached: { sheet: "M-201", rev: "2" }
    },
    P2: {
      note: "Two Oak Ridge records are waiting on this device. S-001 on the device is the current revision.",
      items: [
        { record: "ISS-041", note: "Bay A issue noted on the device at 7:05 a.m." },
        { record: "LOG-031", note: "Crew count entered on the device at 7:20 a.m." }
      ],
      cached: null
    }
  },
  capture: {
    P1: {
      intro: "This sample follows the duct clash at grid B3, from the field note to the saved RFI.",
      openRecord: "RFI-007",
      steps: [
        {
          label: "Field note",
          type: "RFI",
          from: "Chris Patel · Mechanical",
          body: "Mechanical crew found the duct clashing with beam B3 in the east corridor. Need the design team to confirm a revised route. Installation is on hold.",
          loc: "Level 2 · East corridor",
          sheet: "M-201",
          photo: "img/duct-clash.svg",
          photoLabel: "Photo taken at beam B3"
        },
        {
          label: "Prepared draft",
          type: "RFI",
          title: "Confirm duct offset at grid B3",
          assignee: "Design team",
          due: "Dec 6, 2026",
          spec: "23 31 00",
          loc: "Level 2 · East corridor",
          sheet: "M-201 Rev 3",
          pin: "Pin at grid B3",
          body: "Can the duct be offset below beam B3? Confirm the clearance and the revised route."
        },
        {
          label: "Saved record",
          type: "RFI",
          title: "RFI-007 is in the work queue",
          body: "The saved record now includes the design response and the link to the draft change event."
        }
      ]
    },
    P2: {
      intro: "This sample follows the Bay A cover check, from the field note to the saved issue.",
      openRecord: "ISS-041",
      steps: [
        {
          label: "Field note",
          type: "Issue",
          from: "Riley Chen · Concrete",
          body: "Rebar cover at Bay A looks low against the foundation plan. Need inspection before the scheduled pour.",
          loc: "Foundation · Bay A",
          sheet: "S-001",
          photo: "img/rebar-bay.svg",
          photoLabel: "Photo of Bay A rebar"
        },
        {
          label: "Prepared draft",
          type: "Issue",
          title: "Rebar cover low at Bay A",
          assignee: "Riley Chen",
          due: "Dec 4, 2026",
          loc: "Foundation · Bay A",
          sheet: "S-001 Rev 1",
          pin: "Pin at Bay A",
          body: "Cover looks below the plan. Confirm with inspection before the Dec 7 placement."
        },
        {
          label: "Saved record",
          type: "Issue",
          title: "ISS-041 is in the work queue",
          body: "The saved issue is linked to the inspection task and the morning log."
        }
      ]
    }
  }
};
