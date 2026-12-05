// Baobab website script: languages, product cards, WhatsApp links. Products live in js/products.js.
const DEFAULT_PHOTO = "images/baobab-tree.svg"; // used until a product has its own photo

const LANGS = ["en", "pap", "nl", "es"];
function pickLang() {
  const saved = localStorage.getItem("baobab-lang");
  if (LANGS.includes(saved)) return saved;
  for (const l of (navigator.languages || [navigator.language || "en"])) {
    const c = (l || "").toLowerCase();
    if (c.startsWith("pap")) return "pap";
    if (c.startsWith("nl")) return "nl";
    if (c.startsWith("es")) return "es";
    if (c.startsWith("en")) return "en";
  }
  return "en";
}
const wa = (msg) => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
const grid = document.getElementById("grid");
const $ = (id) => document.getElementById(id);

function render(lang) {
  const t = Object.assign({}, TEXT.en, TEXT[lang]);
  const w = t.words || {};
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { const v = t[el.dataset.t]; if (v) el.innerHTML = v; });
  if (grid) {
  grid.innerHTML = "";
  const limit = Number(grid.dataset.limit) || PRODUCTS.length;
  PRODUCTS.slice(0, limit).forEach(p => {
    const out = /Sold out|Coming soon/.test(p.stock || "");
    const text = p["text_" + lang] || p.text;
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="art">
        ${p.photo ? `<img src="${p.photo}" alt="${p.name}" loading="lazy">` : `<img class="logo-img" src="${DEFAULT_PHOTO}" alt="" loading="lazy">`}
        <div class="badges"><span class="tag">${w[p.tag] || p.tag}</span>${p.stock ? `<span class="tag dark">${w[p.stock] || p.stock}</span>` : ""}</div>
      </div>
      <div>
        <h3>${p.name}</h3>
        <p>${text}</p>
      </div>
      <div class="meta">
        <span class="price">${p.price ? "XCG " + p.price : ""}<span class="size">${p.size}</span></span>
        ${out
          ? `<a class="btn btn-line" href="${wa(t.wa_avail.replace("{name}", p.name))}" target="_blank" rel="noopener">${t.ask}</a>`
          : `<a class="btn btn-fill" href="${wa(t.wa_order + p.name + " (" + p.size + ")")}" target="_blank" rel="noopener">${t.order}</a>`}
      </div>`;
    grid.appendChild(card);
  });
  }
  if ($("nav-wa")) $("nav-wa").href = wa(t.wa_general);
  if ($("ask-wa")) $("ask-wa").href = wa(t.wa_advice);
  if ($("maker-wa")) $("maker-wa").href = wa(t.wa_maker);
  document.getElementById("lang").value = lang;
}
document.querySelectorAll("#nav-wa,#ask-wa,#maker-wa").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
if ($("wa-display")) $("wa-display").textContent = WHATSAPP.includes("X") ? "[number]" : "+" + WHATSAPP;
document.getElementById("lang").addEventListener("change", e => { localStorage.setItem("baobab-lang", e.target.value); render(e.target.value); });
render(pickLang());
const hdr = document.getElementById("hdr");
const home = document.body.classList.contains("home");
const onScroll = () => hdr.classList.toggle("scrolled", !home || scrollY > 40);
addEventListener("scroll", onScroll, {passive:true}); onScroll();
