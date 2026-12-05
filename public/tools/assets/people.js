(function () {
  const T = AspTools, $ = id => document.getElementById(id);
  const W = t => ({name: "Wikipedia: " + t.replace(/_/g, " "), url: "https://en.wikipedia.org/wiki/" + t});
  const P = [
    {n: "S. Jaishankar", svc: "IFS", grp: "cabinet", batch: "Joined the Indian Foreign Service in 1977",
      facts: ["Ambassador to the Czech Republic (2000 to 2004), High Commissioner to Singapore (2007 to 2009), Ambassador to China (2009 to 2013) and to the United States (2013 to 2015).", "Foreign Secretary, January 2015 to January 2018.", "Minister of External Affairs since May 2019; member of the Rajya Sabha from Gujarat.", "Padma Shri, 2019. Author of The India Way (2020) and Why Bharat Matters (2024).", "Studied chemistry at St Stephen's College, Delhi, then political science and international relations (MA, MPhil, PhD) at JNU."],
      lesson: "Four decades in one field, foreign policy, from junior diplomat to the minister for it.", src: [W("S._Jaishankar")]},
    {n: "Ashwini Vaishnaw", svc: "IAS", grp: "cabinet", batch: "Joined the IAS in 1994 with an all-India rank of 27, Odisha cadre",
      facts: ["District collector of Balasore and Cuttack in Odisha.", "Deputy Secretary in the Prime Minister's Office from 2003 and private secretary to Atal Bihari Vajpayee from 2004.", "Later worked in the private sector and as an entrepreneur.", "Member of the Rajya Sabha from Odisha since 2019. Minister of Railways and of Electronics and IT since July 2021, and of Information and Broadcasting since June 2024.", "M.Tech from IIT Kanpur and an MBA from Wharton."],
      lesson: "District administration first, then the PMO, then business, then a ministry.", src: [W("Ashwini_Vaishnaw"), {name: "IIT Kanpur alumni profile", url: "https://iitk.ac.in/dora/profile/Mr-Ashwini-Vaishnaw"}]},
    {n: "Hardeep Singh Puri", svc: "IFS", grp: "cabinet", batch: "1974 batch, Indian Foreign Service",
      facts: ["India's Permanent Representative to the United Nations, 2009 to 2013.", "Chaired the UN Security Council's Counter-Terrorism Committee, 2011 to 2013.", "Joined the BJP in 2014; member of the Rajya Sabha from Uttar Pradesh since 2020.", "Minister of Petroleum and Natural Gas since 2021."],
      lesson: "Multilateral diplomacy at the UN, then a domestic ministry.", src: [W("Hardeep_Singh_Puri")]},
    {n: "R. K. Singh", svc: "IAS", grp: "cabinet", batch: "Joined the IPS in 1974 and the IAS in 1975",
      facts: ["Union Home Secretary, 2011 to 2013.", "Member of Parliament for Arrah, Bihar, 2014 to 2024.", "Minister of Power from 2017 (Cabinet rank from 2021)."],
      lesson: "Joined the IPS, then the IAS a year later, and later became Union Home Secretary.", src: [W("R._K._Singh")]},
    {n: "Yashwant Sinha", svc: "IAS", grp: "cabinet", batch: "Retired IAS officer",
      facts: ["Minister of Finance, 1990 to 1991 and 1998 to 2002.", "Minister of External Affairs, 2002 to 2004.", "Opposition candidate for President of India in 2022."],
      lesson: "An administrator who went on to hold two of the biggest portfolios.", src: [W("Yashwant_Sinha")]},
    {n: "Meira Kumar", svc: "IFS", grp: "cabinet", batch: "Joined the Indian Foreign Service in 1973",
      facts: ["Served in the Embassy of India in Spain and the High Commission in the United Kingdom.", "Left for politics in 1985.", "Minister of Social Justice and Empowerment, 2004 to 2009.", "First woman Speaker of the Lok Sabha, 2009 to 2014."],
      lesson: "About a decade as a diplomat before a long career in Parliament.", src: [W("Meira_Kumar")]},
    {n: "Arvind Kejriwal", svc: "IRS", grp: "cabinet", batch: "Indian Revenue Service officer before entering public life",
      facts: ["Ramon Magsaysay Award, 2006, for the Parivartan movement's use of the Right to Information law.", "Left government service in 2006.", "Chief Minister of Delhi (2013 to 2014 and 2015 to 2024).", "Trained as a mechanical engineer."],
      lesson: "Moved from tax administration to RTI campaigning, then to electoral politics.", src: [W("Arvind_Kejriwal")]},
    {n: "T. N. Seshan", svc: "IAS", grp: "reform", batch: "IAS officer, Tamil Nadu (then Madras); earlier a physics lecturer",
      facts: ["18th Cabinet Secretary of India, 1989.", "10th Chief Election Commissioner, 1990 to 1996, known for his electoral reforms.", "Ramon Magsaysay Award for government service, 1996.", "Died in 2019."],
      lesson: "Held the top civil service post, then led the Election Commission.", src: [W("T._N._Seshan")]},
    {n: "Anna Rajam Malhotra", svc: "IAS", grp: "reform", batch: "1951 batch: India's first woman IAS officer",
      facts: ["First woman sub-collector, in Tirupattur in Madras State.", "First woman to serve as a Secretary to the Government of India.", "Chaired the Nhava Sheva Port Trust, where India's first computerised port was built.", "Padma Bhushan, 1989. Died in 2018."],
      lesson: "Opened the door for every woman who has joined the service since.", src: [W("Anna_Rajam_Malhotra")]},
    {n: "Kiran Bedi", svc: "IPS", grp: "reform", batch: "Joined in 1972: India's first woman IPS officer",
      facts: ["As Inspector General of Delhi Prisons (1993 to 1995), led reforms at Tihar Jail.", "Ramon Magsaysay Award, 1994.", "First Indian and first woman to head United Nations Police, as Police Adviser, from 2003.", "Lieutenant Governor of Puducherry, 2016 to 2021."],
      lesson: "Prison reform, international policing and a constitutional post, from one IPS career.", src: [W("Kiran_Bedi")]},
    {n: "Nirupama Rao", svc: "IFS", grp: "reform", batch: "1973 batch, Indian Foreign Service",
      facts: ["Foreign Secretary, 2009 to 2011, the second woman to hold the post.", "Ambassador to the United States and China, and High Commissioner to Sri Lanka.", "The Ministry of External Affairs' first woman spokesperson."],
      lesson: "The top diplomatic posts, held one after another.", src: [W("Nirupama_Rao")]},
    {n: "Ajit Doval", svc: "IPS", grp: "today", batch: "Cleared the UPSC exam in 1968; IPS, Kerala cadre",
      facts: ["Career intelligence officer for over 33 years; Director of the Intelligence Bureau, 2004 to 2005.", "National Security Advisor since 2014, the longest-serving in the post, now in his third term, with Cabinet rank."],
      lesson: "Police service as a route into intelligence and national security.", src: [W("Ajit_Doval")]},
    {n: "T. V. Somanathan", svc: "IAS", grp: "today", batch: "1987 batch IAS, Tamil Nadu cadre",
      facts: ["Cabinet Secretary since August 2024, the head of the civil service.", "Given a one-year extension beyond 30 August 2026."],
      lesson: "The Cabinet Secretary coordinates all the ministries: the top of the IAS ladder.", src: [{name: "ThePrint, Aug 2026: extensions for Cabinet Secretary and Home Secretary", url: "https://theprint.in/india/govt-grants-1-year-extensions-to-cabinet-secretary-somanathan-home-secretary-govind-mohan/3006143/"}, W("T._V._Somanathan")]}
  ];
  const tabs = [["all", "All"], ["cabinet", "From service to ministry"], ["reform", "Officers who changed institutions"], ["today", "Running the system today"], ["IAS", "IAS"], ["IPS", "IPS"], ["IFS", "IFS"], ["IRS", "IRS"]];
  function show(f) {
    document.querySelectorAll("#tabs button").forEach(b => b.setAttribute("aria-pressed", b.dataset.f === f));
    const list = P.filter(p => f === "all" || p.grp === f || p.svc === f);
    $("grid").innerHTML = list.map(p => `<article class="card"><span class="pill ok">${p.svc}</span><h3 style="margin-top:6px">${p.n}</h3><p class="muted">${p.batch}</p>
      <ul>${p.facts.map(x => `<li>${x}</li>`).join("")}</ul><p><b>For an aspirant:</b> ${p.lesson}</p>
      <p class="help">Source: ${p.src.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join(", ")}</p></article>`).join("");
  }
  document.addEventListener("DOMContentLoaded", () => {
    $("tabs").innerHTML = tabs.map(([f, l]) => `<button type="button" data-f="${f}">${l}</button>`).join("");
    $("tabs").addEventListener("click", e => { if (e.target.dataset.f) show(e.target.dataset.f); });
    show("all");
    const all = []; P.forEach(p => p.src.forEach(s => { if (!all.find(x => x.url === s.url)) all.push(s); }));
    T.sources([], all);
  });
})();
