/* Aspiran free tools: every fact the tools use, with its source.
   Update this one file when UPSC publishes a new notice, calendar, cut-off or annual report.
   LAST VERIFIED: 5 December 2026. */
window.UPSC = {
  lastVerified: "5 December 2026",
  lastVerifiedHi: "5 दिसंबर 2026",

  sources: {
    notice2026: {name: "UPSC, Civil Services Examination 2026 Notice (F.No. 1/2/2025-E.I(B)), based on CSE Rules 2026 in the Gazette of 4 Feb 2026", url: "https://upsc.gov.in/uploads/2026/05/Civil-Services-Preliminary-Examination-2026-Notice-E.pdf"},
    cal2027: {name: "UPSC, Programme of Examinations 2027 (as on 20.05.2026)", url: "https://upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf"},
    cal2026: {name: "UPSC, Annual Calendar 2026", url: "https://upsc.gov.in/uploads/2026/03/Annual-Calendar-2026-E.pdf"},
    cut2025: {name: "UPSC, CSE 2025 minimum qualifying marks (cut-offs)", url: "https://upsc.gov.in/uploads/2026/07/civil-services-examination-2025-1.pdf"},
    cut2024: {name: "UPSC, CSE 2024 minimum qualifying marks (cut-offs)", url: "https://upsc.gov.in/uploads/2026/05/civil-services-examination-2024.pdf"},
    result2025: {name: "UPSC / PIB press note, CSE 2025 final result (6 March 2026)", url: "https://upsc.gov.in/uploads/2026/05/CSME-Final-Result-E.pdf"},
    ar74: {name: "UPSC 74th Annual Report 2023-24, Appendix-9: profile of candidates, CSE 2022", url: "https://upsc.gov.in/uploads/2026/06/74th-Annual-Report.pdf"},
    pib2019: {name: "PIB, Ministry of Personnel: changes in the Civil Services Examination (Lok Sabha reply, 2 Jan 2019)", url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1558119"},
    cadre2026: {name: "ThePrint, 24 Jan 2026: Centre overhauls cadre allocation policy (DoPT policy of 23 Jan 2026)", url: "https://theprint.in/india/centre-overhauls-cadre-allocation-policy-for-ias-ips-ifos-officers-introduces-new-groupings/2835820"},
    dopt: {name: "DoPT CSE portal: service and cadre allocation", url: "https://cseplus.nic.in"},
    iaspay: {name: "Indian Administrative Service (Pay) Rules, 2016", url: "https://www.thc.nic.in/Central%20Governmental%20Rules/Indian%20Administrative%20Service%20(Pay)%20Rules,%202016.pdf"},
    cpc8: {name: "PM India: Cabinet approves Terms of Reference of 8th Central Pay Commission", url: "https://www.pmindia.gov.in/en/news_updates/cabinet-approves-terms-of-reference-of-8th-central-pay-commission"},
    siteprice: {name: "Aspiran home page comparison table (Delhi classroom cost)", url: "https://aspiran.in/#price"}
  },

  /* ---------- Calendar ---------- */
  cycles: {
    2026: {notified: "2026-02-04", lastDate: "2026-02-24", prelims: "2026-05-24", mains: "2026-08-21", status: "Prelims held 24 May 2026; Mains began 21 Aug 2026", src: ["cal2026", "notice2026"]},
    2027: {notified: "2027-01-13", lastDate: "2027-02-02", prelims: "2027-05-23", mains: "2027-08-20", official: true, src: ["cal2027"]}
  },
  /* CSE 2025 cycle, used to show how long one attempt takes */
  cycle2025: {prelims: "2025-05-25", mains: "2025-08", interviews: "Dec 2025 to Feb 2026", finalResult: "2026-03-06", src: ["result2025"]},

  /* ---------- Eligibility (CSE 2026 rules) ---------- */
  age: {min: 21, max: 32, cutoffDay: "08-01",
    relax: {GEN: 0, EWS: 0, OBC: 3, SC: 5, ST: 5},
    pwbd: 10, exServicemen: 5, disabledDefence: 3,
    note: "Category relaxation (SC/ST/OBC) adds to the ex-servicemen or PwBD relaxation (cumulative). EWS gets no age relaxation.",
    src: ["notice2026"]},
  attempts: {GEN: 6, EWS: 6, OBC: 9, SC: Infinity, ST: Infinity, pwbdGenEwsObc: 9, pwbdScSt: Infinity,
    note: "Appearing in even one paper of Prelims counts as an attempt. Applying without appearing does not.", src: ["notice2026"]},
  fee: {prelims: 100, mains: 200, exempt: "Women, SC, ST and PwBD candidates pay no fee", src: ["notice2026"]},

  /* ---------- Pattern ---------- */
  pattern: {
    prelims: [
      {paper: "General Studies Paper I", marks: 200, time: "2 hours", type: "Objective, 4 options. Counts for the Prelims cut-off."},
      {paper: "General Studies Paper II (CSAT)", marks: 200, time: "2 hours", type: "Objective. Qualifying: you need 33%."}
    ],
    negative: "One-third of the question's marks is deducted for each wrong answer. Blank answers cost nothing.",
    mains: [
      {paper: "Paper A: Indian language (from the Eighth Schedule)", marks: 300, counts: false},
      {paper: "Paper B: English", marks: 300, counts: false},
      {paper: "Paper I: Essay", marks: 250, counts: true},
      {paper: "Paper II: GS I (Heritage and culture, history and geography of the world and society)", marks: 250, counts: true},
      {paper: "Paper III: GS II (Governance, Constitution, polity, social justice, international relations)", marks: 250, counts: true},
      {paper: "Paper IV: GS III (Technology, economic development, biodiversity, environment, security, disaster management)", marks: 250, counts: true},
      {paper: "Paper V: GS IV (Ethics, integrity and aptitude)", marks: 250, counts: true},
      {paper: "Paper VI: Optional subject, Paper 1", marks: 250, counts: true},
      {paper: "Paper VII: Optional subject, Paper 2", marks: 250, counts: true}
    ],
    mainsWritten: 1750, interview: 275, total: 2025,
    qualifyingNote: "Papers A and B are of Class 10 standard and you need 25% in each, but their marks are not added to your total.",
    mainsTime: "Each Mains paper is 3 hours.",
    mainsRatio: "About 12 to 13 times the number of vacancies are admitted to Mains; about twice the vacancies are called for interview.",
    src: ["notice2026"]
  },

  /* ---------- Cut-offs (marks of the last recommended candidate) ---------- */
  cutoffs: {
    cats: ["GEN", "EWS", "OBC", "SC", "ST", "PwBD-1", "PwBD-2", "PwBD-3", "PwBD-5"],
    2025: {prelims: [92.66, 89.34, 92.00, 84.00, 82.66, 76.66, 54.66, 40.66, 40.66], mains: [739, 706, 717, 700, 694, 703, 708, 536, 451], final: [963, 926, 931, 905, 902, 917, 944, 804, 631], src: ["cut2025"]},
    2024: {prelims: [87.98, 85.92, 87.28, 79.03, 74.23, 69.42, 65.30, 40.56, 40.56], mains: [729, 696, 702, 685, 684, 663, 696, 307, 361], final: [947, 917, 910, 880, 884, 876, 913, 701, 461], src: ["cut2024"]},
    note: "Prelims cut-off is out of 200 (GS Paper I only). Mains cut-off is out of 1750, final out of 2025."
  },

  /* ---------- Vacancies ---------- */
  vacancies: {
    2026: {total: 933, pwbd: 33, note: "Approximate, from the notice; the final number can change.", src: ["notice2026"]},
    2025: {recommended: 958, reserveList: 258,
      byService: [
        {s: "IAS", gen: 74, ews: 18, obc: 47, sc: 28, st: 13, total: 180},
        {s: "IFS", gen: 22, ews: 6, obc: 15, sc: 8, st: 4, total: 55},
        {s: "IPS", gen: 60, ews: 15, obc: 42, sc: 22, st: 11, total: 150},
        {s: "Central Services Group A", gen: 211, ews: 48, obc: 141, sc: 73, st: 34, total: 507},
        {s: "Group B Services", gen: 79, ews: 17, obc: 61, sc: 27, st: 11, total: 195}
      ], total: 1087, src: ["result2025"]}
  },

  /* ---------- Funnel: CSE 2022 (latest year with full official profile, UPSC Annual Report 2023-24) ---------- */
  funnel2022: {
    applied: 1135697, appeared: 573735, mainsQualified: 13090, mainsAppeared: 12775, interviewed: 2525, recommended: 1020, vacancies: 1022,
    byCategory: {
      SC:  {applied: 260907, appeared: 124707, mains: 1888, interviewed: 354, recommended: 155},
      ST:  {applied: 91318,  appeared: 43058,  mains: 888,  interviewed: 165, recommended: 73},
      OBC: {applied: 322395, appeared: 173006, mains: 3296, interviewed: 776, recommended: 276},
      EWS: {applied: 54934,  appeared: 30402,  mains: 1229, interviewed: 282, recommended: 106},
      GEN: {applied: 406143, appeared: 202562, mains: 5474, interviewed: 948, recommended: 410}
    },
    pwbd: {applied: 14913, appeared: 7132, prelimsQualified: 303, mains: 279, recommended: 41},
    byAge: [ /* age on 1 Aug 2022: appeared in Prelims, finally recommended */
      {g: "21 to 24", appeared: 157185, recommended: 152},
      {g: "24 to 26", appeared: 131521, recommended: 293},
      {g: "26 to 28", appeared: 106387, recommended: 275},
      {g: "28 to 30", appeared: 77493, recommended: 172},
      {g: "30 and above", appeared: 101149, recommended: 128}
    ],
    byAttempt: [
      {a: "1st", appeared: 276745, recommended: 63},
      {a: "2nd", appeared: 122436, recommended: 129},
      {a: "3rd", appeared: 75162, recommended: 223},
      {a: "4th", appeared: 45609, recommended: 224},
      {a: "5th", appeared: 25428, recommended: 180},
      {a: "6th", appeared: 13999, recommended: 107},
      {a: "7th", appeared: 5973, recommended: 36},
      {a: "8th or later", appeared: 8383, recommended: 58}
    ],
    byStreamInterview: [ /* interviewed -> recommended */
      {s: "Humanities (bachelor's)", i: 318, r: 132}, {s: "Science (bachelor's)", i: 176, r: 74},
      {s: "Medicine (bachelor's)", i: 125, r: 62}, {s: "Engineering (bachelor's)", i: 1323, r: 497},
      {s: "Humanities (higher degree)", i: 350, r: 164}, {s: "Science (higher degree)", i: 106, r: 40},
      {s: "Medicine (higher degree)", i: 18, r: 6}, {s: "Engineering (higher degree)", i: 109, r: 45}
    ],
    recommendedBackground: {Engineering: 53.1, Humanities: 29.0, Science: 11.2, Medicine: 6.7},
    humanitiesOptionalShare: 84.1,
    src: ["ar74"]
  },

  /* ---------- Services ---------- */
  servicesList: ["Indian Administrative Service", "Indian Foreign Service", "Indian Police Service", "Indian Audit and Accounts Service, Group A", "Indian Civil Accounts Service, Group A", "Indian Corporate Law Service, Group A", "Indian Defence Accounts Service, Group A", "Indian Defence Estates Service, Group A", "Indian Information Service, Group A", "Indian Postal Service, Group A", "Indian P&T Accounts and Finance Service, Group A", "Indian Railway Management Service (Traffic), Group A", "Indian Railway Management Service (Personnel), Group A", "Indian Railway Management Service (Accounts), Group A", "Indian Railway Protection Force Service, Group A", "Indian Revenue Service (Customs and Indirect Taxes), Group A", "Indian Revenue Service (Income Tax), Group A", "Indian Trade Service, Group A (Grade III)", "Armed Forces Headquarters Civil Service, Group B (Section Officer's Grade)", "DANICS, Group B", "DANIPS, Group B", "Pondicherry Civil Service (PONDICS), Group B", "Pondicherry Police Service (PONDIPS), Group B"],

  cadreGroups2026: {
    "Group I": ["AGMUT", "Andhra Pradesh", "Assam-Meghalaya", "Bihar", "Chhattisgarh"],
    "Group II": ["Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh"],
    "Group III": ["Maharashtra", "Manipur", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu"],
    "Group IV": ["Telangana", "Tripura", "Uttarakhand", "Uttar Pradesh", "West Bengal"]
  }
};

/* Shared helpers */
window.AspTools = {
  fmt: n => n === Infinity ? "No limit" : Number(n).toLocaleString("en-IN"),
  oneIn: (a, r) => Math.round(a / r).toLocaleString("en-IN"),
  date: (iso, opts) => new Date(iso + (iso.length === 10 ? "T00:00:00" : "")).toLocaleDateString("en-IN", opts || {day: "numeric", month: "short", year: "numeric"}),
  esc: s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c])),
  /* Render the sources list and last-verified stamp into #sources */
  sources(ids, extra) {
    const el = document.getElementById("sources"); if (!el) return;
    const S = window.UPSC.sources;
    const items = ids.map(id => S[id]).filter(Boolean).concat(extra || []);
    el.innerHTML = `<h2>Sources <span class="hi">स्रोत</span></h2>
      <p><span class="verified">Last verified: ${window.UPSC.lastVerified}</span></p>
      <ol class="sources">${items.map(s => `<li><a href="${s.url}" rel="noopener" target="_blank">${AspTools.esc(s.name)}</a></li>`).join("")}</ol>
      <p class="sources">Rules can change each year. The official notice for CSE 2027 is due on 13 January 2027 (UPSC calendar). Always check the notice on <a href="https://upsc.gov.in" rel="noopener" target="_blank">upsc.gov.in</a> before you apply. Spotted something out of date? Write to <a href="mailto:hello@aspiran.in">hello@aspiran.in</a>.</p>`;
  },
  appUrl: medium => `https://app.aspiran.in/app/?utm_source=site&utm_medium=tool-${medium}`
};
