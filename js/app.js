{
const C = window.CAFE;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const som = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " soʻm";
const KEY = "kafe-savat";

// Kategoriya rasmlari (oʻz rasmingiz boʻlmasa koʻrsatiladi)
const ART = {
  osh: `<rect width="160" height="90" fill="#0d5c78"/><ellipse cx="80" cy="70" rx="62" ry="16" fill="#f7f9fb"/><ellipse cx="80" cy="70" rx="54" ry="12" fill="none" stroke="#1d5fa8" stroke-width="3" stroke-dasharray="7 5"/><path d="M36 68Q42 34 80 30Q118 34 124 68Q80 78 36 68Z" fill="#e3a43c"/><path d="M84 30Q118 34 124 68Q106 73 98 72Q102 46 84 30Z" fill="#c4842a"/><g stroke="#e8641c" stroke-width="3" stroke-linecap="round"><path d="M50 60l10-4"/><path d="M92 46l10 3"/><path d="M68 62l12-2"/><path d="M104 60l10 1"/></g><rect x="64" y="34" width="16" height="10" rx="4" fill="#7a3b1e"/><rect x="84" y="36" width="14" height="9" rx="4" fill="#6b3219"/><ellipse cx="80" cy="30" rx="7" ry="6" fill="#f4eee2"/>`,
  kabob: `<rect width="160" height="90" fill="#8f2129"/><ellipse cx="80" cy="74" rx="64" ry="10" fill="#000" opacity=".2"/><g stroke="#c9ced3" stroke-width="3" stroke-linecap="round"><path d="M12 42H148"/><path d="M12 62H148"/></g><g fill="#7a3b1e"><rect x="32" y="33" width="18" height="18" rx="6"/><rect x="58" y="33" width="18" height="18" rx="6"/><rect x="84" y="33" width="18" height="18" rx="6"/><rect x="110" y="33" width="18" height="18" rx="6"/><rect x="36" y="53" width="18" height="18" rx="6"/><rect x="62" y="53" width="18" height="18" rx="6"/><rect x="88" y="53" width="18" height="18" rx="6"/><rect x="114" y="53" width="18" height="18" rx="6"/></g><g fill="#a85a2e"><rect x="32" y="33" width="18" height="6" rx="3"/><rect x="58" y="33" width="18" height="6" rx="3"/><rect x="84" y="33" width="18" height="6" rx="3"/><rect x="110" y="33" width="18" height="6" rx="3"/></g><g fill="none" stroke="#f4e9ff" stroke-width="3"><circle cx="24" cy="20" r="8"/><circle cx="44" cy="16" r="6"/></g><g fill="#3f8f3a"><circle cx="134" cy="18" r="5"/><circle cx="142" cy="22" r="4"/></g>`,
  somsa: `<rect width="160" height="90" fill="#b8662a"/><ellipse cx="82" cy="76" rx="56" ry="9" fill="#000" opacity=".2"/><path d="M30 72L80 14L130 72Z" fill="#e7b46b"/><path d="M80 14L130 72H96Z" fill="#c98a3e"/><path d="M30 72L80 14L72 72Z" fill="#f3cf8e" opacity=".6"/><g fill="#3a2a1a"><circle cx="70" cy="44" r="1.6"/><circle cx="84" cy="40" r="1.6"/><circle cx="78" cy="54" r="1.6"/><circle cx="92" cy="56" r="1.6"/><circle cx="64" cy="60" r="1.6"/></g><g fill="#fff6e0"><circle cx="76" cy="36" r="1.4"/><circle cx="88" cy="50" r="1.4"/><circle cx="70" cy="52" r="1.4"/></g>`,
  salat: `<rect width="160" height="90" fill="#2f7d4a"/><ellipse cx="82" cy="80" rx="56" ry="7" fill="#000" opacity=".2"/><path d="M28 46C30 76 130 76 132 46Z" fill="#f7f9fb"/><path d="M30 54H130" stroke="#1d5fa8" stroke-width="4"/><g fill="#d23a40"><circle cx="56" cy="40" r="11"/><circle cx="96" cy="38" r="12"/></g><g fill="#f4f0e6"><ellipse cx="76" cy="42" rx="12" ry="6"/><ellipse cx="114" cy="44" rx="9" ry="5"/></g><g fill="#7cc46a"><path d="M40 44c4-14 14-14 16-4z"/><path d="M80 34c6-12 16-10 14 0z"/><path d="M110 40c6-10 16-6 12 4z"/></g>`,
  choy: `<rect width="160" height="90" fill="#0b6e71"/><ellipse cx="78" cy="78" rx="60" ry="8" fill="#000" opacity=".2"/><path d="M92 46c20 0 20 22 2 24" fill="none" stroke="#164a85" stroke-width="5"/><path d="M42 58c-10 0-14-8-20-18l5-3c5 8 8 13 16 14z" fill="#1d5fa8"/><path d="M40 72c-4-26 10-38 30-38s34 12 30 38c-3 8-57 8-60 0z" fill="#1d5fa8"/><path d="M78 34c16 6 24 20 22 38h6V34z" fill="#164a85"/><path d="M40 56h60v5H40z" fill="#fff"/><ellipse cx="70" cy="35" rx="15" ry="4" fill="#164a85"/><circle cx="70" cy="28" r="4" fill="#f0b429"/><path d="M110 66c1 12 30 12 31 0z" fill="#fff"/><ellipse cx="125.5" cy="66" rx="15.5" ry="4" fill="#b5651d"/>`,
  shirin: `<rect width="160" height="90" fill="#7a3b5e"/><ellipse cx="82" cy="78" rx="56" ry="8" fill="#000" opacity=".2"/><ellipse cx="80" cy="70" rx="54" ry="10" fill="#f7f9fb"/><path d="M38 68Q50 28 80 24Q110 28 122 68Q80 76 38 68Z" fill="#e8b04a"/><g fill="#f6d27a"><circle cx="58" cy="54" r="4"/><circle cx="70" cy="44" r="4"/><circle cx="84" cy="36" r="4"/><circle cx="96" cy="48" r="4"/><circle cx="108" cy="58" r="4"/><circle cx="76" cy="60" r="4"/><circle cx="90" cy="62" r="4"/></g><g fill="#8a4b2a"><ellipse cx="80" cy="30" rx="5" ry="3"/><ellipse cx="66" cy="50" rx="4" ry="2.5"/><ellipse cx="100" cy="54" rx="4" ry="2.5"/></g>`
};
const art = k => `<svg class="pic" viewBox="0 0 160 90" aria-hidden="true">${ART[k] || ART.osh}</svg>`;

// Saqlash
let cart = {};
try { cart = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { cart = {}; }
const byId = Object.fromEntries(C.taomlar.map(t => [t.id, t]));
for (const id in cart) if (!byId[id] || !(cart[id] > 0)) delete cart[id];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} };

