(function () {
  const U = UPSC, F = UPSC.funnel2022, T = AspTools, $ = id => document.getElementById(id);
  const cn = {GEN: "General", EWS: "EWS", OBC: "OBC", SC: "SC", ST: "ST"};
  const ci = {GEN: 0, EWS: 1, OBC: 2, SC: 3, ST: 4};
  const row = (label, a, r, hl) => `<tr${hl ? ' style="background:var(--haldi-soft)"' : ""}><td>${label}${hl ? " <b>← you</b>" : ""}</td><td class="num">${T.fmt(a)}</td><td class="num">${T.fmt(r)}</td><td class="num"><b>1 in ${T.oneIn(a, r)}</b></td></tr>`;
  const head = `<thead><tr><th>Group</th><th class="num">Sat Prelims</th><th class="num">Recommended</th><th class="num">Odds</th></tr></thead>`;

  function run() {
    const cat = $("cat").value, pw = $("pw").value === "yes", ag = +$("age").value, at = +$("att").value;
    const edu = +$("edu").value + +$("hd").value, work = $("work").value, mock = parseFloat($("mock").value);
    const c = F.byCategory[cat];
    const overall = T.oneIn(F.appeared, F.recommended);
    let h = `<div class="card"><p class="muted">Everyone who sat CSE 2022 Prelims</p><p class="big">1 in ${overall}</p>
      <p>${T.fmt(F.appeared)} people sat Prelims. ${T.fmt(F.mainsQualified)} reached Mains, ${T.fmt(F.interviewed)} reached the interview and ${T.fmt(F.recommended)} were recommended.</p></div>`;

    h += `<h2>By category</h2><div class="tablewrap"><table>${head}<tbody>${Object.keys(F.byCategory).map(k => row(cn[k], F.byCategory[k].appeared, F.byCategory[k].recommended, k === cat && !pw)).join("")}
      ${row("PwBD (all categories)", F.pwbd.appeared, F.pwbd.recommended, pw)}</tbody></table></div>
      <p>Reservation matters, but less than people think: in CSE 2022 the odds for ${cn[cat]} candidates were 1 in ${T.oneIn(c.appeared, c.recommended)}, against 1 in ${overall} overall. Reserved seats are matched by far more applicants. ${cat === "EWS" ? "EWS has had the best odds because fewer candidates apply under it." : ""}</p>`;

    h += `<h2>By age on 1 August</h2><div class="tablewrap"><table>${head}<tbody>${F.byAge.map((r, i) => row(r.g, r.appeared, r.recommended, i === ag)).join("")}</tbody></table></div>
      <p>The best odds were in the mid-20s, when most people have finished a degree and had a year or two of preparation. Age by itself is not the cause: it travels with experience.</p>`;

    h += `<h2>By attempt</h2><div class="tablewrap"><table>${head}<tbody>${F.byAttempt.map((r, i) => row(r.a, r.appeared, r.recommended, i === at)).join("")}</tbody></table></div>
      <p>First attempts look hopeless (1 in ${T.oneIn(F.byAttempt[0].appeared, F.byAttempt[0].recommended)}) because nearly half of all Prelims candidates are first-timers, many of them trying it out. Odds improve sharply by the 3rd to 5th attempt. Plan for more than one cycle, and decide in advance how many you will give it.</p>`;

    const s = F.byStreamInterview[edu];
    h += `<h2>Your degree</h2><div class="card"><p>Of ${s.s} candidates interviewed in CSE 2022, <b>${s.r} of ${s.i}</b> (${(100 * s.r / s.i).toFixed(1)}%) were recommended. The average for everyone interviewed was 40.4%.</p>
      <p class="help">Small groups (like doctors with a higher degree, 18 people) swing a lot from year to year. Do not read much into them.</p></div>`;

    const workTxt = {no: "Full-time preparation gives you the most hours, but it costs money and adds pressure if it stretches over many years. Use the reality check to see how long your savings or support last.",
      part: "Part-time work is a common middle path: it keeps some income and routine. Expect your plan to stretch by several months.",
      full: "Many people have cleared CSE while working, but it usually takes longer. Use mornings, weekends and leave around Prelims and Mains. UPSC does not publish success rates by job status, so we can't give you a number."}[work];
    h += `<h2>Working while preparing</h2><div class="card"><p>${workTxt}</p><p><a href="../can-i-do-this/">Run the reality check →</a></p></div>`;

    const cut = U.cutoffs, idx = pw ? 5 : ci[cat];
    h += `<h2>The cut-offs you have to beat</h2><div class="tablewrap"><table><thead><tr><th>Stage (${pw ? "PwBD-1 shown" : cn[cat]})</th><th class="num">CSE 2024</th><th class="num">CSE 2025</th></tr></thead><tbody>
      <tr><td>Prelims GS Paper I (out of 200)</td><td class="num">${cut[2024].prelims[idx]}</td><td class="num">${cut[2025].prelims[idx]}</td></tr>
      <tr><td>Mains written (out of 1,750)</td><td class="num">${cut[2024].mains[idx]}</td><td class="num">${cut[2025].mains[idx]}</td></tr>
      <tr><td>Final (out of 2,025)</td><td class="num">${cut[2024].final[idx]}</td><td class="num">${cut[2025].final[idx]}</td></tr></tbody></table></div>`;
    if (!isNaN(mock)) {
      const c25 = cut[2025].prelims[idx], c24 = cut[2024].prelims[idx], gap = mock - Math.max(c24, c25);
      const msg = gap >= 15 ? ["green", "Comfortably above the last two cut-offs. Keep it there across several mocks, and give Mains preparation real time now."]
        : gap >= 0 ? ["", "Around the line. On exam day, a few questions either way decide it. Aim for a steady 10 to 15 marks above the cut-off in mocks."]
        : gap > -20 ? ["", `About ${Math.abs(Math.round(gap))} marks below the higher of the last two cut-offs. That gap usually closes with PYQ practice and revision, not more reading.`]
        : ["red", `About ${Math.abs(Math.round(gap))} marks below. That is a real gap. Spend the next months on the basics and PYQs before taking many more mocks.`];
      h += `<div class="note ${msg[0]}"><b>Your mock: ${mock}/200.</b> ${msg[1]} <span class="help">Mock tests from different sources are harder or easier than UPSC, so treat any single score as plus or minus 10 marks.</span></div>`;
    }
    h += `<div class="note">There is no formula that turns these numbers into your personal chance. A first-attempt candidate with a strong, tested routine can do far better than any average shown here, and a fifth-attempt candidate who never practised Mains answers can do worse.</div>`;
    $("out").innerHTML = h;
    $("out").scrollIntoView({behavior: "smooth", block: "start"});
  }
  document.addEventListener("DOMContentLoaded", () => {
    $("go").addEventListener("click", run);
    T.sources(["ar74", "cut2025", "cut2024", "result2025", "notice2026"]);
  });
})();
