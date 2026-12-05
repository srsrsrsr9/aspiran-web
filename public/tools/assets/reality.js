(function () {
  const U = UPSC, T = AspTools, $ = id => document.getElementById(id);
  const rs = n => "₹" + Math.round(n).toLocaleString("en-IN");
  function prelimsDate(y) { if (U.cycles[y]) return new Date(U.cycles[y].prelims + "T00:00:00"); const d = new Date(y, 4, 1); let s = 0; while (true) { if (d.getDay() === 0 && ++s === 4) return d; d.setDate(d.getDate() + 1); } }

  function run() {
    const y = +$("year").value, wd = +$("wd").value || 0, we = +$("we").value || 0, need = +$("need").value || 2000, att = +$("att").value;
    const rent = +$("rent").value || 0, coach = +$("coachamt").value || 0, books = +$("books").value || 0, income = +$("income").value || 0, sav = +$("savings").value || 0, fee = $("exempt").value === "1";
    const now = new Date(), P = prelimsDate(y);
    const weeks = Math.max(0, Math.floor((P - now) / (7 * 864e5)));
    const perWeek = wd * 5 + we * 2;
    const have = Math.round(perWeek * weeks * 0.85); // 15% lost to illness, festivals, bad days
    const ratio = have / need;
    // months to final result of the target year: about 9.5 months after Prelims (CSE 2025: 25 May 2025 to 6 Mar 2026)
    const monthsToPrelims = Math.max(0, (P - now) / (30.44 * 864e5));
    const monthsPerAttempt = monthsToPrelims + 9.5;
    const extra = (att - 1) * 12;
    const totalMonths = Math.round(monthsPerAttempt + extra);
    const years = totalMonths / 12;
    const living = rent * totalMonths, bookCost = books * years, fees = fee ? att * 300 : 0, lost = income * totalMonths;
    const cash = living + coach + bookCost + fees;
    const runway = (rent + books / 12) > 0 ? sav / (rent + books / 12) : Infinity;

    let verdictCls = ratio >= 1 ? "green" : ratio >= 0.7 ? "" : "red";
    let verdict = ratio >= 1 ? `Your hours cover the ${need.toLocaleString("en-IN")} you set before Prelims ${y}. The question is consistency, not capacity.`
      : ratio >= 0.7 ? `You are a little short of the ${need.toLocaleString("en-IN")} hours you set. Add an hour on weekdays, or treat ${y} as a first look and ${y + 1} as the real attempt.`
      : `At this pace you reach about ${Math.round(ratio * 100)}% of the hours you set by Prelims ${y}. Either move your target to ${y + 1} or later, or find more hours. That's normal for working candidates.`;

    $("out").innerHTML = `
    <h2>Time</h2>
    <div class="grid g3">
      <div class="card"><div class="muted">Weeks to Prelims ${y}</div><div class="big">${weeks}</div><div class="help">${T.date(P.toISOString().slice(0, 10))}${U.cycles[y] ? " (UPSC calendar)" : " (expected)"}</div></div>
      <div class="card"><div class="muted">Study hours you will have</div><div class="big">${have.toLocaleString("en-IN")}</div><div class="help">${perWeek} a week, minus 15% for bad days</div></div>
      <div class="card"><div class="muted">Against your target</div><div class="big">${Math.round(ratio * 100)}%</div><div class="bar"><i style="width:${Math.min(100, ratio * 100)}%"></i></div></div>
    </div>
    <div class="note ${verdictCls}">${verdict}</div>
    <p>If you give it ${att} attempt${att > 1 ? "s" : ""}, from today to the last final result is about <b>${years.toFixed(1)} years</b>. In CSE 2022, 61.5% of recommended candidates were in their 3rd to 5th attempt.</p>

    <h2>Money</h2>
    <div class="tablewrap"><table><tbody>
      <tr><td>Living costs (${rs(rent)} × ${Math.round(totalMonths)} months)</td><td class="num">${rs(living)}</td></tr>
      <tr><td>Coaching</td><td class="num">${rs(coach)}</td></tr>
      <tr><td>Books, test series, printing</td><td class="num">${rs(bookCost)}</td></tr>
      <tr><td>UPSC fees (₹100 Prelims + ₹200 Mains, per attempt)</td><td class="num">${rs(fees)}</td></tr>
      <tr><th>Cash you will spend</th><th class="num">${rs(cash)}</th></tr>
      <tr><td>Income you give up</td><td class="num">${rs(lost)}</td></tr>
      <tr><th>Full cost, including lost income</th><th class="num">${rs(cash + lost)}</th></tr>
    </tbody></table></div>
    <div class="note ${runway >= totalMonths ? "green" : "red"}">${runway === Infinity ? "You have no monthly costs entered." : runway >= totalMonths
      ? `Your savings or support cover about ${Math.floor(runway)} months of living and study costs, enough for the ${Math.round(totalMonths)} months you have planned${coach ? ", but check the coaching fee too" : ""}.`
      : `Your savings or support cover about ${Math.floor(runway)} months, but you have planned ${Math.round(totalMonths)}. Close the gap before you start: part-time work, preparing from home, or free material instead of paid coaching.`}</div>
    <p class="help">All money figures are your own inputs. We have not checked any coaching institute's prices.</p>`;
    $("out").scrollIntoView({behavior: "smooth", block: "start"});
  }
  document.addEventListener("DOMContentLoaded", () => {
    $("go").addEventListener("click", run);
    $("live").addEventListener("change", e => { $("rent").value = e.target.value === "city" ? 18000 : 6000; });
    $("coach").addEventListener("change", e => { $("coachamt").value = e.target.value; });
    T.sources(["notice2026", "cal2027", "result2025", "ar74", "siteprice"]);
  });
})();