let cat = "all", q = "";

// Statik maʼlumotlar
const fill = (id, v) => { const el = $(id); if (el) el.textContent = v; };
["logoNomi", "heroNomi", "footNomi"].forEach(id => fill(id, C.nomi));
document.title = C.nomi;
fill("heroVaqt", C.ishVaqti);
fill("heroYetkazish", "Yetkazish " + C.yetkazish.vaqt);
fill("orinSoni", C.orinlar);
fill("cManzil", C.manzil);
fill("cMoljal", C.moljal);
fill("cVaqt", C.ishVaqti);
fill("cTel", C.telefon);
fill("cTg", "@" + C.telegram);
fill("footYil", new Date().getFullYear());
fill("yetkazNote", `Yetkazib berish ${som(C.yetkazish.narx)}, ${som(C.yetkazish.bepulDan)}dan ortiq buyurtmada bepul. Oʻrtacha vaqt: ${C.yetkazish.vaqt}.`);
const telHref = "tel:" + C.telefon.replace(/[^\d+]/g, "");
$("cTelLink").href = telHref;
$("cTgLink").href = "https://t.me/" + encodeURIComponent(C.telegram);
$("cIgLink").href = "https://instagram.com/" + encodeURIComponent(C.instagram);
$("cMap").href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.manzil);
const h = new Date().getHours();
fill("cOchiq", h >= C.ochilish && h < C.yopilish ? "Hozir ochiq" : "Hozir yopiq");

