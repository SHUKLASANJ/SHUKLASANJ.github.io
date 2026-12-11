/* =========================================================
   site.js — shared by all pages. The publication list is right below (EDIT HERE).
   ========================================================= */
/* =========================================================
   PUBLICATIONS — EDIT HERE
   theme: "quantum" | "neutron" | "gravity" | "multiphase"
   Leave arxiv / doi as "" if not available.
   note: optional short label, e.g. "Preprint" or "In New Scientist".
   ========================================================= */
const ME = "S. Shukla";   // your name in author lists (shown in bold)

const PUBLICATIONS = [
  { year: 2026, theme: "multiphase", note: "Preprint",
    title: "Self-similar breakup of a liquid ligament with a solid particle",
    authors: "S. Shukla, F. Toschi",
    venue: "arXiv preprint", arxiv: "2605.19774", doi: "" },

  { year: 2026, theme: "gravity",
    title: "Vortex retention mediated turbulent transitions in self-gravitating bosonic and axionic condensates",
    authors: "A. Sivakumar, S. Shukla, R. Pandit, P. K. Mishra, P. Muruganandam",
    venue: "Physical Review D 113, 123516", arxiv: "", doi: "10.1103/PhysRevD.113.123516" },

  { year: 2026, theme: "gravity",
    title: "Self-gravitating superfluids: the Gross–Pitaevskii–Poisson framework",
    authors: "S. Shukla, M. E. Brachet, R. Pandit",
    venue: "Philosophical Transactions of the Royal Society A", arxiv: "", doi: "" },

  { year: 2025, theme: "gravity",
    title: "Turbulence and large-scale structures in self-gravitating superfluids",
    authors: "S. Shukla",
    venue: "Physical Review Fluids 10, 114601", arxiv: "2502.20006", doi: "10.1103/PhysRevFluids.10.114601" },

  { year: 2025, theme: "neutron", note: "Preprint",
    title: "Dynamics of superfluid-superconducting magnetars: magnetic field evolution and gravitational waves",
    authors: "S. Shukla, R. Pandit",
    venue: "arXiv preprint", arxiv: "2503.12064", doi: "" },

  { year: 2025, theme: "quantum",
    title: "Capture and release of quantum vortices using mechanical devices in low-temperature superfluids",
    authors: "S. Shukla, G. Krstulovic, R. Pandit",
    venue: "Physical Review B 111, L100504", arxiv: "2410.06650", doi: "10.1103/PhysRevB.111.L100504" },

  { year: 2024, theme: "neutron", note: "In New Scientist",
    title: "Neutron-superfluid vortices and proton-superconductor flux tubes: development of a minimal model for pulsar glitches",
    authors: "S. Shukla, M. E. Brachet, R. Pandit",
    venue: "Physical Review D 110, 083002", arxiv: "2405.12127", doi: "10.1103/PhysRevD.110.083002" },

  { year: 2024, theme: "gravity",
    title: "Gravity- and temperature-driven phase transitions in a model for collapsed axionic condensates",
    authors: "S. Shukla, A. K. Verma, M. E. Brachet, R. Pandit",
    venue: "Physical Review D 109, 063009", arxiv: "2311.01769", doi: "10.1103/PhysRevD.109.063009" },

  { year: 2023, theme: "quantum",
    title: "Statistical properties of superfluid turbulence in ⁴He from the Hall–Vinen–Bekharevich–Khalatnikov model",
    authors: "A. K. Verma, S. Shukla, V. Shukla, A. Basu, R. Pandit",
    venue: "Physical Review E 108, 045103", arxiv: "1905.01507", doi: "10.1103/PhysRevE.108.045103" },

  { year: 2023, theme: "quantum",
    title: "Inertial particles in superfluid turbulence: coflow and counterflow",
    authors: "S. Shukla, A. K. Verma, V. Shukla, A. Bhatnagar, R. Pandit",
    venue: "Physics of Fluids 35 (1)", arxiv: "2110.09801", doi: "" },
];

/* ---------- draw the publication list ---------- */
(function(){
  const box = document.getElementById("pubContainer");
  if (!box) return;                                   // page without a publication list
  const LIMIT = parseInt(box.dataset.limit || "0");   // home page shows only the newest few
  const esc = s => s.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

  function render(filter){
    let list = PUBLICATIONS.filter(p => filter === "all" || p.theme === filter);
    if (LIMIT) list = list.slice(0, LIMIT);
    const years = [...new Set(list.map(p => p.year))].sort((a,b) => b - a);
    box.innerHTML = years.map(y => `
      <div class="pub-year">
        <h3>${y}</h3>
        <ol class="pubs">
          ${list.filter(p => p.year === y).map(p => {
            const links = [];
            if (p.doi)   links.push(`<a href="https://doi.org/${p.doi}" target="_blank" rel="noopener">journal</a>`);
            if (p.arxiv) links.push(`<a href="https://arxiv.org/abs/${p.arxiv}" target="_blank" rel="noopener">arXiv</a>`);
            return `
              <li>
                <div class="pub-title">${esc(p.title)}</div>
                <div class="pub-authors">${esc(p.authors).replace(ME, `<b>${ME}</b>`)}</div>
                <div class="pub-meta"><i>${esc(p.venue)}</i>${links.length ? " · " + links.join(" · ") : ""}${p.note ? `<span class="note">${esc(p.note)}</span>` : ""}</div>
              </li>`;
          }).join("")}
        </ol>
      </div>`).join("");
  }
  render("all");

  const filters = document.getElementById("pubFilters");
  if (filters) filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    document.querySelectorAll("#pubFilters button").forEach(x => x.classList.toggle("on", x === b));
    render(b.dataset.filter);
  });
})();

/* ---------- menu on phones ---------- */
(function(){
  const links = document.getElementById("navLinks");
  document.getElementById("navToggle").addEventListener("click", () => links.classList.toggle("open"));
  links.addEventListener("click", e => { if (e.target.tagName === "A") links.classList.remove("open"); });

})();

/* ---------- first screen: switch between the two movies every few seconds ---------- */
(function(){
  const sim = document.querySelector('.sim[data-active]'); if (!sim) return;
  const slides = [...sim.querySelectorAll('.slide')], cap = sim.querySelector('.cap-text');
  const SECONDS = 8;                       // time each movie stays on screen
  let i = 0;
  setInterval(() => {
    i = (i + 1) % slides.length;
    sim.dataset.active = i;
    sim.href = slides[i].dataset.link;
    cap.classList.add('fade');
    setTimeout(() => { cap.textContent = slides[i].dataset.cap; cap.classList.remove('fade'); }, 500);
  }, SECONDS * 1000);
})();

/* ---------- fade sections in while scrolling ---------- */
(function(){
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
  }, {threshold: .1});
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
})();

/* ---------- visitor counter (home page footer) ----------
   Shows the total number of visits to the whole site, counted by GoatCounter.
   Change GOAT if your GoatCounter code is different. Hidden until GoatCounter answers. */
(function(){
  const GOAT = "shuklasanj";
  const el = document.getElementById("visits");
  if (!el) return;
  fetch("https://" + GOAT + ".goatcounter.com/counter/TOTAL.json")
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => { el.textContent = d.count + " visits"; el.hidden = false; })
    .catch(() => {});
})();
