(function () {
  const U = UPSC, T = AspTools, $ = id => document.getElementById(id);
  const SITE = "https://aspiran.in";
  const N = s => SITE + "/notes/" + s + "/";
  const OPTS = [["", "Not decided yet"], ["anthropology", "Anthropology"], ["geography", "Geography"], ["psir", "Political Science and International Relations"], ["public-administration", "Public Administration"], ["sociology", "Sociology"], ["history", "History"], ["philosophy", "Philosophy"], ["economics", "Economics"], ["commerce", "Commerce and Accountancy"], ["law", "Law"], ["management", "Management"], ["psychology", "Psychology"], ["mathematics", "Mathematics"], ["statistics", "Statistics"], ["physics", "Physics"], ["chemistry", "Chemistry"], ["botany", "Botany"], ["zoology", "Zoology"], ["geology", "Geology"], ["agriculture", "Agriculture"], ["animal-husbandry", "Animal Husbandry and Veterinary Science"], ["medical-science", "Medical Science"], ["civil-engineering", "Civil Engineering"], ["electrical-engineering", "Electrical Engineering"], ["mechanical-engineering", "Mechanical Engineering"], ["hindi-literature", "Hindi Literature"], ["english-literature", "English Literature"], ["sanskrit-literature", "Sanskrit Literature"], ["urdu-literature", "Urdu Literature"], ["tamil-literature", "Tamil Literature"], ["telugu-literature", "Telugu Literature"], ["kannada-literature", "Kannada Literature"], ["malayalam-literature", "Malayalam Literature"], ["marathi-literature", "Marathi Literature"], ["gujarati-literature", "Gujarati Literature"], ["bengali-literature", "Bengali Literature"], ["odia-literature", "Odia Literature"], ["punjabi-literature", "Punjabi Literature"], ["assamese-literature", "Assamese Literature"], ["maithili-literature", "Maithili Literature"], ["manipuri-literature", "Manipuri Literature"], ["nepali-literature", "Nepali Literature"], ["konkani-literature", "Konkani Literature"], ["kashmiri-literature", "Kashmiri Literature"], ["dogri-literature", "Dogri Literature"], ["bodo-literature", "Bodo Literature"], ["santhali-literature", "Santhali Literature"], ["sindhi-literature", "Sindhi Literature"]];

  /* GS blocks in order, with weight (share of core-phase GS time) and topics linked to Aspiran notes */
  const BLOCKS = [
    {s: "Polity", w: 16, t: [["Making of the Constitution and the Preamble", "making-of-the-constitution-its-sources-and-the-preamble"], ["Fundamental Rights and writs", "fundamental-rights-articles-12-to-35-and-the-writs"], ["DPSPs and Fundamental Duties", "directive-principles-fundamental-duties-and-their-link-with-rights"], ["Amendment and basic structure", "amending-the-constitution-article-368-and-the-basic-structure"], ["Parliament: composition and privileges", "parliament-composition-sessions-presiding-officers-privileges"], ["Parliament: law-making and Money Bills", "parliament-law-making-money-bills-the-budget-and-committees"], ["President and Vice-President", "president-and-vice-president-election-powers-pardon-removal"], ["PM and Council of Ministers", "prime-minister-and-council-of-ministers-collective-responsibility"], ["Governor, CM and state legislature", "governor-chief-minister-and-the-state-legislature"], ["Supreme Court", "supreme-court-composition-appointments-jurisdiction-independence"], ["High Courts and judicial review", "high-courts-judicial-review-pil-and-judicial-activism"], ["Federalism and Centre-state relations", "federalism-and-centre-state-relations"], ["Panchayats and municipalities", "panchayats-and-municipalities-the-73rd-and-74th-amendments"], ["Constitutional bodies", "constitutional-bodies-cag-upsc-finance-commission-ag-ncsc-ncst"], ["Statutory and quasi-judicial bodies", "statutory-and-quasi-judicial-bodies-nhrc-cic-cvc-lokpal-tribunals"], ["Elections and the RPA", "election-commission-rpa-electoral-process-and-anti-defection"]]},
    {s: "History", w: 16, t: [["Harappan civilisation", "harappan-civilisation-towns-crafts-trade-and-decline"], ["Vedic age", "the-vedic-age-texts-society-and-the-turn-to-the-upanishads"], ["Buddhism and Jainism", "buddhism-and-jainism-why-they-rose-and-what-they-taught"], ["Mauryas", "the-mauryan-state-and-ashoka-s-dhamma"], ["Gupta age", "the-gupta-age-rulers-learning-art-and-the-golden-age-debate"], ["Temple architecture", "temple-architecture-nagara-dravida-and-vesara-styles"], ["Bhakti and Sufi movements", "bhakti-and-sufi-movements-devotion-saints-and-shared-culture"], ["Delhi Sultanate and Mughals", "delhi-sultanate-and-mughals-administration-and-architecture"], ["British expansion", "british-expansion-in-india-from-plassey-to-paramountcy"], ["Revolt of 1857", "the-revolt-of-1857-causes-course-and-consequences"], ["Socio-religious reform", "socio-religious-reform-movements-in-modern-india"], ["Early nationalism", "early-nationalism-the-congress-moderates-extremists-and-swadeshi"], ["Gandhian phase, 1917 to 1934", "the-gandhian-phase-of-the-freedom-struggle-1917-1934-a-timeline"], ["Towards freedom, 1935 to 1947", "towards-freedom-quit-india-the-ina-and-the-transfer-of-power-1935-1947"], ["After 1947", "after-1947-partition-integration-of-princely-states-and-states-reorganisation"]]},
    {s: "Geography", w: 13, t: [["Earth's interior and plate tectonics", "the-earth-s-interior-and-plate-tectonics"], ["Atmosphere and winds", "the-atmosphere-layers-pressure-belts-and-planetary-winds"], ["Oceans", "oceans-relief-temperature-salinity-currents-and-tides"], ["Earthquakes, volcanoes, cyclones", "earthquakes-tsunamis-volcanoes-and-cyclones"], ["Physiography and drainage of India", "physiography-and-drainage-of-india-mountains-plains-plateau-and-rivers"], ["Climate of India and the monsoon", "climate-of-india-the-monsoon-its-seasons-el-nino-and-the-iod"], ["Soils, crops and agriculture", "soils-crops-and-agricultural-geography-of-india"], ["Minerals, energy and industry location", "mineral-and-energy-resources-and-where-industries-locate"], ["Population and urbanisation", "population-urbanisation-and-their-problems"]]},
    {s: "Economy", w: 14, t: [["GDP, GVA and national income", "measuring-growth-gdp-gva-and-national-income"], ["Inflation and monetary policy", "inflation-and-monetary-policy-how-india-measures-prices-and-how-the-rbi-targets-"], ["Banking", "banking-in-india-structure-bad-loans-and-inclusion"], ["Budget, deficits and taxation", "government-budgeting-and-taxation-the-budget-deficits-frbm-and-gst"], ["GST", "gst-in-india-explained"], ["Fiscal federalism", "fiscal-federalism-who-taxes-who-spends-and-how-the-money-is-shared"], ["External sector and the rupee", "external-sector-and-growth-balance-of-payments-the-rupee-and-trade"], ["Agriculture, MSP and PDS", "agriculture-msp-procurement-the-pds-and-farm-support"], ["Industry since 1991", "industry-liberalisation-and-infrastructure-since-1991"], ["Employment, poverty, inclusive growth", "employment-poverty-and-inclusive-growth"], ["Infrastructure", "infrastructure-planning-it-as-one-network-and-the-state-of-roads-rail-ports-airp"]]},
    {s: "Environment", w: 8, t: [["Ecology basics", "ecology-basics-ecosystems-food-chains-and-nutrient-cycles"], ["Biodiversity and protected areas", "biodiversity-and-protected-areas-hotspots-reserves-and-conventions"], ["India's protected areas and laws", "india-s-protected-areas-and-the-laws-behind-them"], ["Pollution and waste", "pollution-and-waste-air-water-plastic-and-the-rules"], ["Climate change science", "climate-change-the-science-the-un-regime-and-india-s-commitments"], ["Climate agreements", "climate-agreements-unfccc-kyoto-and-paris"], ["Environmental laws and institutions", "environmental-laws-and-institutions-in-india"], ["Disaster management", "disaster-management-in-india-the-law-the-institutions-and-the-sendai-framework"]]},
    {s: "Science and technology", w: 6, t: [["Cells and genetics", "the-cell-and-genetics-from-cells-to-dna-and-heredity"], ["Microbes, disease and vaccines", "microbes-disease-immunity-and-vaccines"], ["Nutrition and the human body", "nutrition-deficiency-diseases-and-how-the-human-body-works"], ["Biotechnology", "biotechnology-basics-tools-uses-and-rules"], ["Space technology", "space-technology-orbits-rockets-and-india-s-space-journey"], ["India's space programme", "india-s-space-programme-rockets-missions-reforms"], ["Nuclear science", "nuclear-science-and-india-s-three-stage-nuclear-programme"], ["Everyday physics and chemistry", "everyday-physics-motion-light-sound-and-electricity"]]},
    {s: "Governance, social justice and IR", w: 10, t: [["India and its neighbourhood", "india-and-its-neighbourhood"], ["Global groupings", "india-in-global-groupings-un-g20-brics-sco-and-the-quad"], ["Regional groupings", "regional-groupings-saarc-bimstec-iora-and-mekong-ganga"], ["IMF, World Bank, WTO", "the-imf-the-world-bank-group-and-the-wto-structure-mandate-and-india-s-stake"], ["Diaspora", "the-indian-diaspora-who-they-are-and-how-india-engages-them"], ["E-governance", "e-governance-models-applications-limits-and-user-centred-design"], ["Transparency and accountability", "transparency-and-accountability-rti-citizen-charters-social-audit"], ["Vulnerable sections", "welfare-of-vulnerable-sections-laws-institutions-mechanisms"], ["Education", "education-and-human-resources-article-21a-rte-act-nep-2020"], ["Health", "issues-relating-to-health-system-tiers-financing-key-programmes"], ["Poverty and hunger", "poverty-and-hunger-measurement-nfsa-2013-pds-and-nutrition"]]},
    {s: "Society, world history and security", w: 7, t: [["Indian society and diversity", "salient-features-of-indian-society-and-its-diversity"], ["Women and women's organisations", "role-of-women-and-women-s-organisations-in-india"], ["Communalism, regionalism, secularism", "communalism-regionalism-and-secularism"], ["American and French revolutions", "the-american-and-french-revolutions-and-why-they-still-matter"], ["Industrial revolution", "the-industrial-revolution-causes-machines-costs-and-india"], ["World wars and the Cold War", "the-two-world-wars-and-the-cold-war"], ["Colonialism and decolonisation", "colonialism-imperialism-and-decolonisation"], ["Terrorism and the legal framework", "terrorism-state-and-non-state-actors-and-india-s-legal-framework"], ["Border and coastal security", "security-challenges-and-their-management-in-border-areas-and-coasts"], ["Security forces and agencies", "security-forces-and-agencies-their-mandates-and-afspa"], ["Left-wing extremism", "development-and-the-spread-of-extremism-the-lwe-question"]]},
    {s: "Ethics and essay", w: 10, t: [["Ethics and the human interface", "ethics-and-the-human-interface-essence-determinants-consequences"], ["Attitude", "attitude-content-structure-formation-and-function"], ["Aptitude and civil service values", "aptitude-and-the-foundational-values-of-civil-service"], ["Emotional intelligence", "emotional-intelligence-concepts-and-use-in-administration"], ["Moral thinkers from India", "moral-thinkers-from-india-core-ideas-and-where-they-fit"], ["Moral thinkers from the world", "moral-thinkers-from-the-world-virtue-duty-consequences-justice"], ["Case studies: reading the case", "case-studies-reading-the-case-and-the-people-involved"], ["Case studies: options", "case-studies-setting-out-and-weighing-the-options"], ["Essay: reading the topic", "the-essay-reading-the-topic-and-forming-a-clear-thesis"], ["Essay: structure", "the-essay-structure-the-opening-and-the-close"], ["Essay: examples and the other side", "the-essay-examples-and-the-other-side"]]}
  ];
  const CSAT = [["Reading a passage", "reading-a-passage-the-main-idea-and-what-is-actually-said"], ["Inference, assumptions and tone", "inference-assumptions-and-tone"], ["Numbers, percentages, ratios", "numbers-percentages-and-ratios-methods-that-save-time"], ["Speed, work, averages, data sufficiency", "speed-work-averages-tables-and-data-sufficiency"], ["Series, clocks and calendars", "series-clocks-and-calendars-finding-the-rule"], ["Syllogisms and statements", "syllogisms-and-statements-what-follows-and-what-does-not"], ["Arrangements, blood relations, directions", "arrangements-blood-relations-directions-and-coding"], ["Puzzles and visual reasoning", "puzzles-and-visual-reasoning-sets-counting-cubes-and-mirrors"], ["Decision making", "decision-making-reading-the-situation-and-choosing-a-course-of-action"]];
  const PYQYEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

  const DAY = 864e5, WEEK = 7 * DAY;
  const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const nthSunday = (y, m, n) => { const d = new Date(y, m, 1); let c = 0; while (true) { if (d.getDay() === 0 && ++c === n) return d; d.setDate(d.getDate() + 1); } };
  function dates(y) {
    const c = U.cycles[y];
    if (c) return {P: new Date(c.prelims + "T00:00:00"), M: new Date(c.mains + "T00:00:00"), official: !!c.official, notif: c.notified, last: c.lastDate};
    const P = nthSunday(y, 4, 4); const M = new Date(P.getTime() + 89 * DAY); // Mains ~ 12.7 weeks after Prelims in 2026 and 2027
    return {P, M, official: false};
  }
  const link = (label, url) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
  const hrs = h => (Math.round(h * 2) / 2).toString().replace(/\.0$/, "");

  let plan = null;

  function build() {
    const y = +$("year").value, start = new Date(($("start").value || iso(new Date())) + "T00:00:00");
    const opt = $("opt").value, optName = OPTS.find(o => o[0] === opt)[1];
    const level = $("level").value, perWeek = (+$("hrs").value || 6) * (+$("days").value || 6);
    const {P, M, official} = dates(y);
    if (P <= start) { $("out").innerHTML = `<div class="note red">Prelims ${y} is on or before your start date. Pick a later year.</div>`; return; }
    const weeksToP = Math.ceil((P - start) / WEEK), weeksToM = Math.ceil((M - start) / WEEK);
    const prePhase = Math.min(16, weeksToP), core = Math.max(0, weeksToP - prePhase);
    const csatFrom = Math.max(0, weeksToP - 30);
    const weeks = [];
    // Core phase: allocate GS blocks proportionally; repeat-attempt candidates get a faster first pass and a second round
    const coreRounds = level === "repeat" && core >= 20 ? 2 : 1;
    const totalW = BLOCKS.reduce((a, b) => a + b.w, 0);
    const blockWeeks = [];
    if (core > 0) {
      const per = core / coreRounds;
      for (let r = 0; r < coreRounds; r++) {
        let acc = 0; BLOCKS.forEach((b, i) => { const n = i === BLOCKS.length - 1 ? Math.round(per * (r + 1)) - Math.round(acc + per * r) : Math.max(1, Math.round(per * b.w / totalW)); for (let k = 0; k < n && blockWeeks.length < core; k++) blockWeeks.push({b, k, n, r}); acc += n; });
      }
      while (blockWeeks.length < core) blockWeeks.push(blockWeeks[blockWeeks.length - 1]);
      blockWeeks.length = core;
    }
    const foundation = level === "new" ? Math.min(6, Math.floor(core * 0.12)) : 0;
    let csatI = 0;
    const total = Math.max(weeksToM + 1, weeksToP + 1);
    for (let w = 0; w < total; w++) {
      const ws = new Date(start.getTime() + w * WEEK), we = new Date(ws.getTime() + 6 * DAY);
      const W = {n: w + 1, start: iso(ws), end: iso(we), items: [], split: []};
      if (w < core) {
        const bw = blockWeeks[w], b = bw.b;
        const per = Math.ceil(b.t.length / bw.n), topics = b.t.slice(bw.k * per, bw.k * per + per);
        W.phase = w < foundation ? "Foundation" : (bw.r === 1 ? "Core GS: second round" : "Core GS + optional");
        W.focus = b.s;
        const csatOn = w >= csatFrom, hasOpt = !!opt;
        const optShare = hasOpt ? (w < foundation ? 0.1 : 0.25) : 0.08, ca = 0.12, aw = w < foundation ? 0 : 0.07, cs = csatOn ? 0.08 : 0;
        const gs = 1 - optShare - ca - aw - cs;
        W.split = [[b.s, gs * 0.8], ["Revise earlier blocks + PYQs", gs * 0.2], [hasOpt ? "Optional: " + optName : "Explore optionals", optShare], ["Current affairs", ca]];
        if (aw) W.split.push(["Answer writing", aw]); if (cs) W.split.push(["CSAT", cs]);
        if (w < foundation) W.items.push("Foundation week: read the matching NCERT chapters first, then the Aspiran note.");
        topics.forEach(([l, s]) => W.items.push(link(l, N(s))));
        W.items.push(link(b.s + " PYQs", SITE + "/pyq/"));
        if (hasOpt) { const half = core / 2; W.items.push(link(`${optName} Paper ${w < half ? 1 : 2}`, SITE + "/optionals/" + opt + "/")); }
        else if (w === Math.min(8, core - 1)) W.items.push("<b>Decide your optional this week.</b> " + link("Compare all 48 optionals", SITE + "/optionals/"));
        if (csatOn) { const c = CSAT[csatI++ % CSAT.length]; W.items.push("CSAT: " + link(c[0], N(c[1]))); }
        W.items.push(link("Daily current affairs", SITE + "/current-affairs/"));
      } else if (w < weeksToP) {
        const k = w - core, left = weeksToP - w;
        W.phase = left <= 3 ? "Final Prelims revision" : "Prelims phase";
        if (left <= 3) {
          W.focus = "Full-length mocks and revision";
          W.split = [["Full mocks (GS I + CSAT) and analysis", 0.45], ["Revise your own notes and mistakes", 0.45], ["Current affairs revision", 0.1]];
          W.items.push("Two or three full GS I mocks this week, at 9:30 am, under exam conditions. One CSAT mock.", "Revise only. No new sources now.", link("Last 12 months of current affairs", SITE + "/current-affairs/"));
        } else {
          const yr = PYQYEARS[(PYQYEARS.length - 1 - k) >= 0 ? PYQYEARS.length - 1 - k : k % PYQYEARS.length];
          const b = BLOCKS[k % 6];
          W.focus = `PYQ ${yr} + revise ${b.s}`;
          W.split = [["Revise " + b.s, 0.35], ["PYQs and sectional tests", 0.25], ["Current affairs", 0.15], ["CSAT", 0.1], ["Full mock", 0.1], ["Optional (keep warm)", opt ? 0.05 : 0]].filter(x => x[1]);
          W.items.push(link(`Solve Prelims ${yr} GS I as a timed paper`, SITE + "/pyq/#y" + yr), "Revise: " + b.t.slice(0, 4).map(([l, s]) => link(l, N(s))).join(", "), "One full-length mock; note every wrong answer and why.", link("Current affairs", SITE + "/current-affairs/"));
        }
      } else if (w === weeksToP) {
        W.phase = "Prelims week"; W.focus = "Prelims " + y; W.split = [["Light revision, sleep, the exam", 1]];
        W.items.push(`<b>Prelims on ${T.date(iso(P))}.</b> Then rest for two days. Check the answer key only once.`);
      } else {
        const k = w - weeksToP - 1, left = weeksToM - w;
        const rot = [["GS I", ["Art and culture, modern India, world history, society, geography", SITE + "/mains-answer-writing/"]], ["GS II", ["Polity, governance, social justice, IR", SITE + "/mains-answer-writing/"]], ["GS III", ["Economy, environment, S&T, security, disasters", SITE + "/mains-answer-writing/"]], ["GS IV", ["Ethics theory and case studies", SITE + "/ethics-case-studies/"]], ["Essay", ["Two essays this week", SITE + "/essay-topics/"]]];
        const r = rot[k % rot.length];
        W.phase = left <= 1 ? "Mains week" : "Mains phase"; W.focus = `${r[0]} answer writing${opt ? " + optional" : ""}`;
        W.split = [[r[0] + " answers", 0.35], [opt ? "Optional: " + optName : "Optional", 0.35], ["Current affairs for Mains", 0.1], ["Essay or ethics practice", 0.1], ["Revision", 0.1]];
        W.items.push(`${r[1][0]}: write 2 or 3 timed answers a day and get them checked. ` + link("Model answers", r[1][1]), opt ? link(`${optName}: past papers and answers`, SITE + "/optionals/" + opt + "/") : "Optional: past papers and answers", "Note: the Prelims result usually comes within a few weeks. Keep writing either way.");
        if (left <= 1) W.items.unshift(`<b>Mains begins ${T.date(iso(M))}${official ? "" : " (expected)"}.</b>`);
      }
      W.hours = perWeek;
      weeks.push(W);
    }
    plan = {y, start, P, M, official, perWeek, weeks, opt: optName, core, prePhase, weeksToP, weeksToM, foundation};
    render();
  }

  function render() {
    const p = plan, tot = p.weeks.length;
    const seg = [["Foundation", p.foundation, "#7A6F63"], ["Core GS + optional", p.core - p.foundation, "var(--chai)"], ["Prelims phase", p.prePhase, "#C98A1B"], ["Mains phase", tot - p.weeksToP, "var(--leaf)"]].filter(s => s[1] > 0);
    const totalHrs = p.perWeek * p.weeksToP;
    const warn = p.weeksToP < 26 ? `<div class="note red">Only ${p.weeksToP} weeks to Prelims. This plan skips the core phase and goes straight to Prelims practice. If you are starting from scratch, treat CSE ${p.y} as a first look and plan the full cycle for ${p.y + 1}.</div>` : p.perWeek < 25 ? `<div class="note">At ${p.perWeek} hours a week, the core phase is thin. That's normal while working; consider a later target year for your main attempt.</div>` : "";
    const groups = {};
    p.weeks.forEach(w => { (groups[w.phase] = groups[w.phase] || []).push(w); });
    $("out").innerHTML = `<div class="card"><h2 style="margin-top:0">Your plan for CSE ${p.y}</h2>
      <div class="grid g3"><div><div class="muted">Weeks to Prelims</div><div class="big">${p.weeksToP}</div><div class="help">${T.date(iso(p.P))}${p.official ? ", UPSC calendar" : ", expected"}</div></div>
      <div><div class="muted">Study hours to Prelims</div><div class="big">${totalHrs.toLocaleString("en-IN")}</div><div class="help">${p.perWeek} a week</div></div>
      <div><div class="muted">Mains</div><div class="big" style="font-size:24px">${T.date(iso(p.M))}</div><div class="help">${p.official ? "UPSC calendar" : "expected"}</div></div></div>
      <div class="timeline" aria-hidden="true">${seg.map(s => `<div style="flex:${s[1]};background:${s[2]}" title="${s[0]}">${s[1] > tot * 0.22 ? s[0] : ""}</div>`).join("")}</div>
      <p class="help">${seg.map(s => `${s[0]}: ${s[1]} weeks`).join(" · ")}</p>
      <div class="noprint" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="csv">Download spreadsheet (CSV)</button><button class="btn ghost" id="ics">Add milestones to calendar (.ics)</button><button class="btn ghost" id="pr">Print or save as PDF</button></div></div>
      ${warn}
      ${Object.entries(groups).map(([ph, ws], gi) => `<details ${gi === 0 ? "open" : ""}><summary>${ph}: weeks ${ws[0].n} to ${ws[ws.length - 1].n} (${T.date(ws[0].start)} to ${T.date(ws[ws.length - 1].end)})</summary>
        ${ws.map(w => `<div class="week"><h4>Week ${w.n} · ${T.date(w.start, {day: "numeric", month: "short"})} to ${T.date(w.end, {day: "numeric", month: "short", year: "numeric"})} · ${w.focus}</h4>
          <p class="help" style="margin:2px 0 6px">${w.split.map(([l, f]) => `${l} ${hrs(f * w.hours)}h`).join(" · ")}</p>
          <ul style="margin:0;padding-left:20px">${w.items.map(i => `<li>${i}</li>`).join("")}</ul></div>`).join("")}</details>`).join("")}`;
    $("csv").onclick = csv; $("ics").onclick = ics; $("pr").onclick = () => { document.querySelectorAll("#out details").forEach(d => d.open = true); window.print(); };
    $("out").scrollIntoView({behavior: "smooth", block: "start"});
  }

  const strip = h => h.replace(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g, "$2 ($1)").replace(/<[^>]+>/g, "");
  function download(name, text, type) {
    const blob = new Blob([text], {type}); const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function csv() {
    const q = s => '"' + String(s).replace(/"/g, '""') + '"';
    const rows = [["Week", "From", "To", "Phase", "Focus", "Hours", "Hour split", "Tasks and links"]].concat(plan.weeks.map(w => [w.n, w.start, w.end, w.phase, w.focus, w.hours, w.split.map(([l, f]) => `${l} ${hrs(f * w.hours)}h`).join("; "), w.items.map(strip).join(" | ")]));
    download(`aspiran-upsc-plan-cse-${plan.y}.csv`, "﻿" + rows.map(r => r.map(q).join(",")).join("\r\n"), "text/csv;charset=utf-8");
  }
  function ics() {
    const d = s => s.replace(/-/g, ""), stamp = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
    const ev = [];
    const add = (date, title, desc) => { const n = new Date(date + "T00:00:00"); const e = iso(new Date(n.getTime() + DAY)); ev.push(`BEGIN:VEVENT\r\nUID:${d(date)}-${ev.length}@aspiran.in\r\nDTSTAMP:${stamp}\r\nDTSTART;VALUE=DATE:${d(date)}\r\nDTEND;VALUE=DATE:${d(e)}\r\nSUMMARY:${title}\r\nDESCRIPTION:${desc}\r\nEND:VEVENT`); };
    let last = "";
    plan.weeks.forEach(w => { if (w.phase !== last) { add(w.start, `UPSC plan: ${w.phase} begins`, `Week ${w.n}. Focus: ${w.focus}. Plan from aspiran.in/tools/study-planner/`); last = w.phase; } });
    const c = U.cycles[plan.y];
    if (c) { add(c.notified, `CSE ${plan.y} notification (UPSC calendar)`, "Read the notice on upsc.gov.in"); add(c.lastDate, `CSE ${plan.y}: last date to apply`, "Apply on upsconline.gov.in before 6 pm"); }
    add(iso(plan.P), `UPSC Prelims ${plan.y}${plan.official ? "" : " (expected)"}`, "Civil Services Preliminary Examination");
    add(iso(plan.M), `UPSC Mains ${plan.y} begins${plan.official ? "" : " (expected)"}`, "Civil Services Main Examination, 5 days");
    download(`aspiran-upsc-milestones-${plan.y}.ics`, `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Aspiran//UPSC planner//EN\r\nCALSCALE:GREGORIAN\r\n${ev.join("\r\n")}\r\nEND:VCALENDAR\r\n`, "text/calendar");
  }

  document.addEventListener("DOMContentLoaded", () => {
    $("opt").innerHTML = OPTS.map(([v, l]) => `<option value="${v}">${l}</option>`).join("");
    $("start").value = iso(new Date());
    $("go").addEventListener("click", build);
    T.sources(["cal2027", "cal2026", "notice2026"]);
  });
})();