// Menyu
function tabs() {
  const all = [{ id: "all", nomi: "Hammasi" }, ...C.kategoriyalar];
  $("tabs").innerHTML = all.map(k => `<button type="button" role="tab" data-cat="${esc(k.id)}" aria-selected="${k.id === cat}">${esc(k.nomi)}</button>`).join("");
}
function control(t) {
  const n = cart[t.id] || 0;
  return n ? `<div class="step"><button type="button" data-dec="${esc(t.id)}" aria-label="Kamaytirish">−</button><b>${n}</b><button type="button" data-inc="${esc(t.id)}" aria-label="Koʻpaytirish">+</button></div>`
           : `<button class="add" type="button" data-inc="${esc(t.id)}">Savatga</button>`;
}
function dish(t, k) {
  const pic = t.rasm ? `<img class="pic" src="${esc(t.rasm)}" alt="${esc(t.nomi)}" loading="lazy">` : art(k.rasm);
  return `<article class="dish">${pic}<div class="in">${t.ommabop ? '<span class="tag">Koʻp buyuriladi</span>' : ""}<h4>${esc(t.nomi)}</h4><p>${esc(t.tavsif || "")}</p><div class="buy"><span class="price">${som(t.narx)}<span class="vazn">${esc(t.vazn || "")}</span></span>${control(t)}</div></div></article>`;
}
function menu() {
  const s = q.trim().toLowerCase();
  const html = C.kategoriyalar.filter(k => cat === "all" || k.id === cat).map(k => {
    const list = C.taomlar.filter(t => t.kat === k.id && (!s || (t.nomi + " " + (t.tavsif || "")).toLowerCase().includes(s)));
    return list.length ? `<section class="cat">${cat === "all" || s ? `<h3>${esc(k.nomi)}</h3>` : ""}<div class="grid">${list.map(t => dish(t, k)).join("")}</div></section>` : "";
  }).join("");
  $("menuList").innerHTML = html || `<p class="none">“${esc(q)}” boʻyicha taom topilmadi.</p>`;
}

// Savat
const turi = () => document.querySelector('input[name="turi"]:checked').value;
function totals() {
  const taom = Object.entries(cart).reduce((a, [id, n]) => a + byId[id].narx * n, 0);
  const yet = turi() === "yetkazish" && taom > 0 && taom < C.yetkazish.bepulDan ? C.yetkazish.narx : 0;
  return { taom, yet, jami: taom + yet, soni: Object.values(cart).reduce((a, n) => a + n, 0) };
}
function cartView() {
  const ids = Object.keys(cart);
  $("cartList").innerHTML = ids.map(id => { const t = byId[id]; return `<li><span class="nm">${esc(t.nomi)}</span>${control(t)}<span class="pr">${som(t.narx)} × ${cart[id]} = ${som(t.narx * cart[id])}</span></li>`; }).join("");
  $("cartEmpty").hidden = ids.length > 0;
  $("orderForm").hidden = ids.length === 0;
  const s = totals();
  $("cartCount").textContent = s.soni;
  $("sTaom").textContent = som(s.taom);
  const isYet = turi() === "yetkazish";
  $("sYet").textContent = isYet ? (s.yet ? som(s.yet) : "bepul") : "—";
  $("sYetLabel").textContent = isYet ? "Yetkazib berish" : "Yetkazib berish yoʻq";
  $("sJami").textContent = som(s.jami);
  $("manzilBox").hidden = !isYet;
  $("cartBar").hidden = s.soni === 0;
  $("barTxt").textContent = `${s.soni} ta · ${som(s.taom)}`;
}
function change(id, d) {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  save(); menu(); cartView();
}

// Savat oynasi
const drawer = $("drawer"), shade = $("shade");
function openCart(v) {
  drawer.classList.toggle("open", v);
  drawer.setAttribute("aria-hidden", String(!v));
  shade.hidden = !v;
  document.body.style.overflow = v ? "hidden" : "";
  if (v) $("cartClose").focus();
}

// Natija oynasi
const dlg = $("done");
function showDone(title, text) {
  $("doneTitle").textContent = title;
  $("doneText").textContent = text;
  $("doneTg").href = "https://t.me/" + encodeURIComponent(C.telegram) + "?text=" + encodeURIComponent(text);
  $("doneTel").href = telHref;
  $("doneTelTxt").textContent = `Telefon: ${C.telefon} · Telegram: @${C.telegram}`;
  $("doneCopy").textContent = "Nusxa olish";
  if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
}
const phoneOk = v => v.replace(/\D/g, "").length >= 9;

