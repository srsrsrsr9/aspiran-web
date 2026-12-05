(function () {
  const U = UPSC, T = AspTools, $ = id => document.getElementById(id);
  const catName = {GEN: "General", EWS: "EWS", OBC: "OBC", SC: "SC", ST: "ST"};

  function ageOn(dob, y) { // completed years on 1 Aug of year y
    const d = new Date(dob + "T00:00:00"), ref = new Date(y + "-08-01T00:00:00");
    let a = ref.getFullYear() - d.getFullYear();
    if (ref.getMonth() < d.getMonth() || (ref.getMonth() === d.getMonth() && ref.getDate() < d.getDate())) a--;
    return a;
  }

  function run() {
    const dob = $("dob").value; if (!dob) return;
    const cat = $("cat").value, pw = $("pwbd").value === "yes", esm = +$("esm").value;
    const used = Math.max(0, parseInt($("used").value || "0", 10));
    const deg = $("deg").value, nat = $("nat").value, svc = $("svc").value;
    const relax = U.age.relax[cat] + Math.max(pw ? U.age.pwbd : 0, esm);
    const maxAge = U.age.max + relax; // must NOT have attained this on 1 Aug
    let limit = pw ? ((cat === "SC" || cat === "ST") ? Infinity : U.attempts.pwbdGenEwsObc) : U.attempts[cat];
    const left = limit === Infinity ? Infinity : Math.max(0, limit - used);

    const blockers = [], notes = [];
    if (nat === "other") blockers.push("Only citizens of India (and, for services other than IAS, IFS and IPS, the specific groups in the notice) can apply.");
    if (nat === "nb") notes.push("You can sit the exam, but not for IAS, IFS or IPS, which need Indian citizenship. You also need a certificate of eligibility from the Government of India before any offer of appointment.");
    if (deg === "none") blockers.push("You need a graduate degree (any subject) from a recognised university, or an equivalent qualification.");
    if (deg === "final") notes.push("Final-year students can apply. You must show proof of passing your degree if you qualify for the interview.");
    if (svc === "iasifs") blockers.push("A serving member of the IAS or IFS cannot sit the CSE again.");
    if (svc === "ips") notes.push("You can sit again, but you cannot be allotted IPS a second time.");
    if (svc === "grpA") notes.push("If your service came from CSE 2025 or earlier, the CSE 2026 rules give a one-time chance to sit CSE 2026 or 2027 without resigning. After that you must resign to sit again. Read para 3(V) of the notice carefully.");
    if (cat === "OBC") notes.push("OBC relaxation needs a valid non-creamy layer certificate. If you are in the creamy layer, you are treated as General.");
    if (cat === "EWS") notes.push("EWS gets reservation in posts but no extra age or attempts. You need a valid Income and Asset Certificate for the right financial year.");
    if (left === 0) blockers.push(`You have used all ${limit} attempts allowed for your category.`);

    const thisYear = new Date().getFullYear();
    const start = Math.max(2027, thisYear + (new Date().getMonth() >= 5 ? 1 : 0));
    const rows = []; let possible = 0, first = null, last = null;
    for (let y = start; y < start + 25; y++) {
      const a = ageOn(dob, y);
      let st;
      if (a < U.age.min) st = "too young";
      else if (a >= maxAge) st = "over age";
      else st = "ok";
      if (st === "ok") { if (!first) first = y; last = y; }
      rows.push({y, a, st});
      if (a >= maxAge + 1) break;
    }
    const okYears = rows.filter(r => r.st === "ok");
    possible = left === Infinity ? okYears.length : Math.min(left, okYears.length);
    if (deg === "early" && first) notes.push("You need to be in the final year of your degree (or done) in the year you apply. So your first realistic year may be later than the first year shown.");

    const eligibleNow = !blockers.length && okYears.length > 0;
    let verdict;
    if (blockers.length) verdict = `<p class="big" style="color:var(--wrong)">Not eligible right now</p><ul>${blockers.map(b => `<li>${b}</li>`).join("")}</ul>`;
    else if (!okYears.length) verdict = `<p class="big" style="color:var(--wrong)">Over the age limit</p><p>Your upper age limit is ${maxAge - 1} years on 1 August (${U.age.max} plus ${relax} years of relaxation). On 1 August ${start} you will be ${ageOn(dob, start)}.</p>`;
    else {
      const lastY = left === Infinity ? last : okYears[Math.min(left, okYears.length) - 1].y;
      verdict = `<p class="big" style="color:var(--leaf)">Yes, you can sit CSE ${first}</p>
      <p>You can sit <b>${possible === 1 ? "1 more time" : possible + " more times"}</b>. If you sit every year from ${first}, your last chance is <b>CSE ${lastY}</b>${left !== Infinity && left < okYears.length ? " (you run out of attempts before you run out of age)" : left !== Infinity ? " (you run out of age before attempts)" : " (no attempt limit for you; age is the only limit)"}.</p>`;
    }

    const relaxTxt = relax ? `${U.age.max} + ${relax} years relaxation = under ${maxAge}` : `under ${maxAge}`;
    $("out").innerHTML = `<div class="card">${verdict}
      <div class="grid g3" style="margin-top:10px">
        <div><div class="muted">Your age limit on 1 Aug</div><b>21 to ${relaxTxt}</b></div>
        <div><div class="muted">Attempts allowed</div><b>${T.fmt(limit)}</b></div>
        <div><div class="muted">Attempts left</div><b>${T.fmt(left)}</b></div>
      </div></div>
      ${notes.length ? `<div class="note">${notes.map(n => `<p style="margin:.3em 0">${n}</p>`).join("")}</div>` : ""}
      ${eligibleNow ? `<h2>Year by year</h2><div class="tablewrap"><table><thead><tr><th>Exam year</th><th>Prelims</th><th class="num">Your age on 1 Aug</th><th>Age rule</th></tr></thead><tbody>
      ${rows.map(r => `<tr><td>CSE ${r.y}</td><td>${U.cycles[r.y] ? T.date(U.cycles[r.y].prelims) : "late May (expected)"}</td><td class="num">${r.a}</td><td><span class="pill ${r.st === "ok" ? "ok" : "no"}">${r.st === "ok" ? "Eligible" : r.st === "too young" ? "Too young" : "Over age"}</span></td></tr>`).join("")}
      </tbody></table></div>
      <p class="help">Only the CSE 2027 date is official (UPSC calendar). Later years are UPSC's usual pattern. Ages assume the rules in the CSE 2026 notice stay the same.</p>` : ""}`;
    $("out").scrollIntoView({behavior: "smooth", block: "start"});
  }
  document.addEventListener("DOMContentLoaded", () => {
    $("go").addEventListener("click", run);
    T.sources(["notice2026", "cal2027", "pib2019"]);
  });
})();
