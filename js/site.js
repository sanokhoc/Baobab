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


// Products page: one large section per product, with benefits and how to use.
function photoTag(p) {
  return p.photo ? `<img class="photo" src="${p.photo}" alt="${p.name}" loading="lazy">` : `<img src="${DEFAULT_PHOTO}" alt="" loading="lazy">`;
}
function buyButton(p, t) {
  const out = /Sold out|Coming soon/.test(p.stock || "");
  return out
    ? `<a class="btn btn-line" href="${wa(t.wa_avail.replace("{name}", p.name))}" target="_blank" rel="noopener">${t.ask}</a>`
    : `<a class="btn btn-fill" href="${wa(t.wa_order + p.name + " (" + p.size + ")")}" target="_blank" rel="noopener">${t.order}</a>`;
}
const slug = (s) => "p-" + s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const pick = (p, field, lang) => p[field + "_" + lang] || p[field] || "";
const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/></svg>';
function renderStories(t, w, lang) {
  const box = $("stories"), jump = $("jump");
  if (!box) return;
  const list = PRODUCTS.filter(p => p.stock !== "Discontinued");
  jump.innerHTML = list.map(p => `<a href="#${slug(p.name)}">${p.name}</a>`).join("");
  box.innerHTML = list.map((p, i) => {
    const benefits = pick(p, "benefits", lang).split("|").map(x => x.trim()).filter(Boolean);
    const how = pick(p, "how", lang);
    const desc = pick(p, "desc", lang);
    return `<section class="pstory${i % 2 ? " flip" : ""}" id="${slug(p.name)}">
      <div class="wrap">
        <div class="media">${photoTag(p)}${p.stock ? `<span class="tag dark">${w[p.stock] || p.stock}</span>` : ""}</div>
        <div class="copy">
          <span class="kicker">${w[p.tag] || p.tag}</span>
          <h2>${p.name}</h2>
          <p class="tagline">${pick(p, "text", lang)}</p>
          ${desc ? `<p class="desc">${desc}</p>` : ""}
          ${benefits.length ? `<h4>${t.why}</h4><ul class="benefits">${benefits.map(b => `<li>${CHECK}<span>${b}</span></li>`).join("")}</ul>` : ""}
          ${how ? `<h4>${t.nav_how}</h4><p class="howto">${how}</p>` : ""}
          <div class="buybox"><div><b>${priceLine(p, t)}</b><span>${p.size} · ${t.pickup}</span></div>${buyButton(p, t)}</div>
        </div>
      </div>
    </section>`;
  }).join("");
}
function priceLine(p, t) {
  return p.price ? "XCG " + p.price : t.price_ask;
}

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
  renderStories(t, w, lang);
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
