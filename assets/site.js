{
const S = window.SITE, IND = window.INDUSTRIES, CASES = window.CASES;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = (s, r = document) => r.querySelector(s);
const indOf = id => IND.find(i => i.id === id) || { label: id };
const inInd = id => CASES.filter(c => c.industry === id);
/* split a list into consecutive sub-groups by c.group (one unnamed group when none is set) */
const groups = list => list.reduce((acc, c) => { const g = c.group || ""; if (!acc.length || acc[acc.length - 1][0] !== g) acc.push([g, []]); acc[acc.length - 1][1].push(c); return acc; }, []);
const page = document.body.dataset.page;

const bookHref = S.booking || `mailto:${S.email}?subject=${encodeURIComponent("Free AI workflow audit")}`;
const waHref = S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent("Hi, I'd like to talk about an AI system for my business.")}` : "";
const ext = S.booking ? ' target="_blank" rel="noopener"' : "";

const LOGO = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#c8692b"/><path d="M18.5 4 8 18h7l-2 10 11-15h-7.2z" fill="#fff"/></svg>`;

/* ---------- header & footer ---------- */
const nav = [["index.html#industries", "Industries"], ["case-studies.html", "Case studies"], ["index.html#approach", "How we work"], ["index.html#faq", "FAQ"]];
$("#site-top").outerHTML = `<header class="top"><div class="wrap">
  <a class="brand" href="index.html">${LOGO}<span>${esc(S.name)}</span></a>
  <button class="menu-btn" aria-label="Open menu" aria-expanded="false" id="menuBtn">☰</button>
  <nav class="nav" id="nav">${nav.map(([h, t]) => `<a href="${h}"${page === "cases" && t === "Case studies" ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  <a class="btn primary small" href="${bookHref}"${ext}>Book a free audit</a>
</div></header>`;
$("#menuBtn").addEventListener("click", e => {
  const open = $("#nav").classList.toggle("open");
  e.currentTarget.setAttribute("aria-expanded", open);
});
$("#nav").addEventListener("click", e => { if (e.target.closest("a")) $("#nav").classList.remove("open"); });

$("#site-foot").outerHTML = `<footer class="foot"><div class="wrap">
  <div><a class="brand" href="index.html">${LOGO}<span>${esc(S.name)}</span></a>
    <p>AI systems built by operators, for Indian hospitals, manufacturers, contractors and traders.</p></div>
  <div><h4>Industries</h4>${IND.map(i => `<a href="case-studies.html#${i.id}">${esc(i.label)}</a>`).join("")}</div>
  <div><h4>Contact</h4><a href="mailto:${esc(S.email)}">${esc(S.email)}</a>${waHref ? `<a href="${waHref}" target="_blank" rel="noopener">WhatsApp</a>` : ""}<a>${esc(S.city)}</a></div>
  <div class="legal">© ${new Date().getFullYear()} ${esc(S.name)} ${S.domain ? "· " + esc(S.domain) + " " : ""}· Client names are withheld; case studies describe systems we built.</div>
</div></footer>`;

/* shared CTA buttons */
document.querySelectorAll("[data-book]").forEach(a => { a.href = bookHref; if (S.booking) { a.target = "_blank"; a.rel = "noopener"; } });
document.querySelectorAll("[data-wa]").forEach(a => { if (waHref) { a.href = waHref; a.target = "_blank"; a.rel = "noopener"; } else a.remove(); });
document.querySelectorAll("[data-email]").forEach(el => { el.textContent = S.email; if (el.tagName === "A") el.href = "mailto:" + S.email; });
document.querySelectorAll("[data-count]").forEach(el => { el.textContent = el.dataset.count === "ind" ? IND.length : CASES.length; });

const screen = c => c.mock ? `<div class="screen" aria-label="Illustrative screen of ${esc(c.product)}">
  <div class="bar"><i></i><i></i><i></i><b>${esc(c.mock.title)}</b></div>
  ${c.mock.rows.map(([a, b, s]) => `<div class="row ${esc(s)}"><span>${esc(a)}</span><em>${esc(b)}</em></div>`).join("")}
  <p class="screen-note">Illustrative screen with sample data</p></div>` : "";

const card = c => `<a class="card cs-card" href="case-study.html#${esc(c.slug)}">
  <span class="clabel">${esc(c.product)}</span>
  <h3>${esc(c.title)}</h3>
  <p>${esc(c.short || c.summary)}</p>
  <span class="who">Built for ${esc(c.client.charAt(0).toLowerCase() + c.client.slice(1))}</span>
  <span class="more">Read case study →</span></a>`;

/* ---------- home ---------- */
if (page === "home") {
  /* switchboard animation */
  const flows = [
    [1, 2, 0, "Tender PDF", "Eligibility read against your company record", "GO or NO-GO, with the failing clause named"],
    [2, 1, 1, "Excel rate list and copper price", "IEC calculations and bill of materials in code", "Priced quotation, ready to approve"],
    [3, 2, 2, "X-ray image from the line", "Local vision model and explanation", "Defect rejected and the reason logged"],
    [4, 0, 3, "Plot details and drawings", "Checked against local bylaws in the knowledge base", "Compliance report and DXF floor plan"],
    [0, 2, 4, "WhatsApp updates from staff", "Computed figures, then AI explanation", "Owner's evening report"]
  ];
  const ins = [...document.querySelectorAll("#ins .node")], cores = [...document.querySelectorAll("#core .node")], outs = [...document.querySelectorAll("#outs .node")];
  const board = $("#board"), pauseBtn = $("#pause");
  let k = 0, timer = null;
  const show = () => {
    const [a, b, c, t1, t2, t3] = flows[k];
    [...ins, ...cores, ...outs].forEach(n => n.classList.remove("on"));
    ins[a].classList.add("on"); cores[b].classList.add("on"); outs[c].classList.add("on");
    $("#capIn").textContent = t1; $("#capMid").textContent = t2; $("#capOut").textContent = t3;
    k = (k + 1) % flows.length;
  };
  const play = () => { clearInterval(timer); timer = setInterval(show, 3200); board.classList.remove("paused"); pauseBtn.textContent = "Pause motion"; pauseBtn.setAttribute("aria-pressed", "false"); };
  const stop = () => { clearInterval(timer); timer = null; board.classList.add("paused"); pauseBtn.textContent = "Play motion"; pauseBtn.setAttribute("aria-pressed", "true"); };
  show();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) stop(); else play();
  pauseBtn.addEventListener("click", () => timer ? stop() : play());

  /* industries: one block per industry, products listed like a table */
  $("#indJump").innerHTML = IND.map(i => `<a href="#ind-${i.id}">${esc(i.label)} <span>${inInd(i.id).length}</span></a>`).join("");
  $("#indList").innerHTML = IND.map(i => {
    const list = inInd(i.id), f = list.find(c => c.mock);
    return `<section class="ind" id="ind-${i.id}">
      <div class="ind-head"><h3>${esc(i.label)}</h3><p class="muted">${esc(i.blurb)}</p>
        ${f ? screen(f) : ""}
        ${i.site ? `<a class="link" href="${esc(i.site)}" target="_blank" rel="noopener">${esc(i.siteLabel || i.site)} ↗</a>` : ""}
        <a class="link" href="case-studies.html#${i.id}">${list.length} ${esc(i.label.toLowerCase())} case ${list.length === 1 ? "study" : "studies"} →</a></div>
      <div class="ind-rows">${groups(list).map(([g, items]) => `${g ? `<h4 class="rgroup">${esc(g)}</h4>` : ""}${items.map(c => `<a class="prow" href="case-study.html#${esc(c.slug)}">
        <b>${esc(c.product)}</b><p>${esc(c.short)}</p><span class="more">Case study →</span>
        ${c.editions ? `<div class="pills">${c.editions.map(e => `<span class="pill">${esc(e)}</span>`).join("")}</div>` : ""}</a>`).join("")}`).join("")}</div>
    </section>`;
  }).join("");
}

/* ---------- case study list, grouped by industry ---------- */
if (page === "cases") {
  $("#csIntro").textContent = `${CASES.length} systems across ${IND.length} industries, designed and built by our team. Client names are withheld.`;
  $("#csJump").innerHTML = IND.map(i => `<a href="#${i.id}">${esc(i.label)} <span>${inInd(i.id).length}</span></a>`).join("");
  $("#csGroups").innerHTML = IND.map(i => `<section class="cs-group" id="${i.id}">
    <div class="sec-head" style="margin-bottom:24px"><div><h2>${esc(i.label)}</h2><p class="muted" style="margin-top:8px">${esc(i.blurb)}</p></div></div>
    ${groups(inInd(i.id)).map(([g, items]) => `${g ? `<h3 class="rgroup" style="margin:8px 0 14px">${esc(g)}</h3>` : ""}<div class="grid g3" style="margin-bottom:22px">${items.map(card).join("")}</div>`).join("")}</section>`).join("");
  const go = () => { const t = location.hash && document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); };
  go(); addEventListener("load", go);
}

/* ---------- case study detail ---------- */
if (page === "case") {
  const render = () => {
    const c = CASES.find(x => x.slug === location.hash.slice(1));
    const root = $("#cs");
    if (!c) {
      root.innerHTML = `<section class="band"><div class="wrap empty"><h1>Case study not found</h1><p class="lead" style="margin:18px auto">It may have moved. Browse every case study instead.</p><a class="btn primary" href="case-studies.html">All case studies</a></div></section>`;
      return;
    }
    document.title = `${c.product}: case study | ${S.name}`;
    const ind = indOf(c.industry);
    const related = CASES.filter(x => x.industry === c.industry && x !== c).slice(0, 3);
    root.innerHTML = `
    <section class="hero cs-hero"><div class="wrap">
      <div><p class="crumb"><a href="case-studies.html">Case studies</a> / <a href="case-studies.html#${esc(ind.id)}">${esc(ind.label)}</a></p>
        <span class="kicker">${esc(c.product)}</span>
        <h1 style="font-size:clamp(32px,4.4vw,52px)">${esc(c.title)}</h1>
        <p class="lead">${esc(c.summary)}</p></div>
      <div class="facts">
        <div><span>Industry</span><b>${esc(ind.label)}</b></div>
        <div><span>Built for</span><b>${esc(c.client)}</b></div>
        ${c.site ? `<div><span>Product site</span><b><a href="${esc(c.site)}" target="_blank" rel="noopener" style="color:#f0a06b">${esc(c.site.replace(/^https?:\/\//, ""))} ↗</a></b></div>` : ""}
        <div><span>Built with</span><div class="pills" style="margin-top:6px">${c.stack.map(s => `<span class="pill">${esc(s)}</span>`).join("")}</div></div>
      </div></div></section>
    <section class="band"><div class="wrap cs-body">
      <div>
        <section><span class="kicker">The challenge</span><h2>What was getting in the way</h2><p>${esc(c.challenge)}</p></section>
        <section><span class="kicker">The solution</span><h2>What we built</h2><p>${esc(c.solution)}</p></section>
        <section><span class="kicker">How it works</span><h2>Three steps for the team</h2><div class="flow">${c.steps.map(s => `<div><span>${esc(s)}</span></div>`).join("")}</div></section>
        <section><span class="kicker">Key features</span><h2>What's inside</h2><ul class="ticks">${c.features.map(f => `<li><span>${esc(f)}</span></li>`).join("")}</ul></section>
      </div>
      <aside class="side">
        <div class="results"><span class="kicker">The outcome</span><h3 style="margin-bottom:14px">What changed</h3><ul class="ticks">${c.results.map(r => `<li><span>${esc(r)}</span></li>`).join("")}</ul></div>
        ${screen(c)}
        <div class="card"><h3>Want something like this?</h3><p>Tell us how the work happens today. We'll show you what to automate first.</p><a class="btn primary" href="${bookHref}"${ext}>Book a free audit</a></div>
      </aside></div></section>
    ${related.length ? `<section class="band paper"><div class="wrap"><div class="sec-head"><h2>More ${esc(ind.label.toLowerCase())} work</h2><a class="link" href="case-studies.html">All case studies →</a></div><div class="grid g3">${related.map(card).join("")}</div></div></section>` : ""}`;
    scrollTo(0, 0);
  };
  addEventListener("hashchange", render); render();
}
}
