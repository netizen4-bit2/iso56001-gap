/* ISO 56001:2024 GAP Analizi — web sürümü
   Tüm içerik data.js içindeki CLAUSES dizisinden gelir (Excel şablonundan üretilmiştir).
   Veriler localStorage'da tutulur; sunucuya gönderilmez. */
(function () {
  "use strict";

  const STORE_KEY = "iso56001-gap-v1";
  const RECORDS_KEY = "iso56001-gap-records-v2";
  const THEME_KEY = "iso56001-gap-theme";
  const EMPLOYEE_SIZES = ["1–9 (Mikro)", "10–49 (Küçük)", "50–249 (Orta)", "250–999", "1.000+"];
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const uid = () => "rec_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const SCALE = [
    { v: 0, name: "MEVCUT DEĞİL", short: "Mevcut Değil", text: "Gereklilik karşılanmıyor. Hiçbir uygulama, doküman veya farkındalık yok. Sıfırdan başlanması gerekir.", firmShort: "Yok", firmText: "Böyle bir uygulamamız yok." },
    { v: 1, name: "BAŞLANGIÇ DÜZEYİ", short: "Başlangıç", text: "Konuya ilişkin bireysel/dağınık girişimler var ancak sistematik bir yaklaşım, doküman veya süreç tanımlanmamış.", firmShort: "Başlangıç", firmText: "Kişisel veya dağınık çabalar var, sistematik değil." },
    { v: 2, name: "KISMİ UYUM", short: "Kısmi Uyum", text: "Bazı uygulamalar mevcut, ancak eksik, tutarsız veya tam olarak dokümante edilmemiş. Standardın gerekliliklerini kısmen karşılıyor.", firmShort: "Kısmen", firmText: "Bazı uygulamalar var ama eksik ya da yazılı değil." },
    { v: 3, name: "BÜYÜK ÖLÇÜDE UYUMLU", short: "Büyük Ölçüde Uyumlu", text: "Sistematik bir yaklaşım var, dokümantasyon büyük ölçüde tamam, uygulama tutarlı. Küçük revizyonlarla tam uyum sağlanabilir.", firmShort: "Büyük ölçüde", firmText: "Düzenli uygulanıyor, büyük ölçüde yazılı." },
    { v: 4, name: "TAM UYUM", short: "Tam Uyum", text: "Gereklilik tamamen karşılanıyor; uygulama olgun, dokümante, denetlenebilir. Belgelendirmeye hazır.", firmShort: "Tam", firmText: "Tamamen uygulanıyor, yazılı ve kanıtlanabilir." }
  ];
  const SCOLORS = ["#d9493b", "#ee7b3a", "#e6a122", "#86b72f", "#1f9d6b"];
  const PRIORITIES = ["YÜKSEK", "ORTA", "DÜŞÜK"];
  const ACTION_TYPES = ["Doküman Hazırlama", "Süreç Tasarımı", "Eğitim", "Sistem Kurulumu", "İletişim", "İç Denetim", "Diğer"];
  const ACTION_STATUS = ["Açık", "Devam Ediyor", "Tamamlandı", "İptal"];

  const FIELDS_FIRMA = [
    ["firma", "Firma Adı"], ["sektor", "Sektör"], ["calisan", "Çalışan Sayısı", "select", EMPLOYEE_SIZES],
    ["iletisim", "İletişim Kişisi"], ["pozisyon", "Pozisyon / Unvan"], ["eposta", "E-posta", "email"],
    ["telefon", "Telefon", "tel"], ["hedefTarih", "Hedeflenen Belgelendirme Tarihi", "date"],
    ["sistemler", "Mevcut Yönetim Sistemleri", "text", "ör. ISO 9001, ISO 27001, ISO 14001"]
  ];
  const FIELDS_ANALIZ = [
    ["danisman", "Analizi Yapan Danışman"], ["analizTarihi", "Analiz Tarihi", "date"], ["revizyon", "Revizyon No", "text", "v1.0"],
    ["danismanlik", "Danışmanlık Firması", "text", "Girişim Pusulası Yönetim Danışmanlığı"],
    ["yontem", "Kullanılan Yöntem", "text", "Belge incelemesi, mülakat, gözlem, anket", true],
    ["gorusulen", "Görüşülen Kişiler (İsim - Pozisyon)", "textarea", "Örn. Ahmet Yılmaz - Ar-Ge Müdürü\nAyşe Demir - Genel Müdür Yardımcısı", "full"]
  ];

  // ---- flat list of items ----
  const ITEMS = [];
  CLAUSES.forEach(c => c.sections.forEach(s => s.items.forEach(it => ITEMS.push(Object.assign({ clause: c.id, section: s.title }, it)))));
  const TOTAL = ITEMS.length;

  // ---- multi-record state ----
  function blank(mode = "firm") {
    return {
      id: uid(),
      updatedAt: new Date().toISOString(),
      info: { analizTarihi: todayISO(), revizyon: "v1.0", danismanlik: "Girişim Pusulası Yönetim Danışmanlığı", yontem: "Belge incelemesi, mülakat, gözlem, anket" },
      answers: {}, actions: {}, ui: { clause: CLAUSES[0].id, mode }
    };
  }
  function normalizeRec(s) {
    const b = blank((s && s.ui && s.ui.mode) || "firm");
    if (!s) return b;
    b.id = s.id || b.id;
    b.updatedAt = s.updatedAt || b.updatedAt;
    b.info = Object.assign(b.info, s.info);
    b.answers = s.answers || {};
    b.actions = s.actions || {};
    b.ui = Object.assign(b.ui, s.ui);
    return b;
  }
  function loadStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(RECORDS_KEY));
      if (raw && Array.isArray(raw.records) && raw.records.length) {
        const recs = raw.records.map(normalizeRec);
        const activeId = recs.some(r => r.id === raw.activeId) ? raw.activeId : recs[0].id;
        return { activeId, records: recs };
      }
    } catch (e) {}
    try {
      const old = JSON.parse(localStorage.getItem(STORE_KEY));
      if (old && old.answers) { const rec = normalizeRec(old); return { activeId: rec.id, records: [rec] }; }
    } catch (e) {}
    const first = blank("firm");
    return { activeId: first.id, records: [first] };
  }
  let store = loadStore();
  let state = store.records.find(r => r.id === store.activeId) || store.records[0];
  const isFirm = () => (state.ui.mode || "firm") === "firm";
  let saveTimer;
  function save() {
    state.updatedAt = new Date().toISOString();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => localStorage.setItem(RECORDS_KEY, JSON.stringify(store)), 150);
  }
  function saveNow() {
    state.updatedAt = new Date().toISOString();
    clearTimeout(saveTimer);
    localStorage.setItem(RECORDS_KEY, JSON.stringify(store));
  }
  const ans = code => state.answers[code] || (state.answers[code] = {});
  const act = code => state.actions[code] || (state.actions[code] = { status: "Açık" });

  // ---- helpers ----
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmtPct = p => "%" + (p * 100).toLocaleString("tr-TR", { maximumFractionDigits: 0 });
  const fmtNum = n => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const hasScore = code => state.answers[code] && Number.isInteger(state.answers[code].s);

  // Excel: IF(F=0,"-",IF(F>=0.85,"Hazır",IF(F>=0.6,"Yakın",IF(F>=0.3,"Çalışma Gerekli","Kritik"))))
  function statusOf(pct, n) {
    if (!n) return { t: "—", c: "st-none" };
    if (pct >= 0.85) return { t: "Hazır", c: "st-hazir" };
    if (pct >= 0.6) return { t: "Yakın", c: "st-yakin" };
    if (pct >= 0.3) return { t: "Çalışma Gerekli", c: "st-calisma" };
    return { t: "Kritik", c: "st-kritik" };
  }
  function statsFor(items) {
    const scored = items.filter(i => hasScore(i.code));
    const sum = scored.reduce((a, i) => a + state.answers[i.code].s, 0);
    const n = scored.length;
    const avg = n ? sum / n : 0, pct = n ? sum / (n * 4) : 0;
    return { total: items.length, n, avg, pct, status: statusOf(pct, n) };
  }
  const clauseItems = id => ITEMS.filter(i => i.clause === id);
  const clauseLabel = c => c.title.replace(/^Madde\s*/, "Madde ");

  // ---- static renders ----
  function renderScale() {
    const firm = isFirm();
    $("#scaleCards").innerHTML = SCALE.map(s => `<div class="s" style="border-top-color:${SCOLORS[s.v]}"><b style="color:${SCOLORS[s.v]}">${s.v}</b><h4>${firm ? s.firmShort.toUpperCase() : s.name}</h4><p>${firm ? s.firmText : s.text}</p></div>`).join("");
  }
  function renderModeUI() {
    const mode = state.ui.mode || "firm";
    const firm = mode === "firm";
    document.querySelectorAll(".mbtn[data-mode]").forEach(b => b.classList.toggle("on", b.dataset.mode === mode));
    const sub = $("#evalSubtitle");
    if (sub) sub.textContent = firm
      ? "Firma Modu (Öz Değerlendirme): Sorular sadeleştirilmiş firma dilinde gösterilir. Emin olmadığınız maddeleri 'Emin değilim' ile işaretleyebilirsiniz (puana 0 olarak katılır, raporda ayrıca belirtilir)."
      : "Danışman Modu: ISO 56001 standart gereklilikleri ve denetim soruları gösterilir. Her gereklilik için 0–4 arası uyum puanı verin.";
    const fg = $("#firmGuidance"); if (fg) fg.hidden = !firm;
    const as = $("#analizSection"); if (as) as.hidden = firm;
    renderScale();
  }
  function renderForms() {
    const build = (fields) => fields.map(([k, label, type = "text", ph = "", wide]) => {
      const cls = wide === "full" ? " full-row" : (wide ? " wide" : "");
      const val = state.info[k] || "";
      let ctrl;
      if (type === "select") {
        const opts = Array.isArray(ph) ? ph : [];
        ctrl = `<select id="f_${k}" data-k="${k}"><option value="">Seçiniz</option>${opts.map(o => `<option${val === o ? " selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
      } else if (type === "textarea") {
        ctrl = `<textarea id="f_${k}" data-k="${k}" placeholder="${esc(ph)}">${esc(val)}</textarea>`;
      } else {
        ctrl = `<input id="f_${k}" data-k="${k}" type="${type}" placeholder="${esc(ph)}" value="${esc(val)}">`;
      }
      return `<div class="field${cls}"><label for="f_${k}">${label}</label>${ctrl}</div>`;
    }).join("");
    $("#formFirma").innerHTML = build(FIELDS_FIRMA);
    $("#formAnaliz").innerHTML = build(FIELDS_ANALIZ);
    document.querySelectorAll("#formFirma input, #formFirma select, #formAnaliz input, #formAnaliz textarea").forEach(inp =>
      inp.addEventListener("input", () => { state.info[inp.dataset.k] = inp.value; save(); if (inp.dataset.k === "firma") updateFirmBadge(); }));
    updateFirmBadge();
  }
  function updateFirmBadge() {
    const name = (state.info.firma || "").trim() || "Adsız firma";
    const el = $("#activeFirmBadge");
    if (el) el.textContent = `${name} · ${isFirm() ? "Firma Modu" : "Danışman Modu"}`;
    const rc = $("#recCount");
    if (rc) rc.textContent = store.records.length;
  }

  // ---- tabs + clause panel ----
  function renderTabs() {
    $("#clauseTabs").innerHTML = CLAUSES.map(c => {
      const st = statsFor(clauseItems(c.id));
      return `<button class="tab${state.ui.clause === c.id ? " active" : ""}" data-c="${c.id}">Madde ${c.id}<small>${st.n}/${st.total} · ${st.n ? fmtPct(st.pct) : "—"}</small><span class="tbar"><i style="width:${st.n / st.total * 100}%"></i></span></button>`;
    }).join("");
  }
  function itemHTML(it) {
    const a = state.answers[it.code] || {};
    const s = Number.isInteger(a.s) ? a.s : null;
    const unsure = !!a.u;
    const firm = isFirm();
    const open = $("#toggleDetails").checked || a._open;
    const needEv = s !== null && s >= 3 && !(a.ev && a.ev.trim());
    const slabel = unsure ? "Emin değilim (0 puan)" : (s !== null ? s + " - " + (firm ? SCALE[s].firmShort : SCALE[s].short) : "Puanlanmadı");
    const body = firm
      ? `<div><span class="code">${it.code}</span><span class="req">${esc(it.firmQ || it.req)}</span></div>${it.hint ? `<div class="q"><b>İpucu / Örnek:</b> ${esc(it.hint)}</div>` : ""}`
      : `<div><span class="code">${it.code}</span><span class="req">${esc(it.req)}</span></div><div class="ref">${esc(it.ref)}</div><div class="q"><b>Denetim soruları:</b> ${esc(it.q)}</div>`;
    const toggleLabel = firm
      ? (open ? "▲ Açıklamayı gizle" : "▼ Açıklama ekle (isteğe bağlı)")
      : (open ? "▲ Ayrıntıları gizle" : "▼ Kanıt, boşluk ve aksiyon");
    const detailsBody = firm
      ? `<div class="field full"><label>Açıklama / Not (isteğe bağlı)</label><textarea data-f="ev" placeholder="Mevcut uygulamanızla ilgili kısa not veya belge adı ekleyebilirsiniz">${esc(a.ev || "")}</textarea></div>`
      : `<div class="field full"><label>Mevcut Durum / Kanıt</label><textarea data-f="ev" placeholder="Hangi belge, kayıt, görüşme veya gözlem bu puanı destekliyor?">${esc(a.ev || "")}</textarea></div>
        <div class="field full"><label>Tespit Edilen Boşluk</label><textarea data-f="gap" placeholder="Standardın talep ettiği ile mevcut durum arasındaki fark">${esc(a.gap || "")}</textarea></div>
        <div class="field"><label>Öncelik</label><select data-f="pri"><option value="">Seçiniz</option>${PRIORITIES.map(p => `<option${a.pri === p ? " selected" : ""}>${p}</option>`).join("")}</select></div>
        <div class="field"><label>Sorumlu</label><input data-f="own" value="${esc(a.own || "")}"></div>
        <div class="field"><label>Önerilen Aksiyon</label><textarea data-f="act">${esc(a.act || "")}</textarea></div>
        <div class="field"><label>Hedef Tarih</label><input type="date" data-f="due" value="${esc(a.due || "")}"></div>`;
    return `<div class="item${s !== null ? " answered" : ""}" data-code="${it.code}" style="${s !== null ? "border-left-color:" + (unsure ? "#64748b" : SCOLORS[s]) : ""}">
      <div class="item-top">
        <div>${body}</div>
        <div>
          <div class="scores">${SCALE.map(x => `<button class="sbtn${!unsure && s === x.v ? " on" : ""}" data-v="${x.v}" title="${x.v} - ${firm ? x.firmShort : x.short}: ${esc(firm ? x.firmText : x.text)}"><b>${x.v}</b><span>${firm ? x.firmShort : x.short}</span></button>`).join("")}${firm ? `<button class="sbtn unsure${unsure ? " on" : ""}" data-u="1" title="Emin değilim — puana 0 olarak katılır, raporda ayrıca işaretlenir"><b>?</b><span>Emin değilim</span></button>` : ""}</div>
          <div class="slabel">${slabel}</div>
        </div>
      </div>
      <div class="item-actions">
        <button class="linkbtn toggle">${toggleLabel}</button>
        <span>${needEv ? '<span class="ev-warn">3–4 puan için kanıt/açıklama yazmanız önerilir</span> ' : ""}${s !== null ? '<button class="linkbtn clear">Puanı temizle</button>' : ""}</span>
      </div>
      <div class="details${open ? " open" : ""}">${detailsBody}</div>
    </div>`;
  }
  function renderClause() {
    const c = CLAUSES.find(x => x.id === state.ui.clause) || CLAUSES[0];
    const onlyEmpty = $("#onlyEmpty").checked;
    const st = statsFor(clauseItems(c.id));
    let html = `<div class="clause-head"><h3>${esc(clauseLabel(c))}</h3><div class="clause-score">Değerlendirilen ${st.n}/${st.total} · Ortalama ${st.n ? fmtNum(st.avg) : "—"} · Uyum ${st.n ? fmtPct(st.pct) : "—"} · <span class="status ${st.status.c}">${st.status.t}</span></div></div>`;
    c.sections.forEach(s => {
      const items = s.items.filter(it => !onlyEmpty || !hasScore(it.code));
      if (!items.length) return;
      html += `<div class="sec-title">${esc(s.title)}</div>` + items.map(it => itemHTML(Object.assign({ clause: c.id }, it))).join("");
    });
    if (onlyEmpty && st.n === st.total) html += `<p class="empty">Bu maddedeki tüm gereklilikler puanlandı. ✔</p>`;
    $("#clausePanel").innerHTML = html;
    const idx = CLAUSES.indexOf(c);
    $("#prevClause").disabled = idx === 0;
    $("#nextClause").textContent = idx === CLAUSES.length - 1 ? "Yönetici Özeti'ne git →" : "Sonraki madde →";
  }

  // panel events (delegated)
  function bindPanel() {
    const panel = $("#clausePanel");
    panel.addEventListener("click", e => {
      const item = e.target.closest(".item"); if (!item) return;
      const code = item.dataset.code;
      if (e.target.classList.contains("unsure")) {
        const a = ans(code);
        if (a.u) { delete a.u; delete a.s; } else { a.u = true; a.s = 0; }
        refreshItem(item, code); refreshAll(false);
      } else if (e.target.classList.contains("sbtn")) {
        const v = +e.target.dataset.v; const a = ans(code);
        if (!a.u && a.s === v) { delete a.s; } else { a.s = v; delete a.u; }
        refreshItem(item, code); refreshAll(false);
      } else if (e.target.classList.contains("toggle")) {
        const a = ans(code); a._open = !item.querySelector(".details").classList.contains("open");
        refreshItem(item, code); save();
      } else if (e.target.classList.contains("clear")) {
        const a = ans(code); delete a.s; delete a.u; refreshItem(item, code); refreshAll(false);
      }
    });
    panel.addEventListener("input", e => {
      const f = e.target.dataset.f; if (!f) return;
      const item = e.target.closest(".item"); const code = item.dataset.code;
      ans(code)[f] = e.target.value; save();
      if (f === "ev") { const w = item.querySelector(".ev-warn"); const a = state.answers[code]; if (w && a.ev.trim()) w.remove(); }
      if (f === "gap" || f === "pri" || f === "act") renderActionPlanDebounced();
      if (f === "pri") renderSummary();
    });
  }
  function refreshItem(el, code) {
    const it = ITEMS.find(i => i.code === code);
    const tmp = document.createElement("div"); tmp.innerHTML = itemHTML(it);
    el.replaceWith(tmp.firstElementChild);
  }

  // ---- progress ----
  function renderProgress() {
    const st = statsFor(ITEMS);
    $("#progText").textContent = `${st.n} / ${TOTAL} yanıt`;
    $("#progBar").style.width = (st.n / TOTAL * 100) + "%";
    const p = $("#progStatus"); p.textContent = st.n ? `${fmtPct(st.pct)} · ${st.status.t}` : "—"; p.className = "pill " + st.status.c;
  }

  // ---- summary ----
  let radar, dist;
  function renderSummary() {
    const all = statsFor(ITEMS);
    $("#kpiPct").textContent = all.n ? fmtPct(all.pct) : "—";
    $("#kpiAvg").textContent = all.n ? fmtNum(all.avg) : "—";
    $("#kpiDone").textContent = `${all.n} / ${TOTAL}`;
    $("#kpiStatus").innerHTML = `<span class="status ${all.status.c}">${all.status.t}</span>`;
    const high = ITEMS.filter(i => hasScore(i.code) && state.answers[i.code].s >= 3);
    const withEv = high.filter(i => (state.answers[i.code].ev || "").trim()).length;
    $("#kpiEvidence").textContent = high.length ? fmtPct(withEv / high.length) : "—";

    const rows = CLAUSES.map(c => ({ c, st: statsFor(clauseItems(c.id)) }));
    $("#summaryTable").innerHTML = `<thead><tr><th>Madde</th><th>Gereklilik Sayısı</th><th>Değerlendirilen</th><th>Ortalama Puan</th><th>Uyum %</th><th></th><th>Durum</th></tr></thead><tbody>` +
      rows.map(({ c, st }) => `<tr><td>${esc(clauseLabel(c))}</td><td>${st.total}</td><td>${st.n}</td><td>${st.n ? fmtNum(st.avg) : "—"}</td><td>${st.n ? fmtPct(st.pct) : "—"}</td><td><div class="minibar"><i style="width:${st.pct * 100}%;background:${barColor(st)}"></i></div></td><td><span class="status ${st.status.c}">${st.status.t}</span></td></tr>`).join("") +
      `<tr class="total"><td>GENEL TOPLAM</td><td>${TOTAL}</td><td>${all.n}</td><td>${all.n ? fmtNum(all.avg) : "—"}</td><td>${all.n ? fmtPct(all.pct) : "—"}</td><td><div class="minibar"><i style="width:${all.pct * 100}%;background:${barColor(all)}"></i></div></td><td><span class="status ${all.status.c}">${all.status.t}</span></td></tr></tbody>`;

    // charts
    if (window.Chart) {
      const labels = CLAUSES.map(c => "Md. " + c.id);
      const data = rows.map(r => Math.round(r.st.pct * 100));
      if (!radar) {
        radar = new Chart($("#radarChart"), {
          type: "radar",
          data: { labels, datasets: [
            { label: "Mevcut uyum %", data, backgroundColor: "rgba(43,79,216,.18)", borderColor: "#2b4fd8", pointBackgroundColor: "#2b4fd8" },
            { label: "Hazır eşiği (%85)", data: labels.map(() => 85), borderColor: "#1f9d6b", borderDash: [5, 4], backgroundColor: "transparent", pointRadius: 0 }
          ] },
          options: { scales: { r: { min: 0, max: 100, ticks: { stepSize: 25, callback: v => "%" + v } } }, plugins: { legend: { position: "bottom" } } }
        });
      } else { radar.data.datasets[0].data = data; radar.update(); }
      const counts = [0, 1, 2, 3, 4].map(v => ITEMS.filter(i => hasScore(i.code) && state.answers[i.code].s === v).length);
      if (!dist) {
        dist = new Chart($("#distChart"), {
          type: "bar",
          data: { labels: SCALE.map(s => s.v + " - " + s.short), datasets: [{ label: "Gereklilik sayısı", data: counts, backgroundColor: SCOLORS }] },
          options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }
        });
      } else { dist.data.datasets[0].data = counts; dist.update(); }
    }

    // top 3
    const prRank = p => ({ "YÜKSEK": 0, "ORTA": 1, "DÜŞÜK": 2 }[p] ?? 3);
    const cands = ITEMS.filter(i => hasScore(i.code) && state.answers[i.code].s <= 2)
      .sort((a, b) => prRank(state.answers[a.code].pri) - prRank(state.answers[b.code].pri) || state.answers[a.code].s - state.answers[b.code].s);
    const used = new Set(), top = [];
    for (const i of cands) { if (!used.has(i.clause)) { used.add(i.clause); top.push(i); } if (top.length === 3) break; }
    $("#top3").innerHTML = top.length ? top.map(i => {
      const a = state.answers[i.code];
      return `<li><b>${i.code}</b> ${esc(i.req)}<div class="why">Puan ${a.s} (${SCALE[a.s].short})${a.pri ? " · Öncelik " + a.pri : ""} — ${a.act ? "Aksiyon: " + esc(a.act) : "Kontrol edin: " + esc(i.q)}</div></li>`;
    }).join("") : `<li class="muted" style="list-style:none;margin-left:-20px">Puanı 0–2 olan gereklilik yok veya henüz puanlama yapılmadı.</li>`;

    // interpretation
    $("#interpretation").innerHTML = interpretation(all, rows);
  }
  function barColor(st) { return { "st-hazir": "#1f9d6b", "st-yakin": "#86b72f", "st-calisma": "#e6a122", "st-kritik": "#d9493b" }[st.status.c] || "#ccc"; }
  function interpretation(all, rows) {
    if (!all.n) return "Henüz sonuç hesaplanmadı.";
    const scored = rows.filter(r => r.st.n);
    const best = scored.reduce((a, b) => b.st.pct > a.st.pct ? b : a);
    const worst = scored.reduce((a, b) => b.st.pct <= a.st.pct ? b : a);
    const msg = {
      "Hazır": "Kuruluş genel olarak belgelendirmeye hazır görünüyor. Kalan boşluklar sürekli iyileştirme kapsamında ele alınabilir.",
      "Yakın": "Kuruluş belgelendirmeye yakın. Sistematik yapı büyük ölçüde kurulmuş; kalan boşlukların planlı biçimde kapatılması gerekiyor.",
      "Çalışma Gerekli": "Bazı uygulamalar mevcut ancak eksik veya tutarsız. Belgelendirme öncesinde kapsamlı bir hazırlık çalışması gerekiyor.",
      "Kritik": "Gerekliliklerin büyük bölümü henüz karşılanmıyor. İYS'nin temel yapı taşlarından başlanarak fazlı bir yol haritası önerilir."
    }[all.status.t];
    const gaps = ITEMS.filter(i => hasScore(i.code) && state.answers[i.code].s <= 2).length;
    const unsureCount = ITEMS.filter(i => (state.answers[i.code] || {}).u).length;
    const highP = ITEMS.filter(i => (state.answers[i.code] || {}).pri === "YÜKSEK").length;
    let h = `<p><span class="status ${all.status.c}">${all.status.t}</span> Genel uyum ${fmtPct(all.pct)}, ortalama puan ${fmtNum(all.avg)} / 4.</p><p>${msg}</p>`;
    if (scored.length > 1 && best !== worst && best.st.pct !== worst.st.pct) h += `<p>En güçlü alan: <b>${esc(clauseLabel(best.c))}</b> (${fmtPct(best.st.pct)}). En çok çalışma gereken alan: <b>${esc(clauseLabel(worst.c))}</b> (${fmtPct(worst.st.pct)}).</p>`;
    h += `<p>Puanı 0–2 olan <b>${gaps}</b> gereklilik var${highP ? `; bunlardan <b>${highP}</b> tanesi YÜKSEK öncelikli olarak işaretlendi` : ""}${unsureCount ? `. Ayrıca <b>${unsureCount}</b> madde "Emin değilim" olarak işaretlendi (0 puanla hesaplandı)` : ""}.</p>`;
    if (all.n < TOTAL) h += `<p class="muted small">Not: ${TOTAL - all.n} gereklilik henüz puanlanmadı; sonuç ön sonuçtur.</p>`;
    return h;
  }

  // ---- action plan ----
  function apItems() {
    const prRank = p => ({ "YÜKSEK": 0, "ORTA": 1, "DÜŞÜK": 2 }[p] ?? 3);
    return ITEMS.filter(i => { const a = state.answers[i.code]; return a && ((Number.isInteger(a.s) && a.s <= 2) || (a.gap && a.gap.trim())); })
      .sort((a, b) => prRank(state.answers[a.code].pri) - prRank(state.answers[b.code].pri) || (state.answers[a.code].s ?? 9) - (state.answers[b.code].s ?? 9));
  }
  function renderActionPlan() {
    const list = apItems();
    const head = ["No", "İlgili Madde", "Puan", "Öncelik", "Tespit Edilen Boşluk", "Önerilen Aksiyon", "Aksiyon Türü", "Sorumlu", "Destek Verecekler", "Başlangıç", "Hedef Bitiş", "Tamamlanma %", "Durum", "Çaba (G/A)", "Maliyet (TL)", "Notlar"];
    let html = `<thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>`;
    if (!list.length) html += `<tr><td colspan="${head.length}" class="empty">Henüz aksiyon yok. Değerlendirmede 0–2 puan verilen veya boşluk yazılan gereklilikler burada listelenir.</td></tr>`;
    list.forEach((i, n) => {
      const a = state.answers[i.code], x = act(i.code);
      const pri = a.pri ? `<span class="tag ${{ "YÜKSEK": "high", "ORTA": "mid", "DÜŞÜK": "low" }[a.pri]}">${a.pri}</span>` : "—";
      html += `<tr data-code="${i.code}">
        <td>${n + 1}</td><td><b>${i.code}</b>${a.u ? ' <span class="tag unsure">Emin değilim</span>' : ""}<div class="small muted">${esc(isFirm() ? (i.firmQ || i.req) : i.req)}</div></td>
        <td>${Number.isInteger(a.s) ? a.s : "—"}</td><td>${pri}</td>
        <td><textarea data-a="gap">${esc(a.gap || "")}</textarea></td>
        <td><textarea data-a="act">${esc(a.act || "")}</textarea></td>
        <td><select data-x="type"><option value=""></option>${ACTION_TYPES.map(t => `<option${x.type === t ? " selected" : ""}>${t}</option>`).join("")}</select></td>
        <td><input data-a="own" value="${esc(a.own || "")}"></td>
        <td><input data-x="support" value="${esc(x.support || "")}"></td>
        <td><input type="date" data-x="start" value="${esc(x.start || "")}"></td>
        <td><input type="date" data-a="due" value="${esc(a.due || "")}"></td>
        <td><input class="num" type="number" min="0" max="100" data-x="pct" value="${esc(x.pct ?? "")}"></td>
        <td><select data-x="status">${ACTION_STATUS.map(t => `<option${x.status === t ? " selected" : ""}>${t}</option>`).join("")}</select></td>
        <td><input class="num" type="number" min="0" step="0.5" data-x="effort" value="${esc(x.effort ?? "")}"></td>
        <td><input class="num" type="number" min="0" data-x="cost" value="${esc(x.cost ?? "")}"></td>
        <td><textarea data-x="notes">${esc(x.notes || "")}</textarea></td></tr>`;
    });
    $("#apTable").innerHTML = html + "</tbody>";
    renderApSummary();
  }
  let apTimer;
  function renderActionPlanDebounced() { clearTimeout(apTimer); apTimer = setTimeout(() => { if (!$("#apTable").contains(document.activeElement)) renderActionPlan(); }, 600); }
  function renderApSummary() {
    const list = apItems().map(i => act(i.code));
    const active = list.filter(x => x.status !== "İptal");
    const done = list.filter(x => x.status === "Tamamlandı").length;
    const sum = k => list.reduce((s, x) => s + (parseFloat(x[k]) || 0), 0);
    $("#apTotal").textContent = active.length;
    $("#apDone").textContent = done;
    $("#apProg").textContent = active.length ? fmtPct(done / active.length) : "%0";
    $("#apEffort").textContent = sum("effort").toLocaleString("tr-TR");
    $("#apCost").textContent = sum("cost").toLocaleString("tr-TR");
  }
  function bindActionPlan() {
    const handler = e => {
      const tr = e.target.closest("tr[data-code]"); if (!tr) return;
      const code = tr.dataset.code, t = e.target;
      if (t.dataset.a) ans(code)[t.dataset.a] = t.value;
      if (t.dataset.x) { act(code)[t.dataset.x] = t.value; if (t.dataset.x === "status" && t.value === "Tamamlandı") { act(code).pct = 100; tr.querySelector('[data-x="pct"]').value = 100; } }
      save(); renderApSummary();
    };
    $("#apTable").addEventListener("input", handler);
    $("#apTable").addEventListener("change", handler);
    $("#apTable").addEventListener("focusout", () => setTimeout(() => { if (!$("#apTable").contains(document.activeElement)) renderClause(); }, 50));
  }

  // ---- refresh ----
  function refreshAll(full = true) {
    save(); renderProgress(); renderTabs(); renderSummary(); renderActionPlanDebounced();
    if (full) { renderClause(); renderActionPlan(); }
    else {
      const st = statsFor(clauseItems(state.ui.clause));
      const h = document.querySelector(".clause-score");
      if (h) h.innerHTML = `Değerlendirilen ${st.n}/${st.total} · Ortalama ${st.n ? fmtNum(st.avg) : "—"} · Uyum ${st.n ? fmtPct(st.pct) : "—"} · <span class="status ${st.status.c}">${st.status.t}</span>`;
    }
  }

  // ---- export ----
  function exportXlsx() {
    if (!window.XLSX) { alert("Excel kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edin."); return; }
    const wb = XLSX.utils.book_new();
    const info = state.info;
    const kapak = [["ISO 56001:2024 İnovasyon Yönetim Sistemi (İYS)"], ["GAP ANALİZİ VE KONTROL LİSTESİ"], [], ["FİRMA BİLGİLERİ"]]
      .concat(FIELDS_FIRMA.map(([k, l]) => [l, info[k] || ""]), [[], ["ANALİZ BİLGİLERİ"]], FIELDS_ANALIZ.map(([k, l]) => [l, info[k] || ""]));
    addSheet(wb, "Kapak", kapak, [34, 60]);

    const all = statsFor(ITEMS);
    const oz = [["YÖNETİCİ ÖZETİ — ISO 56001 GAP ANALİZİ"], [], ["Madde", "Gereklilik Sayısı", "Değerlendirilen", "Ortalama Puan", "Uyum %", "Durum"]]
      .concat(CLAUSES.map(c => { const s = statsFor(clauseItems(c.id)); return [c.title, s.total, s.n, round2(s.avg), round2(s.pct), s.status.t]; }),
        [["GENEL TOPLAM", TOTAL, all.n, round2(all.avg), round2(all.pct), all.status.t]]);
    const ws = addSheet(wb, "Yönetici Özeti", oz, [36, 16, 15, 14, 10, 18]);
    for (let r = 4; r <= 4 + CLAUSES.length; r++) { const cell = ws["E" + r]; if (cell) cell.z = "0%"; }

    CLAUSES.forEach(c => {
      const rows = [["ISO 56001:2024 — " + c.title], [], ["No", "Madde", "Gereklilik (Standart)", "ISO 56002 Referansı", "Denetim Soruları / Açıklama", "Mevcut Durum / Kanıt", "Uyum Puanı (0-4)", "Tespit Edilen Boşluk", "Öncelik", "Önerilen Aksiyon", "Sorumlu", "Hedef Tarih"]];
      let n = 0;
      c.sections.forEach(s => {
        rows.push([s.title]);
        s.items.forEach(it => { const a = state.answers[it.code] || {}; n++;
          rows.push([n, it.code, it.req, it.ref, it.q, a.ev || "", a.u ? "0 - Emin değilim" : (Number.isInteger(a.s) ? `${a.s} - ${SCALE[a.s].short}` : ""), a.gap || "", a.pri || "", a.act || "", a.own || "", a.due || ""]); });
      });
      const st = statsFor(clauseItems(c.id));
      rows.push([], ["ÖZET"], ["Toplam Gereklilik Sayısı", st.total], ["Değerlendirilen Madde Sayısı", st.n], ["Ortalama Uyum Puanı (0-4)", round2(st.avg)], ["Uyum Yüzdesi", round2(st.pct)]);
      addSheet(wb, c.sheet.slice(0, 31), rows, [6, 8, 45, 22, 50, 40, 20, 40, 10, 40, 16, 12]);
    });

    const apHead = ["No", "İlgili Madde", "Tespit Edilen Boşluk", "Önerilen Aksiyon", "Aksiyon Türü", "Sorumlu", "Destek Verecekler", "Başlangıç", "Hedef Bitiş", "Tamamlanma %", "Durum", "Tahmini Çaba (Gün/Adam)", "Tahmini Maliyet (TL)", "Notlar"];
    const ap = [["AKSİYON PLANI — ISO 56001 BELGELENDİRMEYE HAZIRLIK YOL HARİTASI"], [], apHead]
      .concat(apItems().map((i, n) => { const a = state.answers[i.code], x = act(i.code);
        return [n + 1, i.code, a.gap || "", a.act || "", x.type || "", a.own || "", x.support || "", x.start || "", a.due || "", x.pct ? (+x.pct) / 100 : "", x.status || "", x.effort ? +x.effort : "", x.cost ? +x.cost : "", x.notes || ""]; }));
    addSheet(wb, "Aksiyon Planı", ap, [5, 10, 40, 40, 18, 16, 18, 12, 12, 12, 14, 14, 14, 30]);

    const fname = `ISO56001_GAP_${(info.firma || "Analiz").replace(/[^\wğüşöçıİĞÜŞÖÇ-]+/g, "_")}_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(wb, fname);
  }
  function addSheet(wb, name, rows, widths) {
    const ws = XLSX.utils.aoa_to_sheet(rows);
    ws["!cols"] = widths.map(w => ({ wch: w }));
    XLSX.utils.book_append_sheet(wb, ws, name);
    return ws;
  }
  const round2 = x => Math.round(x * 100) / 100;

  function exportJson() {
    const blob = new Blob([JSON.stringify(state, null, 1)], { type: "application/json" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
    a.download = `ISO56001_GAP_${(state.info.firma || "calisma").replace(/\s+/g, "_")}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function importJson(file) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const s = JSON.parse(r.result); if (!s.answers) throw 0;
        const rec = normalizeRec(s); rec.id = uid();
        store.records.unshift(rec); store.activeId = rec.id; state = rec;
        saveNow(); renderModeUI(); renderForms(); refreshAll(true); renderRecordsList();
        alert("Çalışma yeni kayıt olarak yüklendi.");
      } catch (e) { alert("Dosya okunamadı. Bu araçtan kaydedilmiş bir .json dosyası seçin."); }
    };
    r.readAsText(file);
  }

  // ---- records modal ----
  function statsForRec(rec) {
    const scored = ITEMS.filter(i => rec.answers[i.code] && Number.isInteger(rec.answers[i.code].s));
    const sum = scored.reduce((a, i) => a + rec.answers[i.code].s, 0);
    const n = scored.length, pct = n ? sum / (n * 4) : 0;
    return { n, pct, status: statusOf(pct, n) };
  }
  function renderRecordsList() {
    const list = $("#recordsList"); if (!list) return;
    list.innerHTML = store.records.map(r => {
      const st = statsForRec(r);
      const name = (r.info && r.info.firma && r.info.firma.trim()) || "Adsız firma";
      const modeLbl = (r.ui && r.ui.mode) === "consultant" ? "Danışman" : "Firma";
      const isAct = r.id === state.id;
      const dt = r.info && r.info.analizTarihi ? r.info.analizTarihi : (r.updatedAt || "").slice(0, 10);
      return `<div class="rec-row${isAct ? " active" : ""}" data-id="${r.id}">
        <div class="rec-info">
          <b>${esc(name)}</b> ${isAct ? '<span class="tag low">Aktif</span>' : ""}
          <div class="rec-meta"><span>${modeLbl} Modu</span><span>·</span><span>${dt}</span><span>·</span><span>${st.n}/${TOTAL} yanıt</span><span>·</span><span class="status ${st.status.c}">${st.n ? fmtPct(st.pct) + " · " + st.status.t : "Başlanmadı"}</span></div>
        </div>
        <div class="rec-btns">
          ${isAct ? "" : '<button class="btn primary rec-open">Aç</button>'}
          <button class="btn rec-dup">Kopyala</button>
          ${store.records.length > 1 ? '<button class="btn danger rec-del">Sil</button>' : ""}
        </div>
      </div>`;
    }).join("");
    updateFirmBadge();
  }
  function switchRecord(id) {
    const rec = store.records.find(r => r.id === id); if (!rec) return;
    store.activeId = rec.id; state = rec; saveNow();
    renderModeUI(); renderForms(); refreshAll(true); renderRecordsList();
    $("#recordsModal").hidden = true;
  }
  function createRecord(mode) {
    const rec = blank(mode);
    store.records.unshift(rec); store.activeId = rec.id; state = rec; saveNow();
    renderModeUI(); renderForms(); refreshAll(true); renderRecordsList();
    $("#recordsModal").hidden = true;
    $("#firma").scrollIntoView();
  }

  // ---- theme ----
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem(THEME_KEY, t);
    const btn = $("#btnTheme");
    if (btn) btn.textContent = t === "dark" ? "☀️" : "🌙";
    if (window.Chart) {
      const dark = t === "dark";
      const ink = dark ? "#cfd8ec" : "#5e6b80";
      const grid = dark ? "rgba(255,255,255,.1)" : "rgba(0,0,0,.08)";
      if (radar) {
        radar.options.scales.r.grid.color = grid;
        radar.options.scales.r.angleLines.color = grid;
        radar.options.scales.r.pointLabels.color = ink;
        radar.options.scales.r.ticks.color = ink;
        radar.options.scales.r.ticks.backdropColor = "transparent";
        radar.options.plugins.legend.labels.color = ink;
        radar.update();
      }
      if (dist) {
        dist.options.scales.x.ticks.color = ink;
        dist.options.scales.y.ticks.color = ink;
        dist.options.scales.x.grid.color = grid;
        dist.options.scales.y.grid.color = grid;
        dist.update();
      }
    }
  }
  function mailSummary() {
    const all = statsFor(ITEMS);
    const lines = [`ISO 56001:2024 GAP Analizi — Sonuç Özeti`, ``, `Firma: ${state.info.firma || "-"}`, `Sektör: ${state.info.sektor || "-"}`, `Analiz tarihi: ${state.info.analizTarihi || "-"}`, ``,
      `Genel uyum: ${all.n ? fmtPct(all.pct) : "-"} (${all.status.t})`, `Ortalama puan: ${all.n ? fmtNum(all.avg) : "-"} / 4`, `Değerlendirilen: ${all.n} / ${TOTAL}`, ``, `Madde bazında:`]
      .concat(CLAUSES.map(c => { const s = statsFor(clauseItems(c.id)); return `- ${c.title}: ${s.n ? fmtPct(s.pct) : "-"} (${s.status.t}) [${s.n}/${s.total}]`; }));
    location.href = `mailto:?subject=${encodeURIComponent("ISO 56001 GAP Analizi Sonuçları - " + (state.info.firma || ""))}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  // ---- init ----
  function init() {
    $("#statReq").textContent = TOTAL;
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
    renderModeUI(); renderForms(); bindPanel(); bindActionPlan();
    document.querySelectorAll(".mbtn[data-mode]").forEach(b => b.addEventListener("click", () => { state.ui.mode = b.dataset.mode; save(); renderModeUI(); updateFirmBadge(); renderClause(); renderActionPlan(); }));
    $("#btnTheme").addEventListener("click", () => applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark"));
    $("#btnRecords").addEventListener("click", () => { renderRecordsList(); $("#recordsModal").hidden = false; });
    $("#closeRecords").addEventListener("click", () => { $("#recordsModal").hidden = true; });
    $("#recordsModal").addEventListener("click", e => { if (e.target.id === "recordsModal") $("#recordsModal").hidden = true; });
    $("#newFirmRec").addEventListener("click", () => createRecord("firm"));
    $("#newConsRec").addEventListener("click", () => createRecord("consultant"));
    $("#modalFileJson").addEventListener("change", e => { if (e.target.files[0]) { importJson(e.target.files[0]); e.target.value = ""; $("#recordsModal").hidden = true; } });
    $("#recordsList").addEventListener("click", e => {
      const row = e.target.closest(".rec-row"); if (!row) return;
      const id = row.dataset.id;
      if (e.target.classList.contains("rec-open")) switchRecord(id);
      else if (e.target.classList.contains("rec-dup")) {
        const src = store.records.find(r => r.id === id); if (!src) return;
        const copy = normalizeRec(JSON.parse(JSON.stringify(src))); copy.id = uid();
        copy.info.firma = ((copy.info.firma || "Adsız firma") + " (Kopya)").trim();
        store.records.unshift(copy); store.activeId = copy.id; state = copy;
        saveNow(); renderModeUI(); renderForms(); refreshAll(true); renderRecordsList();
      } else if (e.target.classList.contains("rec-del")) {
        if (store.records.length <= 1 || !confirm("Bu kayıt kalıcı olarak silinecek. Emin misiniz?")) return;
        store.records = store.records.filter(r => r.id !== id);
        if (state.id === id) { state = store.records[0]; store.activeId = state.id; renderModeUI(); renderForms(); refreshAll(true); }
        saveNow(); renderRecordsList();
      }
    });
    $("#clauseTabs").addEventListener("click", e => { const t = e.target.closest(".tab"); if (!t) return; state.ui.clause = t.dataset.c; save(); renderTabs(); renderClause(); });
    $("#toggleDetails").addEventListener("change", renderClause);
    $("#onlyEmpty").addEventListener("change", renderClause);
    const go = d => { const i = CLAUSES.findIndex(c => c.id === state.ui.clause) + d;
      if (i >= CLAUSES.length) { location.hash = "#ozet"; return; }
      if (i < 0) return; state.ui.clause = CLAUSES[i].id; save(); renderTabs(); renderClause(); $("#degerlendirme").scrollIntoView(); };
    $("#prevClause").addEventListener("click", () => go(-1));
    $("#nextClause").addEventListener("click", () => go(1));
    $("#btnXlsx").addEventListener("click", exportXlsx);
    $("#btnPrint").addEventListener("click", () => window.print());
    $("#btnJson").addEventListener("click", exportJson);
    $("#fileJson").addEventListener("change", e => e.target.files[0] && importJson(e.target.files[0]));
    $("#btnMail").addEventListener("click", mailSummary);
    $("#btnReset").addEventListener("click", () => { if (confirm("Aktif kayıttaki tüm yanıtlar ve firma bilgileri silinecek. Emin misiniz?")) { const id = state.id; const fresh = blank(state.ui.mode); fresh.id = id; const idx = store.records.findIndex(r => r.id === id); store.records[idx] = fresh; state = fresh; saveNow(); renderModeUI(); renderForms(); refreshAll(true); } });
    refreshAll(true);
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
  }
  document.addEventListener("DOMContentLoaded", init);
})();
