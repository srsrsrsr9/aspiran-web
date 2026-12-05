(function () {
  const U = UPSC, T = AspTools, P = U.pattern, F = U.funnel2022, $ = id => document.getElementById(id);
  document.addEventListener("DOMContentLoaded", () => {
    $("tPre").innerHTML = `<thead><tr><th>Paper</th><th class="num">Marks</th><th>Time</th><th>Type</th></tr></thead><tbody>${P.prelims.map(p => `<tr><td>${p.paper}</td><td class="num">${p.marks}</td><td>${p.time}</td><td>${p.type}</td></tr>`).join("")}</tbody>`;
    $("neg").textContent = P.negative;
    $("preCut").textContent = `${U.cutoffs[2024].prelims[0]} (2024) and ${U.cutoffs[2025].prelims[0]} (2025)`;
    $("tMains").innerHTML = `<thead><tr><th>Paper</th><th class="num">Marks</th><th>Counts for merit?</th></tr></thead><tbody>${P.mains.map(p => `<tr><td>${p.paper}</td><td class="num">${p.marks}</td><td>${p.counts ? '<span class="pill ok">Yes</span>' : '<span class="pill">Qualifying only</span>'}</td></tr>`).join("")}
      <tr><th>Written total</th><th class="num">${P.mainsWritten}</th><th></th></tr><tr><td>Interview</td><td class="num">${P.interview}</td><td><span class="pill ok">Yes</span></td></tr><tr><th>Grand total</th><th class="num">${P.total.toLocaleString("en-IN")}</th><th></th></tr></tbody>`;
    $("qual").textContent = P.qualifyingNote;

    const c = U.cycles[2027], c5 = U.cycle2025;
    const days = Math.ceil((new Date(c.prelims + "T00:00:00") - new Date()) / 864e5);
    $("cal").innerHTML = `<div class="tablewrap"><table><thead><tr><th>CSE 2027 step</th><th>Date</th></tr></thead><tbody>
      <tr><td>Notification</td><td>${T.date(c.notified)}</td></tr>
      <tr><td>Last date to apply</td><td>${T.date(c.lastDate)}</td></tr>
      <tr><td>Prelims</td><td><b>${T.date(c.prelims)}</b> (Sunday)${days > 0 ? ` · ${days} days from today` : ""}</td></tr>
      <tr><td>Mains</td><td>From ${T.date(c.mains)}, 5 days</td></tr>
      <tr><td>Interview and final result</td><td>Not in the calendar. For CSE 2025, interviews ran ${c5.interviews} and the final result came on ${T.date(c5.finalResult)}.</td></tr>
    </tbody></table></div>
    <p>So one attempt takes about <b>14 months</b> from notification to result, and about <b>9.5 months</b> from Prelims to result. If you fail Prelims, the next one is a year away. UPSC says calendar dates can change; the 2026 notification came out on 4 February, not the planned 14 January.</p>`;

    const st = [["Applied", F.applied], ["Sat Prelims", F.appeared], ["Qualified for Mains", F.mainsQualified], ["Interviewed", F.interviewed], ["Recommended", F.recommended]];
    $("fun").innerHTML = `<div class="card">${st.map(([l, n]) => `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between"><span>${l}</span><b>${T.fmt(n)}</b></div><div class="bar"><i style="width:${Math.max(0.6, 100 * Math.pow(n / F.applied, 0.35))}%"></i></div></div>`).join("")}
      <p class="help">CSE 2022, UPSC Annual Report 2023-24. Bar widths are on a compressed scale so the small numbers stay visible. About half of those who apply never sit the exam. Of those who sit Prelims, about 1 in ${T.oneIn(F.appeared, F.recommended)} is recommended.</p></div>
      <p>For CSE 2025, ${U.vacancies[2025].recommended} candidates were recommended. For CSE 2026, UPSC expects about ${U.vacancies[2026].total} vacancies. <a href="../my-chances/">See the odds for people like you →</a></p>`;

    $("nsvc").textContent = U.servicesList.length;
    $("svcList").innerHTML = U.servicesList.map(s => `<li>${s}</li>`).join("");
    T.sources(["notice2026", "cal2027", "cal2026", "cut2025", "cut2024", "result2025", "ar74", "pib2019", "cadre2026"]);
  });
})();
