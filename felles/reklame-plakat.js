/* ==========================================================
   REKLAMEPLAKAT – tegner en reklameplakat av valgene (brukes av reklame.html og reklamebyraa.html).
   window.PLAKAT.html(p, opts)   p = { palett, font, bilde, logo, a, i, d, act, slagord, kanal, merket }
   opts.aida = true viser A/I/D/A-merker ved delene. opts.tom = true viser plasseholdere for tomme deler.
   Fargene på plakaten er faste (de er en del av reklamen), uavhengig av lys/mørk modus.
   Skriftene lastes fra Google Fonts i spillfila: Anton, Caveat, Playfair Display, Bangers, Nunito.
   ========================================================== */
window.PLAKAT = (function () {
  const PALETTER = [
    { id: "sporty", navn: "Knallrødt og gult", bg: "#e53935", ink: "#ffffff", acc: "#ffd600", accInk: "#1a1a1a", sier: "fart, energi, sport" },
    { id: "neon", navn: "Neon i mørket", bg: "#14121f", ink: "#f2f2ff", acc: "#39ff88", accInk: "#0b0b14", sier: "gaming, natt, spenning" },
    { id: "rolig", navn: "Rolig blått", bg: "#e6f0fa", ink: "#0d3b66", acc: "#1e6fd9", accInk: "#ffffff", sier: "ro, trygghet, tillit" },
    { id: "varm", navn: "Varmt brunt og gult", bg: "#fbeedd", ink: "#5a3825", acc: "#d9822b", accInk: "#ffffff", sier: "kos, hjemmelaget, varme" },
    { id: "luksus", navn: "Svart og gull", bg: "#111111", ink: "#f4e7c1", acc: "#d4af37", accInk: "#111111", sier: "luksus, status, eksklusivt" },
    { id: "natur", navn: "Grønt og naturlig", bg: "#e7f4df", ink: "#24502b", acc: "#3f9b4a", accInk: "#ffffff", sier: "natur, sunt, ekte" },
    { id: "pastell", navn: "Søte pastellfarger", bg: "#fde4ef", ink: "#6a2c70", acc: "#f48fb1", accInk: "#3a0d3f", sier: "søtt, mykt, lekent" },
    { id: "ren", navn: "Hvitt og friskt", bg: "#ffffff", ink: "#0b4f6c", acc: "#00a6c8", accInk: "#ffffff", sier: "rent, friskt, sunt" },
  ];
  const FONTER = [
    { id: "fet", navn: "Fet og kraftig", ff: "'Anton',Impact,'Arial Black',sans-serif", sier: "kraft, fart, sport", stor: true },
    { id: "hand", navn: "Håndskrift", ff: "'Caveat','Segoe Print','Comic Sans MS',cursive", sier: "hjemmelaget, personlig", skala: 1.25 },
    { id: "elegant", navn: "Elegant", ff: "'Playfair Display',Georgia,serif", sier: "luksus, klassisk" },
    { id: "tegneserie", navn: "Tegneserie", ff: "'Bangers','Comic Sans MS',cursive", sier: "moro, humor, spill", stor: true },
    { id: "rund", navn: "Rund og vennlig", ff: "'Nunito','Segoe UI',sans-serif", sier: "vennlig, trygt, for alle" },
  ];
  const P = id => PALETTER.find(x => x.id === id);
  const F = id => FONTER.find(x => x.id === id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const css = `
.rp{--rp-bg:#f3f3f3;--rp-ink:#333;--rp-acc:#888;--rp-acc-ink:#fff;--rp-ff:system-ui,sans-serif;--rp-sk:1;
  position:relative;container-type:inline-size;width:100%;max-width:420px;margin:0 auto;aspect-ratio:3/4;border-radius:16px;overflow:hidden;
  background:var(--rp-bg);color:var(--rp-ink);font-family:var(--rp-ff);display:flex;flex-direction:column;align-items:center;
  text-align:center;padding:5cqw 6cqw 4cqw;gap:2.2cqw;box-shadow:0 10px 30px rgba(0,0,0,.18);border:1px solid rgba(0,0,0,.08)}
.rp.tomt{background:repeating-linear-gradient(45deg,#f4f4f4 0 12px,#ececec 12px 24px);color:#777}
.rp-logo{align-self:flex-start;font:700 calc(4.2cqw*var(--rp-sk))/1 var(--rp-ff);background:var(--rp-acc);color:var(--rp-acc-ink);padding:1.4cqw 3cqw;border-radius:999px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rp-a{font-size:calc(8.4cqw*var(--rp-sk));line-height:1.05;font-weight:700;text-wrap:balance}
.rp.stor .rp-a{text-transform:uppercase;letter-spacing:.02em}
.rp-bilde{font-size:20cqw;line-height:1.05;flex:1;display:grid;place-items:center;min-height:0;filter:drop-shadow(0 4px 6px rgba(0,0,0,.18))}
.rp-i{font-size:calc(4.6cqw*var(--rp-sk));line-height:1.25;opacity:.92;text-wrap:balance}
.rp-d{font-size:calc(5.4cqw*var(--rp-sk));line-height:1.2;font-weight:700;color:var(--rp-acc);text-wrap:balance}
.rp-act{font-size:calc(4.8cqw*var(--rp-sk));line-height:1.2;font-weight:700;background:var(--rp-acc);color:var(--rp-acc-ink);padding:2.2cqw 4.5cqw;border-radius:3cqw;text-wrap:balance}
.rp-slag{font-size:calc(4.2cqw*var(--rp-sk));font-style:italic;opacity:.85}
.rp-tag{position:absolute;top:3cqw;right:3cqw;font:700 3.2cqw/1 system-ui,sans-serif;background:#fff;color:#111;border:1px solid #111;border-radius:4px;padding:1cqw 1.6cqw;text-transform:uppercase;letter-spacing:.06em}
.rp-kanal{position:absolute;bottom:2.4cqw;right:3cqw;font:600 3cqw/1 system-ui,sans-serif;opacity:.6}
.rp .ph{border:2px dashed currentColor;opacity:.45;border-radius:2cqw;padding:1cqw 3cqw;font:600 3.6cqw/1.3 system-ui,sans-serif;font-style:normal;text-transform:none;letter-spacing:0;color:inherit;background:none}
.rp [data-aida]{position:relative}
.rp.aida [data-aida]::before{content:attr(data-aida);position:absolute;left:-5.6cqw;top:50%;transform:translateY(-50%);width:4.8cqw;height:4.8cqw;border-radius:50%;
  background:#111;color:#fff;font:700 2.8cqw/4.8cqw system-ui,sans-serif;text-align:center;text-transform:none;letter-spacing:0;font-style:normal}
.rp.aida .rp-act[data-aida]::before{left:-7cqw}
@keyframes rp-ny{0%{transform:scale(.97);opacity:.6}100%{transform:scale(1);opacity:1}}
.rp .ny{animation:rp-ny .35s ease-out}
@media print{.rp{box-shadow:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
  if (!document.getElementById("rp-css")) { const s = document.createElement("style"); s.id = "rp-css"; s.textContent = css; document.head.appendChild(s); }

  function html(p, o) {
    p = p || {}; o = o || {};
    const pal = P(p.palett), f = F(p.font);
    const vars = [];
    if (pal) vars.push(`--rp-bg:${pal.bg}`, `--rp-ink:${pal.ink}`, `--rp-acc:${pal.acc}`, `--rp-acc-ink:${pal.accInk}`);
    if (f) vars.push(`--rp-ff:${f.ff}`, `--rp-sk:${f.skala || 1}`);
    const ph = (t) => o.tom ? `<span class="ph">${esc(t)}</span>` : "";
    const del = (cls, v, tom, aida, ny) => (v || o.tom) ? `<div class="${cls}${ny === cls ? " ny" : ""}"${aida ? ` data-aida="${aida}"` : ""}>${v ? esc(v) : ph(tom)}</div>` : "";
    const ny = o.ny ? "rp-" + o.ny : "";
    return `<div class="rp${pal ? "" : " tomt"}${f && f.stor ? " stor" : ""}${o.aida ? " aida" : ""}" style="${vars.join(";")}" role="img" aria-label="Reklameplakat${p.a ? ": " + esc(p.a) : ""}">
      ${p.logo ? `<div class="rp-logo">${esc(p.logo)}</div>` : ""}
      ${p.merket ? `<span class="rp-tag">Reklame</span>` : ""}
      ${del("rp-a", p.a, "Attention – blikkfang", "A", ny)}
      <div class="rp-bilde${ny === "rp-bilde" ? " ny" : ""}">${p.bilde ? esc(p.bilde) : (o.tom ? ph("Bilde") : "")}</div>
      ${del("rp-i", p.i, "Interest – info", "I", ny)}
      ${del("rp-d", p.d, "Desire – ønske", "D", ny)}
      ${del("rp-act", p.act, "Action – gjør noe!", "A", ny)}
      ${del("rp-slag", p.slagord ? `«${p.slagord}»` : "", "Slagord", "", ny)}
      ${p.kanal ? `<span class="rp-kanal">${esc(p.kanal)}</span>` : ""}
    </div>`;
  }
  return { PALETTER, FONTER, html, P, F };
})();