// Hodisalar
document.addEventListener("click", e => {
  const b = e.target.closest("[data-inc],[data-dec],[data-cat]");
  if (!b) return;
  if (b.dataset.inc) change(b.dataset.inc, 1);
  else if (b.dataset.dec) change(b.dataset.dec, -1);
  else { cat = b.dataset.cat; tabs(); menu(); }
});
$("q").addEventListener("input", e => { q = e.target.value; if (q) { cat = "all"; tabs(); } menu(); });
$("cartOpen").addEventListener("click", () => openCart(true));
$("cartBar").addEventListener("click", () => openCart(true));
$("cartClose").addEventListener("click", () => openCart(false));
shade.addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && drawer.classList.contains("open")) openCart(false); });
$("turi").addEventListener("change", cartView);

$("orderForm").addEventListener("submit", e => {
  e.preventDefault();
  const ism = $("oIsm").value.trim(), tel = $("oTel").value.trim(), adr = $("oManzil").value.trim(), izoh = $("oIzoh").value.trim();
  const tur = turi();
  const err = !ism ? "Ismingizni yozing." : !phoneOk(tel) ? "Telefon raqamini toʻliq yozing." : tur === "yetkazish" && !adr ? "Yetkazib berish manzilini yozing." : "";
  $("oErr").textContent = err;
  if (err) return;
  const s = totals();
  const turNomi = { yetkazish: "Yetkazib berish", olib: "Olib ketish", zal: "Zalda" }[tur];
  const lines = Object.entries(cart).map(([id, n], i) => `${i + 1}) ${byId[id].nomi} × ${n} = ${som(byId[id].narx * n)}`);
  const text = [`Yangi buyurtma: ${C.nomi}`, "", ...lines, "", `Taomlar: ${som(s.taom)}`,
    tur === "yetkazish" ? `Yetkazib berish: ${s.yet ? som(s.yet) : "bepul"}` : null, `Jami: ${som(s.jami)}`, "",
    `Turi: ${turNomi}`, `Ism: ${ism}`, `Telefon: ${tel}`, tur === "yetkazish" ? `Manzil: ${adr}` : null, izoh ? `Izoh: ${izoh}` : null
  ].filter(x => x !== null).join("\n");
  openCart(false);
  showDone("Buyurtma tayyor", text);
});

// Stol band qilish
const pad = n => String(n).padStart(2, "0");
const now = new Date();
const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
$("bSana").min = today; $("bSana").value = today;
const times = [];
for (let hr = C.ochilish + 1; hr < C.yopilish; hr++) times.push(`${pad(hr)}:00`, `${pad(hr)}:30`);
$("bVaqt").innerHTML = times.map(t => `<option${t === "19:00" ? " selected" : ""}>${t}</option>`).join("");
$("bSoni").innerHTML = Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}"${i === 3 ? " selected" : ""}>${i + 1} kishi</option>`).join("");
$("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const ism = $("bIsm").value.trim(), tel = $("bTel").value.trim(), sana = $("bSana").value;
  const err = !ism ? "Ismingizni yozing." : !phoneOk(tel) ? "Telefon raqamini toʻliq yozing." : !sana || sana < today ? "Bugun yoki keyingi sanani tanlang." : "";
  $("bErr").textContent = err;
  if (err) return;
  const [y, m, d] = sana.split("-");
  const izoh = $("bIzoh").value.trim();
  const text = [`Stol band qilish: ${C.nomi}`, "", `Sana: ${d}.${m}.${y}`, `Vaqt: ${$("bVaqt").value}`, `Mehmonlar: ${$("bSoni").value} kishi`,
    `Ism: ${ism}`, `Telefon: ${tel}`, izoh ? `Izoh: ${izoh}` : null].filter(Boolean).join("\n");
  showDone("Soʻrov tayyor", text);
});

$("doneCopy").addEventListener("click", async () => {
  const text = $("doneText").textContent;
  try { await navigator.clipboard.writeText(text); $("doneCopy").textContent = "Nusxalandi"; }
  catch (e) { const r = document.createRange(); r.selectNodeContents($("doneText")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); $("doneCopy").textContent = "Belgilandi: ⌘C / Ctrl+C"; }
});
$("doneClose").addEventListener("click", () => dlg.close ? dlg.close() : dlg.removeAttribute("open"));
$("doneClear").addEventListener("click", () => { cart = {}; save(); menu(); cartView(); dlg.close ? dlg.close() : dlg.removeAttribute("open"); });

tabs(); menu(); cartView();
}
