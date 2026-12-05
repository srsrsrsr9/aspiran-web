(function () {
  const U = UPSC, T = AspTools, $ = id => document.getElementById(id);
  const V = Object.fromEntries(U.vacancies[2025].byService.map(r => [r.s, r.total]));
  const S = [
    {id: "ias", name: "Indian Administrative Service (IAS)", kind: "All India Service", tags: ["state", "field", "policy"],
      work: "Runs government on the ground and makes policy: sub-divisional magistrate, then district collector or magistrate, then secretary in the state government; central ministries on deputation.",
      life: "Allotted a state cadre and spends most of the career there, with frequent transfers. Delhi on central deputation.",
      train: "Foundation Course and IAS training at LBSNAA, Mussoorie.",
      top: "Chief Secretary of a state; Cabinet Secretary at the Centre.",
      vac: V["IAS"], rule: "Indian citizens only. A serving IAS officer cannot sit the CSE again."},
    {id: "ips", name: "Indian Police Service (IPS)", kind: "All India Service", tags: ["state", "field", "uniform"],
      work: "Leads police forces: assistant superintendent, then superintendent of a district, then range and zone commands, up to state police chief. Central police organisations and agencies on deputation.",
      life: "State cadre, like the IAS. Uniformed, on call, with field postings.",
      train: "Foundation Course, then the Sardar Vallabhbhai Patel National Police Academy, Hyderabad.",
      top: "Director General of Police of a state; heads of central police organisations.",
      vac: V["IPS"], rule: "Indian citizens only. Physical standards apply. Someone already selected for IPS cannot be allotted IPS again."},
    {id: "ifs", name: "Indian Foreign Service (IFS)", kind: "Central Service, Group A", tags: ["abroad", "policy"],
      work: "India's diplomats: embassies, high commissions and consulates, and the Ministry of External Affairs in Delhi. Learns a foreign language.",
      life: "Moves between countries every few years, with spells in Delhi. Family moves too.",
      train: "Sushma Swaraj Institute of Foreign Service, New Delhi, after the Foundation Course.",
      top: "Foreign Secretary; ambassador or high commissioner.",
      vac: V["IFS"], rule: "Indian citizens only. A serving IFS officer cannot sit the CSE again."},
    {id: "irsit", name: "Indian Revenue Service (Income Tax)", kind: "Central Service, Group A", tags: ["finance", "city"],
      work: "Direct taxes under the Central Board of Direct Taxes: assessment, investigation, international taxation.",
      life: "Mostly in cities across India.",
      train: "National Academy of Direct Taxes, Nagpur.",
      top: "Chairman, Central Board of Direct Taxes.",
      vac: null, rule: ""},
    {id: "irscit", name: "Indian Revenue Service (Customs and Indirect Taxes)", kind: "Central Service, Group A", tags: ["finance", "city"],
      work: "GST, customs and narcotics control under the Central Board of Indirect Taxes and Customs, at ports, airports and commissionerates.",
      life: "Cities and ports across India.",
      train: "National Academy of Customs, Indirect Taxes and Narcotics (NACIN).",
      top: "Chairman, Central Board of Indirect Taxes and Customs.",
      vac: null, rule: ""},
    {id: "iaas", name: "Indian Audit and Accounts Service", kind: "Central Service, Group A", tags: ["finance", "city"],
      work: "Audits how governments spend public money, under the Comptroller and Auditor General of India.",
      life: "Mostly state capitals and Delhi.",
      train: "National Academy of Audit and Accounts, Shimla.",
      top: "Deputy Comptroller and Auditor General.",
      vac: null, rule: ""},
    {id: "irms", name: "Indian Railway Management Service (Traffic, Personnel, Accounts)", kind: "Central Service, Group A", tags: ["field", "city"],
      work: "Runs Indian Railways: train operations and commercial work, people management, or railway finance.",
      life: "Railway zones and divisions across India.",
      train: "Railway training institutions after the Foundation Course.",
      top: "Railway Board positions.",
      vac: null, rule: ""},
    {id: "othA", name: "Other Group A services", kind: "Central Service, Group A", tags: ["city", "finance"],
      work: "Indian Postal Service, Corporate Law Service, Civil Accounts, Defence Accounts, Defence Estates, Information Service, P&T Accounts and Finance, Railway Protection Force and Trade Service. Each runs one arm of the central government.",
      life: "Mostly cities; depends on the service.",
      train: "Each service has its own academy after the Foundation Course.",
      top: "Head of the service's department or board.",
      vac: null, rule: "RPF has physical standards, like IPS."},
    {id: "grpB", name: "Group B: DANICS, DANIPS, PONDICS, PONDIPS, AFHQ Civil Service", kind: "Group B", tags: ["state", "city"],
      work: "Civil and police administration in Delhi, Andaman and Nicobar, Lakshadweep, Dadra and Nagar Haveli and Daman and Diu, and Puducherry; or the Armed Forces Headquarters civil service.",
      life: "Delhi and the Union Territories.",
      train: "Service-specific training.",
      top: "Senior posts in the UT administrations.",
      vac: V["Group B Services"], rule: ""}
  ];
  const groupA = V["Central Services Group A"];
  const prefs = [["state", "I want to serve in one state, close to people"], ["abroad", "I want to live and work abroad"], ["uniform", "I want a uniformed, law-and-order role"], ["field", "I want field work, not a desk"], ["finance", "I like finance, tax, law or audit"], ["policy", "I want to shape policy"], ["city", "I'd rather be posted in cities"]];
  const fields = [["Kind", "kind"], ["The work", "work"], ["The life", "life"], ["Training", "train"], ["Top of the ladder", "top"], ["Vacancies, CSE 2025", "vac"], ["Special rules", "rule"]];
  const val = (s, k) => k === "vac" ? (s.vac ? s.vac : (s.kind.includes("Group A") && s.id !== "ifs" ? `Part of ${groupA} Central Group A vacancies` : "")) : (s[k] || "None beyond the usual eligibility");

  function compare() {
    const a = S.find(s => s.id === $("a").value), b = S.find(s => s.id === $("b").value);
    $("cmp").innerHTML = `<div class="tablewrap"><table class="stack"><thead><tr><th></th><th>${a.name}</th><th>${b.name}</th></tr></thead><tbody>${fields.map(([l, k]) => `<tr><th>${l}</th><td data-h="${a.name}">${val(a, k)}</td><td data-h="${b.name}">${val(b, k)}</td></tr>`).join("")}</tbody></table></div>`;
  }
  function list() {
    const on = [...document.querySelectorAll("#prefs input:checked")].map(i => i.value);
    const scored = S.map(s => ({s, n: on.filter(t => s.tags.includes(t)).length})).sort((x, y) => y.n - x.n);
    $("list").innerHTML = scored.map(({s, n}) => `<div class="card" style="${on.length && n ? "border-color:var(--chai)" : ""}"><h3>${s.name} ${on.length && n ? `<span class="pill ok">${n} of your ${on.length} match</span>` : ""}</h3>
      <p class="muted">${s.kind}${val(s, "vac") ? " · " + (s.vac ? `${s.vac} vacancies in CSE 2025` : val(s, "vac")) : ""}</p>
      <p><b>Work:</b> ${s.work}</p><p><b>Life:</b> ${s.life}</p><p><b>Training:</b> ${s.train} <b>Top:</b> ${s.top}</p>${s.rule ? `<p class="help">${s.rule}</p>` : ""}</div>`).join("");
  }
  document.addEventListener("DOMContentLoaded", () => {
    const opts = S.map(s => `<option value="${s.id}">${s.name}</option>`).join("");
    $("a").innerHTML = opts; $("b").innerHTML = opts; $("a").value = "ias"; $("b").value = "ips";
    $("a").onchange = $("b").onchange = compare; compare();
    $("prefs").innerHTML = prefs.map(([v, l]) => `<label class="check"><input type="checkbox" value="${v}">${l}</label>`).join("");
    $("prefs").addEventListener("change", list); list();
    const G = U.cadreGroups2026;
    $("cadre").innerHTML = `<thead><tr><th>Group</th><th>Cadres</th></tr></thead><tbody>${Object.entries(G).map(([g, c]) => `<tr><td>${g}</td><td>${c.join(", ")}</td></tr>`).join("")}</tbody>`;
    T.sources(["notice2026", "result2025", "cadre2026", "dopt", "iaspay", "cpc8"]);
  });
})();
