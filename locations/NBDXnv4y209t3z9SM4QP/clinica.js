/* Tema y paginas propias para UNA subcuenta. Solo se enciende en las subcuentas de LOCS. Sin llaves: usa la sesion del usuario conectado. */
(function () {
  "use strict";
  if (window.__clinicaUI) return; window.__clinicaUI = 1;
  var LOCS = ["NBDXnv4y209t3z9SM4QP"];
  function loc() { var m = location.pathname.match(/\/location\/([A-Za-z0-9]+)/); return m && m[1]; }
  function on() { return LOCS.indexOf(loc()) !== -1; }
  var C = window.__clinica = { loc: loc, on: on };

  /* ---------- colores ---------- */
  var V = {
    "--primary-25": "#FDF5F3", "--primary-50": "#FBECEE", "--primary-100": "#F3DEDD", "--primary-200": "#E9C3C9", "--primary-300": "#DDAEAF",
    "--primary-400": "#CF5A88", "--primary-500": "#C23A72", "--primary-600": "#B5215F", "--primary-700": "#97194E", "--primary-800": "#7A143F", "--primary-900": "#5B1233",
    "--app-shell-brand": "#B5215F", "--blue": "#B5215F", "--primary": "#B5215F", "--blue-600": "#B5215F", "--custom-primary": "#B5215F", "--custom-link-color": "#B5215F",
    "--custom-primary-border-color": "rgba(181,33,95,.14)", "--sidebar-bg-color": "#5B1233", "--sidebar-collapse-li-bg-color": "#7A143F", "--loader-color": "#5B1233", "--sidebar-parent-active-li-bg-color": "rgba(181,33,95,.12)"
  };
  var R = "html.gr-ui body ";
  function r(sel, css) { return sel.split(",").map(function (s) { return R + s.trim(); }).join(",") + "{" + css + "}"; }
  var CSS = "html.gr-ui{" + Object.keys(V).map(function (k) { return k + ":" + V[k] + "!important"; }).join(";") + "}" + [
    /* menu izquierdo */
    r("#sidebar-v2, #sidebar-v2 .default-bg-color, #sidebar-v2 .lead-connector, #sidebar-v2 nav", "background-color:#5B1233!important"),
    r("#sidebar-v2 a, #sidebar-v2 a span, #sidebar-v2 a p", "color:#FBEFEA!important;opacity:1!important"),
    r("#sidebar-v2 a img, #sidebar-v2 a svg", "opacity:.95!important"),
    r("#sidebar-v2 nav a:hover", "background-color:#73193F!important"),
    r("#sidebar-v2 a.active, #sidebar-v2 a.exact-active, #sidebar-v2 a[class*='bg-gray-9'], #sidebar-v2 a.gr-on", "background-color:#B5215F!important;box-shadow:inset 4px 0 0 #F3DEDD!important"),
    r("#sidebar-v2.gr-page a.active:not(.gr-item), #sidebar-v2.gr-page a.exact-active:not(.gr-item)", "background-color:transparent!important;box-shadow:none!important"),
    r("#location-switcher-sidbar-v2, #sidebar-v2 #globalSearchOpener, #sidebar-v2 input", "background-color:#73193F!important;color:#FBEFEA!important"),
    r("#location-switcher-sidbar-v2 *", "color:#FBEFEA!important"),
    r("#sidebar-v2 p.border-b", "border-color:rgba(243,222,221,.35)!important"),
    r("#sidebar-v2 .agency-logo-container", "position:relative!important;overflow:hidden;background:#FDF5F3!important;border-radius:10px;margin:8px 8px 12px!important;height:52px!important;width:auto!important"),
    r("#sidebar-v2 .agency-logo-container *", "visibility:hidden!important"),
    r("#sidebar-v2 .agency-logo-container::after", "content:var(--gr-name);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:600 18px 'Playfair Display',Georgia,serif;color:#B5215F;white-space:nowrap"),
    /* encabezado y fondos */
    r("header.hl_header", "box-shadow:0 1px 0 #F3DEDD!important"),
    r(".hl_topbar-tabs .active, .hl_header .active, .hl_topbar-tabs a.exact-active", "color:#B5215F!important;border-color:#B5215F!important"),
    r(".hl_header .topmenu-navitem.active, .hl_header .topmenu-navitem:hover", "color:#B5215F!important;border-color:#B5215F!important"),
    r(".hl_header--controls .btn-circle, .hl_header .btn-circle", "background-color:#5B1233!important;border-color:#5B1233!important;color:#fff!important"),
    r(".opportunityPage, .hl_wrapper, .contacts-list-view-container, #location-dashboard, #dashboard-wrapper, #conversations-layout, #conversations-content, .bg-\\[\\#ECEEF2\\]", "background-color:#FDF5F3!important"),
    r(".flex.h-full.flex-col.gap-3", "background-color:#FDF5F3!important"),
    r("#record-details-lhs, #record-details-lhs .hr-tabs-nav, #record-details-lhs > div.sticky, .bg-\\[\\#F7F9FD\\], .conversation-panel, .bg-contacts-panel", "background-color:#FFFBFA!important"),
    r("#record-details-lhs .hr-collapse-item__header", "background-color:#F3DEDD!important"),
    r("#record-details-lhs .hr-collapse-item__header *", "color:#5B1233!important"),
    r(".bg-blue-500, .bg-blue-600, .bg-primary, .btn-primary, .btn-blue", "background-color:#B5215F!important;border-color:#B5215F!important"),
    r(".text-blue-500, .text-blue-600, .text-primary", "color:#B5215F!important"),
    r(".border-blue-500, .border-blue-600, .border-primary", "border-color:#B5215F!important"),
    r(".hr-avatar", "--n-color:#F3DEDD"),
    /* azules escritos a mano por la plataforma */
    r(".text-primary-600, .text-primary-700, .data-count-badge, .crm-opportunities-count, div.count, span.hl-tabs__label, .n-base-selection-input__content, #customizations-button, #import-btn-label, #location_dashboard-text-new_da, .hr-button--text-type .hr-text", "color:#97194E!important"),
    r("[class*='text-[#004EEB]'], [class*='text-[#155EEF]'], [class*='text-[#1570EF]']", "color:#97194E!important"),
    r("[class*='bg-[#155EEF]'], [class*='bg-[#004EEB]'], .bg-primary-600, .hl_header .bg-primary-50 > div:last-child", "background-color:#B5215F!important"),
    r(".bg-primary-25, .bg-primary-50, .data-count-badge, div.count, [class*='bg-[#EFF4FF]']", "background-color:#FBECEE!important"),
    r(".border-primary-300, .border-primary-600, [class*='border-[#84ADFF]'], #customizations-button, .n-base-selection__state-border, .n-base-selection__border", "border-color:#DDAEAF!important"),
    r("svg.text-primary-600, svg.text-primary-700, #customizations-button svg, #import-btn svg, #icon-team-inbox, #icon-team-inbox svg", "color:#97194E!important;stroke:#97194E!important"),
    r("svg.text-primary-600 path, svg.text-primary-700 path, #customizations-button svg path, #import-btn svg path, #icon-team-inbox svg path", "stroke:#97194E!important"),
    r(".hl-tabs__tab.active, .hl-tabs__tab--active, .tab-active, .crm-opportunities-smartlist-tab.active", "border-color:#B5215F!important"),
    r(".hr-avatar__container, .lv-avatar, #avatar-default", "background-color:#F3DEDD!important;color:#5B1233!important"),
    r("input[type=radio], input[type=checkbox]", "accent-color:#B5215F!important"),
    r("input[type=radio]:checked, .n-radio-input:checked", "background-color:#B5215F!important;border-color:#B5215F!important"),
    r(".tabulator-page.active", "color:#97194E!important;border-color:#DDAEAF!important;background:#FBECEE!important"),
    r(".bar .view.active::after, .view.active::after", "background-color:#B5215F!important"),
    r(".n-radio-input__state-border, .n-radio__dot-wrapper, .n-radio", "--n-dot-color-active:#B5215F!important;--n-box-shadow-active:inset 0 0 0 1px #B5215F!important"),
    r(".n-base-selection", "--n-border-active:1px solid #DDAEAF!important;--n-border-focus:1px solid #DDAEAF!important;--n-border-hover:1px solid #DDAEAF!important;--n-border:1px solid #DDAEAF!important"),
    /* oportunidades */
    r(".stageHeaderBg", "background:#F3DEDD!important;border:0!important;border-top:4px solid #B5215F!important;border-radius:8px!important"),
    r(".stageHeaderBg *", "color:#5B1233!important"),
    r(".crm-opportunities-card", "border:1px solid #F0DDD8!important;border-left:4px solid #DDAEAF!important;border-radius:10px!important;box-shadow:0 1px 2px rgba(91,18,51,.06)!important"),
    r(".crm-opportunities-card:hover", "border-left-color:#B5215F!important;box-shadow:0 4px 12px rgba(91,18,51,.12)!important"),
    /* tablas */
    r(".tabulator .tabulator-header, .tabulator .tabulator-header .tabulator-col", "background-color:#F3DEDD!important;color:#5B1233!important"),
    r(".tabulator .tabulator-header *", "color:#5B1233!important"),
    r(".tabulator .tabulator-row:hover", "background-color:#FBECEE!important"),
    /* agenda */
    r(".fc .fc-col-header-cell, .fc .fc-timegrid-axis", "background-color:#FDF5F3!important"),
    r(".fc .fc-day-today", "background-color:#FBECEE!important"),
    r(".n-button--primary-type", "--n-color:#B5215F!important;--n-color-hover:#97194E!important;--n-color-pressed:#7A143F!important;--n-color-focus:#97194E!important;--n-border:1px solid #B5215F!important")
  ].join("\n");
  /* ---------- espanol: idioma nativo de la plataforma + lo que ella deja en ingles ---------- */
  var ES = { "Ask AI": "Pregúntale a la IA", "Dashboard": "Tablero", "AI Agents": "Agentes de IA", "Automation": "Automatización", "Sites": "Sitios", "Settings": "Configuración", "Memberships": "Membresías", "Media Storage": "Archivos", "Reputation": "Reputación", "Reporting": "Informes", "App Marketplace": "Aplicaciones", "Search": "Buscar", "Opportunities": "Oportunidades", "Clientes Potenciales": "Oportunidades", "Clientes potenciales": "Oportunidades", "Contacts": "Contactos", "Launchpad": "Inicio rápido", "Import": "Importar", "Add oportunidad": "Agregar oportunidad", "Add opportunity": "Agregar oportunidad", "Open opportunities": "Oportunidades abiertas",
    "List": "Lista", "Manage fields": "Campos", "Value:": "Valor:", "Smart Lists": "Listas inteligentes", "Bulk Actions": "Acciones en lote", "Custom Fields": "Campos", "Tasks": "Tareas", "Companies": "Empresas", "Forecast": "Pronóstico", "Pipelines": "Embudos", "Secuencia": "Embudos",
    "Contenido multimedia Unidad de almacenamiento": "Archivos", "Contenido multimedia Unidad / dispositivo de almacenamiento": "Archivos", "Aplicaciones del mercado": "Aplicaciones", "Suscripciones": "Membresías", "Contact Details": "Datos del contacto", "All fields": "Campos", "Actions": "Acciones", "Owner": "Responsable", "Followers": "Seguidores", "Unassigned": "Sin asignar",
    "First name": "Nombre", "Last name": "Apellido", "Phone": "Teléfono", "Date of birth": "Fecha de nacimiento", "Contact source": "Origen", "Contact type": "Tipo de contacto", "Conversations": "Conversaciones", "Activity": "Actividad", "Customize": "Personalizar", "Today": "Hoy", "Contact": "Contacto",
    "Calendar view": "Calendario", "Appointment list view": "Lista de citas", "Calendar settings": "Ajustes del calendario", "Week view": "Semana", "Manage view": "Filtros de vista", "View by type": "Ver por tipo", "All": "Todo", "Appointments": "Citas", "Blocked slots": "Horas bloqueadas", "Filters": "Filtros", "Calendars": "Calendarios", "Groups": "Grupos", "Meetings": "Citas", "New": "Nueva" };
  var RXS = [[/^(\d+) opportunities$/, "$1 pacientes"], [/^(\d+) clientes potenciales$/, "$1 en este embudo"], [/^Advanced filters( \(\d+\))?$/, "Filtros$1"], [/^Sort( \(\d+\))?$/, "Ordenar$1"], [/^(\d+) opportunity$/, "$1 paciente"]];
  function palabras() {
    var zones = document.querySelectorAll("#sidebar-v2 nav, header.hl_header, .opportunityPage, .contacts-list-view-container, #record-details-lhs, .central-panel, #fc-calendar-container-v2, nav.bg-white"), i, n, w, v, t;
    for (i = 0; i < zones.length; i++) {
      w = document.createTreeWalker(zones[i], NodeFilter.SHOW_TEXT);
      while ((n = w.nextNode())) {
        v = n.nodeValue; t = v.trim(); if (!t || t.length > 70 || n.parentElement.closest(".crm-opportunities-card-title,.tabulator-cell,input,textarea,[contenteditable]")) continue;
        var to = Object.prototype.hasOwnProperty.call(ES, t) ? ES[t] : null;
        if (!to) RXS.forEach(function (x) { if (!to && x[0].test(t)) to = t.replace(x[0], x[1].replace("$1", function () { return "$1"; })); });
        if (to && to !== t) n.nodeValue = v.replace(t, to);
      }
      Array.prototype.forEach.call(zones[i].querySelectorAll("input[placeholder]"), function (x) { if (/^Search (clientes potenciales|opportunities)$/.test(x.placeholder)) x.placeholder = "Buscar paciente"; if (/^Search fields/.test(x.placeholder)) x.placeholder = "Buscar campo"; });
    }
  }
  function idioma(y) {
    try {
      var i = document.querySelector("#app").__vue_app__.config.globalProperties.$i18n;
      if (y && i.locale !== "es") { C.prev = C.prev || i.locale; i.locale = "es"; }
      if (!y && C.prev) { i.locale = C.prev; C.prev = null; }
    } catch (e) { }
  }
  function tema() {
    var h = document.documentElement, y = on(); if (!h) return;
    if (h.classList.contains("gr-ui") !== y) h.classList.toggle("gr-ui", y);
    var s = document.getElementById("gr-ui-css");
    idioma(y);
    if (!y) { if (s) s.remove(); return; }
    palabras();
    if (!s) { s = document.createElement("style"); s.id = "gr-ui-css"; s.textContent = CSS; (document.head || h).appendChild(s); }
    var name = C.name;
    if (!name) { var sw = document.getElementById("location-switcher-sidbar-v2"), w = sw && document.createTreeWalker(sw, NodeFilter.SHOW_TEXT), t; while (w && (t = w.nextNode())) if (t.nodeValue.trim()) { name = t.nodeValue.trim(); break; } }
    ["hl_header--help-icon"].forEach(function (id) { var e = document.getElementById(id); if (e && !e.dataset.gr) { e.dataset.gr = 1; e.style.setProperty("background", "#5B1233", "important"); } });
    if (name) { C.name = name; h.style.setProperty("--gr-name", JSON.stringify(name)); }
  }
  tema(); setInterval(tema, 500); window.addEventListener("routeChangeEvent", tema); window.addEventListener("popstate", tema);
})();

/* Datos y marco de las paginas propias. Lee y escribe con la sesion del usuario conectado; sin llaves. */
(function () {
  "use strict";
  var C = window.__clinica; if (!C || C.api) return;
  var S = "https://services.leadconnectorhq.com", TZ = "America/Santo_Domingo";
  C.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  C.money = function (n) { n = Number(n) || 0; return "RD$" + n.toLocaleString("en-US", { minimumFractionDigits: Math.abs(n % 1) > 0.001 ? 2 : 0, maximumFractionDigits: 2 }); };
  C.money2 = function (n) { return "RD$" + (Number(n) || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  C.partes = function (d) { var o = {}; new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hourCycle: "h23" }).formatToParts(d || new Date()).forEach(function (p) { o[p.type] = p.value; }); return o; };
  C.sello = function (d) { var p = C.partes(d); return p.day + "/" + p.month + "/" + p.year + " " + p.hour + ":" + p.minute; };
  C.hora12 = function (h, m) { return (h % 12 || 12) + ":" + String(m).padStart(2, "0") + (h < 12 ? " am" : " pm"); };
  C.norm = function (s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim(); };
  C.sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  var tok = null, exp = 0;
  function leerToken() {
    return new Promise(function (ok, no) {
      var q = indexedDB.open("firebaseLocalStorageDb");
      q.onerror = function () { no(new Error("sesion")); };
      q.onsuccess = function () {
        try {
          var g = q.result.transaction("firebaseLocalStorage").objectStore("firebaseLocalStorage").getAll();
          g.onsuccess = function () { var v = (g.result || []).map(function (x) { return x.value; }).find(function (v) { return v && v.stsTokenManager; }); q.result.close(); v ? ok(v.stsTokenManager.accessToken) : no(new Error("sesion")); };
          g.onerror = function () { no(new Error("sesion")); };
        } catch (e) { no(new Error("sesion")); }
      };
    });
  }
  async function token(force) {
    if (!force && tok && exp - Date.now() / 1000 > 60) return tok;
    tok = await leerToken(); try { exp = JSON.parse(atob(tok.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).exp; } catch (e) { exp = Date.now() / 1000 + 300; }
    return tok;
  }
  C.api = async function (m, u, b) {
    var last = "", r, t, j;
    for (var i = 0; i < 4; i++) {
      try { r = await fetch(S + u, { method: m, headers: { "token-id": await token(i > 0 && r && r.status === 401), Version: "2021-07-28", channel: "APP", source: "WEB_USER", "Content-Type": "application/json" }, body: b ? JSON.stringify(b) : undefined }); }
      catch (e) { last = e.message === "sesion" ? "Tu sesión se venció. Recarga la página." : "No hay conexión. Revisa el internet y vuelve a intentar."; if (m !== "GET" && e.message !== "sesion") break; await C.sleep(700 * (i + 1)); continue; }
      if (r.status === 401 || r.status === 429 || (r.status >= 500 && m === "GET")) { last = "El sistema no respondió (" + r.status + "). Vuelve a intentar."; await C.sleep(900 * (i + 1)); continue; }
      t = await r.text(); try { j = JSON.parse(t); } catch (e) { j = {}; }
      if (r.status >= 400) throw new Error("No se pudo guardar: " + ([].concat(j.message || r.status).join(", ")));
      return j;
    }
    throw new Error(last || "No hay conexión. Revisa el internet y vuelve a intentar.");
  };
  var meta = null;
  C.meta = function () {
    if (meta) return meta;
    meta = (async function () {
      var l = C.loc(), a = await Promise.all([C.api("GET", "/opportunities/pipelines?locationId=" + l), C.api("GET", "/locations/" + l + "/customFields?model=opportunity"), C.api("GET", "/locations/" + l + "/customFields?model=contact"), C.api("GET", "/locations/" + l + "/customValues"), C.api("GET", "/calendars/?locationId=" + l), C.api("GET", "/calendars/groups?locationId=" + l)]);
      var o = { pip: {}, of: {}, ofn: {}, cf: {}, cv: {}, cals: [] }, g = {};
      a[0].pipelines.forEach(function (p) { var st = {}, inv = {}; p.stages.forEach(function (s) { st[s.name] = s.id; inv[s.id] = s.name; }); o.pip[p.name] = { id: p.id, st: st, inv: inv, orden: p.stages.map(function (s) { return s.name; }) }; });
      a[1].customFields.forEach(function (f) { if (f.model !== "opportunity") return; o.of[f.name] = f.id; o.ofn[f.id] = f.name; });
      a[2].customFields.forEach(function (f) { if (f.model !== "opportunity") o.cf[f.name] = f.id; });
      a[3].customValues.forEach(function (v) { o.cv[v.name] = v.value; });
      (a[5].groups || []).forEach(function (x) { g[x.id] = x.name; });
      o.cals = a[4].calendars.map(function (c) { return { id: c.id, name: c.name, suc: g[c.groupId] || "", min: c.slotDuration * (c.slotDurationUnit === "hours" ? 60 : 1) || 60, horas: Array.isArray(c.openHours) ? c.openHours : [] }; });
      o.sucs = Object.keys(g).map(function (k) { return g[k]; }).sort();
      if (!o.pip.Pagos || !o.pip.Pacientes) throw new Error("Falta el embudo de Pagos en esta cuenta.");
      return o;
    })();
    meta.catch(function () { meta = null; });
    return meta;
  };
  var quien = null;
  C.usuario = async function () {
    if (quien) return quien;
    try { var u = await window.AppUtils.Utilities.getCurrentUser(); quien = (u.name || [u.firstName, u.lastName].filter(Boolean).join(" ")).trim().replace(/(^|\s)\S/g, function (x) { return x.toUpperCase(); }); } catch (e) { }
    return quien || "Recepción";
  };
  /* ---- pagos ---- */
  var encima = {};   /* lo que acabo de guardar, mientras la busqueda de la plataforma se pone al dia */
  function leerOpp(o, M) {
    var f = {}; (o.customFields || []).forEach(function (c) { var n = M.ofn[c.id]; if (n) f[n] = c.fieldValueString != null ? c.fieldValueString : (c.fieldValue != null ? c.fieldValue : (c.value != null ? c.value : (c.field_value || ""))); });
    return { id: o.id, cid: o.contactId || (o.contact && o.contact.id), name: (o.contact && o.contact.name) || String(o.name || "").replace(/^.* · /, ""), et: o.pipelineStageId, val: Number(o.monetaryValue) || 0, f: f, creado: o.createdAt };
  }
  C.todas = async function (pip) {
    var M = await C.meta(), out = [], page = 1, r;
    do { r = await C.api("POST", "/opportunities/search", { locationId: C.loc(), limit: 100, page: page, filters: [{ field: "pipeline_id", operator: "eq", value: M.pip[pip].id }] }); out = out.concat(r.opportunities || []); page++; } while ((r.opportunities || []).length === 100 && page < 20);
    return out.map(function (o) { var x = leerOpp(o, M); x.et = M.pip[pip].inv[x.et]; return x; });
  };
  C.pagos = async function () {
    var l = await C.todas("Pagos"), now = Date.now();
    Object.keys(encima).forEach(function (id) {
      var e = encima[id], x = l.find(function (y) { return y.id === id; });
      if (now > e.hasta) { delete encima[id]; return; }
      if (!x) { l.push(e.p); return; }
      x.et = e.p.et; Object.assign(x.f, e.p.f);
    });
    l.forEach(function (p) { var e = encima[p.id]; if (e) e.p.name = p.name || e.p.name; });
    return l.filter(function (p) { return p.et; });
  };
  C.pago = async function (id) { var M = await C.meta(), r = await C.api("GET", "/opportunities/" + id), x = leerOpp(r.opportunity, M); x.et = M.pip.Pagos.inv[x.et]; return x; };
  C.guardarPago = async function (p, etapa, campos) {
    var M = await C.meta(), b = { customFields: Object.keys(campos || {}).map(function (n) { return { id: M.of[n], field_value: campos[n] }; }) };
    if (etapa === "Confirmado" && !(campos || {})["Fecha del pago"]) b.customFields.push({ id: M.of["Fecha del pago"], field_value: C.sello() });
    if (etapa) { b.pipelineId = M.pip.Pagos.id; b.pipelineStageId = M.pip.Pagos.st[etapa]; }
    await C.api("PUT", "/opportunities/" + p.id, b);
    var v = await C.pago(p.id); if (etapa && v.et !== etapa) throw new Error("El cambio no quedó guardado. Vuelve a intentar.");
    v.name = p.name || v.name; encima[p.id] = { p: v, hasta: Date.now() + 45000 }; return v;
  };
  C.crearPago = async function (d) {
    var M = await C.meta(), r; if (d.et === "Confirmado" && !d.f["Fecha del pago"]) d.f["Fecha del pago"] = C.sello(); r = await C.api("POST", "/opportunities/", { locationId: C.loc(), pipelineId: M.pip.Pagos.id, pipelineStageId: M.pip.Pagos.st[d.et], contactId: d.cid, name: (d.f.Concepto === "Depósito de la cita" ? "Depósito" : d.f.Concepto) + " · " + d.name, status: "open", monetaryValue: d.val, customFields: Object.keys(d.f).map(function (n) { return { id: M.of[n], field_value: d.f[n] }; }) });
    var p = { id: r.opportunity.id, cid: d.cid, name: d.name, et: d.et, val: d.val, f: Object.assign({}, d.f) }; encima[p.id] = { p: p, hasta: Date.now() + 45000 }; return p;
  };
  C.etiqueta = async function (cid, pon, quita) {
    if (quita && quita.length) await C.api("DELETE", "/contacts/" + cid + "/tags", { tags: quita });
    if (pon && pon.length) await C.api("POST", "/contacts/" + cid + "/tags", { tags: pon });
  };
  /* "RD$500.37 · Banreservas · ref. 40817 · Nombre · 17/12/2026 08:52" */
  C.leerAviso = function (s) {
    if (!s) return null; var o = { monto: 0, banco: "", ref: "", nombre: "", hora: "", txt: s }, ya = false;
    String(s).split(" · ").forEach(function (t) { t = t.trim(); if (/^RD\$/.test(t)) o.monto = parseFloat(t.replace(/[^\d.]/g, "")); else if (/^ref\./i.test(t)) o.ref = t.replace(/^ref\.\s*/i, ""); else if (/^\d\d\/\d\d\/\d{4}/.test(t)) { o.hora = t; ya = true; } else if (!o.banco) o.banco = t; else if (!ya) o.nombre = t; });
    return o;
  };
  /* lo que encontro la IA al revisar la foto del comprobante ("ok|ojo|mal · texto"). El repetido se calcula aqui, con los pagos de la cuenta. */
  C.veredicto = function (p, lista) {
    var c = C.leerAviso(p.f["Comprobante"]), ia = String(p.f["Revisión con IA"] || ""), k = ia.split(" · ")[0], t = ia.split(" · ").slice(1).join(" · ");
    var dup = c && c.ref && (lista || []).find(function (q) { return q.id !== p.id && q.et !== "Rechazado" && q.et !== "Esperando pago" && q.f["Referencia"] === c.ref && C.norm(q.f["Banco"]) === C.norm(c.banco); });
    if (dup) return { k: "mal", t: "Este comprobante ya se usó en el pago de " + dup.name + ". La misma referencia no puede pagar dos citas.", dup: dup };
    if (!c) return { k: "falta", t: "Todavía no llega la foto del comprobante." };
    if (["ok", "ojo", "mal"].indexOf(k) < 0) return { k: "falta", t: "La IA todavía no ha revisado este comprobante." };
    return { k: k, t: t };
  };
  C.esDeposito = function (p) { return /^dep[oó]sito/i.test(p.f["Concepto"] || ""); };
  C.alConfirmar = async function (p) {           /* lo que pasa despues de confirmar un deposito */
    if (!C.esDeposito(p)) return;
    var r = await C.api("GET", "/contacts/" + p.cid + "/appointments"), now = Date.now();
    var citas = (r.events || []).filter(function (e) { return (e.appointmentStatus || e.appoinmentStatus) === "new"; });
    await C.etiqueta(p.cid, null, ["depósito pagado"]); await C.etiqueta(p.cid, ["depósito pagado"]);
    for (var i = 0; i < citas.length; i++) await C.api("PUT", "/calendars/events/appointments/" + citas[i].id, { appointmentStatus: "confirmed", toNotify: false, ignoreFreeSlotValidation: true, ignoreDateRange: true });
    return citas.length;
  };
  /* ---- clientes ---- */
  C.contacto = async function (cid, canal) { var M = await C.meta(); await C.api("PUT", "/contacts/" + cid, { customFields: [{ id: M.cf["Último contacto"], field_value: C.sello() + " · " + canal + " · " + await C.usuario() }] }); };
  C.sumaCompra = async function (cid, nombre, monto) {
    var M = await C.meta(), c = (await C.api("GET", "/contacts/" + cid)).contact, v = (c.customFields || []).find(function (x) { return x.id === M.cf["Compras"]; });
    await C.api("PUT", "/contacts/" + cid, { customFields: [{ id: M.cf["Compras"], field_value: C.sello().slice(0, 10) + " · " + nombre + " · " + monto + (v && v.value ? "\n" + v.value : "") }] }); await C.etiqueta(cid, ["cliente"]);
  };
  /* numeros que suben hasta su valor */
  var previo = {}, FMT = { n: function (n) { return String(Math.round(n)); }, rd: function (n) { return C.money(Math.round(n)); }, d: function (n) { return Math.round(n) + " días"; } };
  C.anima = function (caja, desde0) {
    var q = matchMedia("(prefers-reduced-motion: reduce)").matches; caja.querySelectorAll("[data-n]").forEach(function (b) {
      var a = +b.dataset.n, k = b.dataset.k, f = FMT[b.dataset.f], i = desde0 ? 0 : previo[k] || 0, t0 = performance.now(); previo[k] = a; if (q || i === a || document.hidden) { b.textContent = (f.fin || f)(a); return; } b.textContent = f(i);
      (function paso(t) { var x = Math.min(1, Math.max(0, (t - t0) / 750)); x = 1 - Math.pow(1 - x, 3); b.textContent = f(i + (a - i) * x); if (x < 1 && b.isConnected) requestAnimationFrame(paso); else b.textContent = (f.fin || f)(a); })(t0);
    });
  };

  /* ---------- marco de las paginas ---------- */
  var PAG = C.paginas = {}, abierta = null, KEY = "gr-pagina";
  var IC = { ficha: '<circle cx="8" cy="6.5" r="3"/><path d="M2.5 16.5a5.5 5.5 0 0 1 11 0"/><path d="M15.5 7v5M13 9.5h5"/>', pagos: '<path d="M4 3h12v14l-2-1.3L12 17l-2-1.3L8 17l-2-1.3L4 17z"/><path d="M7 7h6M7 10.5h6"/>', leales: '<path d="M10 16.5S3.5 12.6 3.5 8A3.5 3.5 0 0 1 10 6.2 3.5 3.5 0 0 1 16.5 8c0 4.6-6.5 8.5-6.5 8.5z"/>', whatsapp: '<path d="M3 17l1.2-3.6A7 7 0 1 1 7 16.2z"/><path d="M7.6 8.6h4.8M7.6 11.2h3"/>', como: '<circle cx="5" cy="5" r="2"/><circle cx="15" cy="10" r="2"/><circle cx="5" cy="15" r="2"/><path d="M7 5h3a3 3 0 0 1 3 3M7 15h3a3 3 0 0 0 3-3"/>' };
  function menu() {
    var nav = document.querySelector("#sidebar-v2"), base = document.getElementById("sb_payments"), y = C.on();
    if (!y) { document.querySelectorAll(".gr-item").forEach(function (e) { e.remove(); }); if (base) base.style.display = ""; cerrar(); return; }
    if (!nav || !base) { if (abierta) marcar(); return; }
    base.style.setProperty("display", "none", "important");
    var antes = base;
    ["ficha", "pagos", "leales", "whatsapp", "como"].forEach(function (k) {
      var id = "sb_gr_" + k, a = document.getElementById(id);
      if (!PAG[k]) return;
      if (!a) {
        a = base.cloneNode(true); a.id = id; a.removeAttribute("meta"); a.href = "#"; a.className = a.className.replace(/\b(active|exact-active)\b/g, "") + " gr-item"; a.style.display = "";
        var im = a.querySelector("img,svg"), sv = document.createElement("span"); sv.className = "gr-ic"; sv.innerHTML = '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + "</svg>"; if (im) im.replaceWith(sv);
        a.querySelector(".nav-title").textContent = PAG[k].menu; a.title = PAG[k].menu;
        a.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); C.abrir(k); }, true);
        antes.after(a);
      }
      antes = a;
    });
    marcar();
  }
  function marcar() {
    var nav = document.querySelector("#sidebar-v2"); if (nav) nav.classList.toggle("gr-page", !!abierta);
    document.querySelectorAll(".gr-item").forEach(function (a) { a.classList.toggle("gr-on", a.id === "sb_gr_" + abierta); });
    var ap = document.getElementById("gr-app"); if (ap && nav) { var w = Math.round(nav.getBoundingClientRect().right); if (innerWidth < 700) w = Math.min(w, innerWidth - 340 < 0 ? 0 : w); ap.style.left = w + "px"; }
  }
  C.abrir = function (k, arg) {
    if (!PAG[k] || !C.on()) return; var ap = document.getElementById("gr-app");
    if (abierta && PAG[abierta].salir) PAG[abierta].salir();
    if (!ap) { ap = document.createElement("div"); ap.id = "gr-app"; document.body.appendChild(ap); }
    abierta = k; try { sessionStorage.setItem(KEY, k); } catch (e) { }
    ap.innerHTML = '<header class="gr-top"><div><h1>' + C.esc(PAG[k].titulo) + "</h1><p>" + C.esc(PAG[k].sub) + '</p></div><div class="gr-acc"></div></header><main class="gr-main"></main>';
    marcar(); PAG[k].pintar(ap.querySelector(".gr-main"), ap.querySelector(".gr-acc"), arg);
  };
  function cerrar() { if (!abierta) return; if (PAG[abierta].salir) PAG[abierta].salir(); abierta = null; try { sessionStorage.removeItem(KEY); } catch (e) { } var ap = document.getElementById("gr-app"); if (ap) ap.remove(); marcar(); }
  C.cerrar = cerrar; C.abierta = function () { return abierta; };
  /* GoHighLevel a veces borra solo el filtro de su agenda y la deja vacia: al entrar se vuelven a marcar las cabinas que la persona tenia (o todas) */
  var ag = { desde: 0, toco: 0, paso: 0 }, uid, AG = /\/calendars\/view\/?$/;
  function filtro() { try { return JSON.parse(localStorage.getItem("fc_filters_industry_type_" + C.loc() + "_meetings_" + uid)) || {}; } catch (e) { return {}; } }
  /* la agenda lee el filtro de tres lugares: el servidor, fc_filters y una copia (calendars:view:settings). Si la copia dice otra cosa, al abrir borra el filtro */
  async function guardaFiltro(f) {
    var L = C.loc(), KC = "calendars:view:settings:" + L + ":" + uid, c;
    await C.api("POST", "/calendars/user-settings/features", { calendarFilters: { meetings: f }, userId: uid, locationId: L });
    localStorage.setItem("fc_filters_industry_type_" + L + "_meetings_" + uid, JSON.stringify(f));
    try { c = JSON.parse(localStorage.getItem(KC) || "null"); if (c && c.settings) { c.settings.calendarFilters = Object.assign({}, c.settings.calendarFilters, { meetings: f }); c.at = Date.now(); localStorage.setItem(KC, JSON.stringify(c)); } } catch (e) { }
  }
  var propio = 0;   /* hora del ultimo cambio de pagina hecho por reabrir: ese cambio no cierra el panel que la persona tenga abierto */
  async function reabrir(ids) {             /* sale y vuelve a la agenda dentro de la misma pagina: la agenda se monta de nuevo con el filtro guardado */
    var R = document.querySelector("#app").__vue_app__.config.globalProperties.$router, b = "/v2/location/" + C.loc() + "/calendars/";
    propio = Date.now(); sessionStorage.setItem("gr-agenda-" + C.loc(), Date.now()); await R.push(b + "appointments"); await C.sleep(600); propio = Date.now(); await R.push(b + "view?calendar_ids=" + ids.join(",")); propio = Date.now();
  }
  function cuantas(f) { return (f.calendarIds || []).length + (f.userIds || []).length + (f.groupIds || []).length; }
  C.agenda = async function () {
    var L = C.loc(), k = "gr-agenda-" + L, t, r, f, M, ids, aqui = AG.test(location.pathname);
    if (!uid) { t = JSON.parse(atob((await token()).split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))); uid = t.user_id || t.sub; } if (!uid) return;
    if (aqui && cuantas(filtro())) return;
    r = await C.api("GET", "/calendars/user-settings/" + L + "/" + uid + "/features");   /* antes venia en location-settings; GoHighLevel lo movio */ (function b(o) { if (o && typeof o === "object") { if (o.calendarFilters && o.calendarFilters.meetings) f = o.calendarFilters.meetings; else Object.keys(o).forEach(function (q) { if (!f) b(o[q]); }); } })(r);
    f = f || {}; if (!aqui && cuantas(f)) return; if (aqui && (ag.toco || Date.now() - (+sessionStorage.getItem(k) || 0) < 6000)) return;
    M = await C.meta(); t = (localStorage.getItem(k) || "").split(","); ids = M.cals.map(function (c) { return c.id; }); if (ids.some(function (x) { return t.indexOf(x) >= 0; })) ids = ids.filter(function (x) { return t.indexOf(x) >= 0; });
    if (!cuantas(f)) f = { activeView: f.activeView || "calendar", userIds: [], calendarIds: ids, groupIds: [], appointmentStatuses: f.appointmentStatuses || [], paymentStatuses: f.paymentStatuses || [] };
    await guardaFiltro(f);
    if (aqui && AG.test(location.pathname) && !ag.toco && !abierta) await reabrir(f.calendarIds || []);
  };
  function vigilaAgenda() {
    if (abierta || !AG.test(location.pathname)) { ag.desde = 0; return; }   /* con Pagos u otro panel encima no se toca la agenda; al cerrarlo se vuelve a revisar */ var t = Date.now(), n; if (!ag.desde) { ag = { desde: t, toco: 0, paso: 0 }; return; }
    if (ag.toco && uid) { n = filtro().calendarIds || []; if (n.length) localStorage.setItem("gr-agenda-" + C.loc(), n.join(",")); else localStorage.removeItem("gr-agenda-" + C.loc()); return; }
    if (ag.paso < 2 && t - ag.desde > [3000, 8000][ag.paso]) { ag.paso++; C.agenda().catch(function () { }); }
  }
  /* agenda por sucursal: un selector en la barra de la agenda. Guarda en el filtro de la persona las cabinas de esa sucursal y recarga (la agenda lee ese filtro, no el enlace) */
  async function quienSoy() { if (!uid) { var t = JSON.parse(atob((await token()).split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))); uid = t.user_id || t.sub; } return uid; }
  function cabinas(M, s) { return M.cals.filter(function (c) { return !s || c.suc === s; }).map(function (c) { return c.id; }).sort(); }
  /* al montarse, la agenda a veces escribe primero la seleccion vieja y se corrige sola en 2 a 5 s; otras veces deja el filtro VACIO y no se corrige.
     Despues de cada cambio se vigila: vacio 0,4 s seguido (cuando se corrige sola nunca pasa por vacio) = se vuelve a guardar y a montar (hasta 2 veces); distinto pero con cabinas = se espera hasta 6 s */
  async function quedo(ids) {
    var quiero = ids.slice().sort().join(","), t0 = Date.now(), vacio = 0, bien = 0, f, n, d;
    while (Date.now() - t0 < 6000) {
      await C.sleep(250); d = fechaAgenda(); if (fijo && d && d !== fijo) { await volverA(fijo); bien = 0; } d = altura >= 0 && rollo(); if (d && Math.abs(d.scrollTop - altura) > 2) { d.scrollTop = altura; if (d.scrollTop < altura - 2) altura = d.scrollTop; } f = filtro(); n = (f.calendarIds || []).slice().sort().join(",");
      if (n === quiero) { bien = bien || Date.now(); vacio = 0; if (Date.now() - t0 > 1800 && Date.now() - bien > 700) return true; } else bien = 0;
      if (!cuantas(f)) { vacio = vacio || Date.now(); if (Date.now() - t0 > 1200 && Date.now() - vacio > 400) return false; } else vacio = 0;
    }
    return (filtro().calendarIds || []).slice().sort().join(",") === quiero;
  }
  /* al montarse de nuevo la agenda abre en hoy, y a veces se monta dos veces: mientras se asienta se vuelve a la fecha que la persona estaba viendo, con las flechas de la propia agenda (sirve en dia, semana y mes). Si la persona toca la agenda, manda ella */
  function fechaAgenda() { var e = document.querySelector(".fc .fc-day[data-date]:not(.fc-day-other)") || document.querySelector(".fc [data-date]"); return e ? e.getAttribute("data-date") : ""; }
  function rollo() { var e = document.querySelector(".fc .fc-timegrid-body"); while (e && !(e.scrollHeight > e.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(e).overflowY))) e = e.parentElement; return e; }   /* la zona de horas que se desplaza */
  async function volverA(dia) {
    var i, d, antes, b, g; for (i = 0; i < 60 && !fechaAgenda(); i++) await C.sleep(100);
    for (i = 0; i < 400; i++) {
      d = fechaAgenda(); if (!d || d === dia || (antes && (d > dia) !== (antes > dia))) return; antes = d;
      b = document.querySelector('button[aria-label="Siguiente"],button[aria-label="Next"]'); if (!b) return; g = b.parentElement.querySelectorAll("button"); (d < dia ? b : g[0]).click();
      for (g = 0; g < 20 && fechaAgenda() === d; g++) await C.sleep(25);
    }
  }
  var objetivo = null, fijo = "", altura = -1;
  document.addEventListener("pointerdown", function (e) { if (e.target.closest && !e.target.closest("#gr-suc")) { fijo = ""; altura = -1; } }, true);
  document.addEventListener("wheel", function () { altura = -1; }, { capture: true, passive: true });
  C.verSucursal = async function (s) {
    var L = C.loc(), M = await C.meta(), ids = cabinas(M, s), f, i; await quienSoy(); if (!uid || !ids.length) return;
    f = filtro(); f = { activeView: f.activeView || "calendar", userIds: [], calendarIds: ids, groupIds: [], appointmentStatuses: f.appointmentStatuses || [], paymentStatuses: f.paymentStatuses || [] };
    objetivo = s; fijo = fechaAgenda(); f.calendarIds = ids = M.cals.filter(function (c) { return !s || c.suc === s; }).sort(function (a, b) { return a.name < b.name ? -1 : 1; }).map(function (c) { return c.id; }); i = rollo(); altura = i ? i.scrollTop : -1;
    try {
      await guardaFiltro(f); localStorage.setItem("gr-agenda-" + L, ids.join(","));
      for (i = 0; i < 3 && !abierta; i++) { await reabrir(ids); if (await quedo(ids)) break; await guardaFiltro(f); }
    } finally { objetivo = null; fijo = ""; altura = -1; }
    C.avisar(s ? "Agenda de " + s + "." : "Agenda de las dos sucursales.");
  };
  var poniendo = false, MM = null;
  function sucActual(M) { if (objetivo != null) return objetivo; var ids = (filtro().calendarIds || []).slice().sort().join(","), a = M.sucs.find(function (s) { return cabinas(M, s).join(",") === ids; }); return a != null ? a : ids === cabinas(M, "").join(",") ? "" : "otra"; }
  function selectorSucursal() {
    if (!AG.test(location.pathname) || poniendo) return; var b = document.getElementById("customizations-button"), w = document.getElementById("gr-suc");
    if (!b || (w && w.nextElementSibling === b && !w.querySelector("select").disabled && (!MM || !uid || w.dataset.act === sucActual(MM)))) return; poniendo = true;
    Promise.all([C.meta(), quienSoy()]).then(function (r) {
      var M = MM = r[0], act = sucActual(M);
      if (w) w.remove(); w = document.createElement("label"); w.id = "gr-suc"; w.className = "gr-suc"; w.dataset.act = act;
      w.innerHTML = "<span>Sucursal</span><select aria-label=\"Sucursal de la agenda\">" + M.sucs.map(function (s) { return '<option value="' + C.esc(s) + '"' + (act === s ? " selected" : "") + ">" + C.esc(s) + "</option>"; }).join("") + '<option value=""' + (act === "" ? " selected" : "") + ">Las dos sucursales</option>" + (act === "otra" ? '<option value="otra" selected disabled>Mi selección de cabinas</option>' : "") + "</select>";
      w.querySelector("select").addEventListener("change", function (e) { e.target.disabled = true; C.verSucursal(e.target.value).catch(function (x) { e.target.disabled = false; C.avisar(x.message, true); }); });
      var bb = document.getElementById("customizations-button"); if (bb) bb.parentNode.insertBefore(w, bb);
    }).catch(function () { }).then(function () { poniendo = false; });
  }
  document.addEventListener("pointerdown", function (e) { if (ag.desde && !(e.target.closest && e.target.closest("#sidebar-v2, #gr-suc"))) ag.toco = 1; }, true);
  C.ir = function (ruta) { cerrar(); try { document.querySelector("#app").__vue_app__.config.globalProperties.$router.push("/v2/location/" + C.loc() + ruta); } catch (e) { location.href = "/v2/location/" + C.loc() + ruta; } };
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("#sidebar-v2 a"); if (a && !a.classList.contains("gr-item")) cerrar(); var l = e.target.closest && e.target.closest("[data-gr-ir]"); if (l) { e.preventDefault(); C.ir(l.getAttribute("data-gr-ir")); } }, true);
  var ruta = location.pathname; setInterval(function () { if (location.pathname !== ruta) { var de = ruta; ruta = location.pathname; if (abierta && C.lista && de.indexOf("/location/") > 0 && Date.now() - propio > 2000) cerrar(); } menu(); if (C.on()) { vigilaAgenda(); selectorSucursal(); } }, 600);
  C.avisar = function (t, mal) { var d = document.createElement("div"); d.className = "gr-toast" + (mal ? " mal" : ""); d.setAttribute("role", "status"); d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, mal ? 7000 : 4000); };
  C.arranca = function () {                       /* al recargar vuelve a la pagina donde estaba */
    var k = null; try { k = sessionStorage.getItem(KEY); } catch (e) { }
    var n = 0, t = setInterval(function () { n++; if (document.getElementById("sb_payments") && C.on()) { clearInterval(t); menu(); setTimeout(function () { C.lista = true; }, 6000); C.agenda().catch(function () { }); if (k && PAG[k] && !abierta) C.abrir(k); } if (n > 120) clearInterval(t); }, 500);
  };

  var st = document.createElement("style"); st.id = "gr-app-css"; st.textContent = [
    "#gr-app{position:fixed;top:0;right:0;bottom:0;left:224px;z-index:998;background:#FDF5F3;color:#3A2A30;font:14px/1.5 Inter,system-ui,sans-serif;display:flex;flex-direction:column;overflow:hidden}",
    "#gr-app *{box-sizing:border-box}#gr-app h1{font:600 25px/1.2 Georgia,'Times New Roman',serif;color:#5B1233;margin:0}#gr-app h2{font:600 18px/1.3 Georgia,'Times New Roman',serif;color:#5B1233;margin:0}#gr-app h3{font-size:14px;font-weight:600;margin:0;color:#3A2A30}#gr-app p{margin:0}",
    ".gr-top{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 28px;background:#fff;border-bottom:1px solid #F3DEDD;flex-wrap:wrap}.gr-top p{color:#6F5B64;margin-top:3px!important}.gr-acc{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.gr-main{flex:1;overflow:auto;padding:22px 28px 40px}",
    "#gr-app button,#gr-app select,#gr-app input,#gr-app textarea{font:inherit}.gr-b{border:1px solid #DDAEAF;background:#fff;color:#7A143F;border-radius:8px;padding:8px 14px;font-weight:600!important;cursor:pointer;min-height:38px}.gr-b:hover{background:#FBECEE}.gr-b.p{background:#B5215F;border-color:#B5215F;color:#fff}.gr-b.p:hover{background:#97194E}.gr-b.r{border-color:#E3B4B4;color:#A12F2F}.gr-b.s{padding:5px 11px;min-height:32px;font-size:13px!important}.gr-b:disabled{opacity:.5;cursor:default}",
    "#gr-app :focus-visible{outline:2px solid #B5215F;outline-offset:2px}.gr-sel,.gr-in{border:1px solid #E3C9C7;border-radius:8px;background:#fff;color:#3A2A30;padding:8px 10px;min-height:38px}",
    ".gr-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}.gr-card{background:#fff;border:1px solid #F0DDD8;border-radius:12px}.gr-tile{padding:15px 18px}.gr-tile span{color:#6F5B64;font-size:13px}.gr-tile b{display:block;font:700 25px/1.3 Inter,system-ui,sans-serif;letter-spacing:-.02em;color:#5B1233;margin:3px 0}.gr-tile.hot{background:#B5215F;border-color:#B5215F}.gr-tile.hot *{color:#fff!important}",
    ".gr-sec{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:26px 0 12px;flex-wrap:wrap}.gr-sec p{color:#6F5B64}.gr-chip{display:inline-flex;align-items:center;gap:5px;border-radius:99px;padding:3px 10px;font-size:12px;font-weight:600;background:#F3DEDD;color:#5B1233;white-space:nowrap}.gr-chip.ok{background:#DDF0E6;color:#1F6043}.gr-chip.mal{background:#FBE9E9;color:#A12F2F}.gr-chip.ojo{background:#FDF0D9;color:#7A5210}.gr-chip.g{background:#F2ECEA;color:#6B5760}",
    ".gr-toast{position:fixed;right:24px;bottom:24px;z-index:100000;background:#1F6043;color:#fff;padding:12px 18px;border-radius:10px;font:500 14px Inter,system-ui,sans-serif;max-width:420px;box-shadow:0 8px 24px rgba(0,0,0,.2)}.gr-toast.mal{background:#A12F2F}",
    ".gr-vacio{padding:26px;text-align:center;color:#6F5B64}.gr-err{padding:18px 20px;background:#FBE9E9;border:1px solid #F0C9C9;border-radius:12px;color:#7E2424;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap}.gr-ic{width:20px;height:20px;margin-right:8px;color:#FBEFEA;flex:none}.gr-link{color:#97194E;font-weight:600;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}",
    ".gr-suc{display:inline-flex;align-items:center;gap:8px;font:500 14px Inter,system-ui,sans-serif;color:#6F5B64;white-space:nowrap}.gr-suc select{border:1px solid #DDAEAF;border-radius:8px;background:#fff;color:#5B1233;font:600 14px Inter,system-ui,sans-serif;height:37px;padding:0 10px;cursor:pointer}.gr-suc select:focus-visible{outline:2px solid #B5215F;outline-offset:2px}",
    "@media(max-width:760px){.gr-top{padding:14px 16px}.gr-main{padding:16px}}"
  ].join("\n"); (document.head || document.documentElement).appendChild(st);
})();

;(function(){var C=window.__clinica;if(C)C.FLUJOS=[{"id":"R1","g":"Recepción","n":"R1 · Mensaje nuevo y seguimiento","on":1,"reply":1,"t":{"tag":"mensaje nuevo"},"cuando":"Una paciente escribe por primera vez.","porque":"Muchas preguntan el precio y no vuelven a escribir. Aquí nadie tiene que acordarse de buscarlas. Si contesta o reserva, los mensajes se detienen.","s":[["mover","Entra al embudo","Mensaje nuevo"],["w","Esperar 2 horas","hours",2],["wa","Primer seguimiento","Hola {{contact.first_name}}, ¿pudiste ver lo que te mandé? Si quieres, te digo qué horarios hay libres esta semana."],["w","Esperar 1 día","days",1],["wa","Segundo seguimiento","Hola {{contact.first_name}}, ¿te quedó alguna duda sobre el servicio? Te la respondo por aquí."],["w","Esperar 2 días","days",2],["wa","Último seguimiento","{{contact.first_name}}, no te escribo más por ahora. Cuando quieras tu cita, mándame un mensaje y la buscamos."],["tag","Queda en la lista para más adelante","reactivar"]]},{"id":"R2","g":"Recepción","n":"R2 · Pide hablar con una persona","on":1,"t":{"tag":"pide una persona"},"cuando":"La paciente pide una persona, o el asistente no sabe la respuesta.","porque":"El asistente no inventa. Cuando algo no le toca, se calla y le pasa la conversación a recepción.","s":[["salir","Detener el seguimiento automático","R1"],["wa","Avisar a la paciente","Claro, {{contact.first_name}}. Le paso tu mensaje a una persona del equipo y te escribe por aquí."],["tarea","Contestar a {{contact.name}} por WhatsApp","Pidió hablar con una persona. El asistente ya no le responde. Lee el chat y contéstale."]]},{"id":"R3","g":"Recepción","n":"R3 · Ficha de paciente nueva","on":1,"t":{"forms":["ficha"]},"cuando":"Una paciente nueva llena su ficha, desde su teléfono o en la tablet de recepción.","porque":"Sus datos y su historial de salud quedan en el expediente antes de la primera cita, sin papel.","s":[["tag","Marcar la ficha completa","ficha completa"],["wa","Confirmar que llegó la ficha","Gracias, {{contact.first_name}}. Ya tenemos tu ficha en tu expediente. Si te queda alguna duda antes de tu cita, escríbeme por aquí."]]},{"id":"C1","g":"Citas y depósito","n":"C1 · Cita apartada","on":1,"t":{"ap":"new"},"cuando":"Se aparta un horario en la agenda.","porque":"La cita entra sin confirmar. El horario se le guarda a la paciente mientras paga el depósito.","s":[["salir","Detener el seguimiento de mensaje nuevo","R1"],["untag","Quitar el depósito anterior","depósito pagado"],["tag","Marcar la cita","cita reservada"],["mover","Pasar a Cita reservada","Cita reservada"],["wa","Pedir el depósito","Listo, {{contact.first_name}}. Te aparté esta cita: {{appointment.start_time}}. Para confirmarla, el depósito es de RD${{custom_values.depsito_de_la_cita}}. Transfiere a la cuenta de la clínica en Popular, Banreservas o BHD y mándame la foto del comprobante."],["tag","Empezar a esperar el depósito","depósito pendiente"]]},{"id":"C2","g":"Citas y depósito","n":"C2 · Recordar el depósito y liberar el horario","on":1,"t":{"tag":"depósito pendiente"},"cuando":"La cita quedó apartada y el depósito no ha llegado.","porque":"Un horario guardado sin pagar es un horario que otra paciente no puede tomar.","s":[["w","Esperar 1 hora","hours",1],["si","¿Ya pagó?",[["Pagó","depósito pagado",[["untag","Quitar la espera","depósito pendiente"]]],["Mandó comprobante","comprobante enviado",[["untag","Dejar de esperar: el comprobante ya está en Pagos","depósito pendiente"]]]],"Todavía no",[["wa","Recordar el depósito","Hola {{contact.first_name}}, tu horario sigue apartado. Cuando pagues el depósito, la cita queda confirmada."],["w","Esperar 3 horas","hours",3],["si","¿Pagó después del recordatorio?",[["Pagó","depósito pagado",[["untag","Quitar la espera","depósito pendiente"]]],["Mandó comprobante","comprobante enviado",[["untag","Dejar de esperar: el comprobante ya está en Pagos","depósito pendiente"]]]],"No pagó",[["wa","Avisar que se libera el horario","{{contact.first_name}}, como el depósito no llegó, liberé el horario. Si todavía quieres tu cita, escríbeme y buscamos otro."],["tarea","Liberar el horario de {{contact.name}}","No pagó el depósito. Cancela la cita en la agenda para que otra paciente pueda tomarla."]]]]]]},{"id":"C3","g":"Citas y depósito","n":"C3 · Comprobante recibido","on":1,"t":{"tag":"comprobante enviado"},"cuando":"La paciente manda la foto de su transferencia.","porque":"La IA revisa la foto, pero una foto no prueba que el dinero entró. Por eso una persona lo confirma en Pagos.","s":[["wa","Avisar que se está revisando","Recibí tu comprobante, {{contact.first_name}}. Lo revisamos y te confirmo la cita por aquí."],["tarea","Confirmar el depósito de {{contact.name}}","La IA ya revisó el comprobante. En Pagos, mira lo que encontró, revisa que el dinero esté en la cuenta del banco y confírmalo."],["w","Esperar 30 minutos","minutes",30],["si","¿Ya se confirmó?",[["Sí","depósito pagado",[["untag","Quitar el pendiente","comprobante enviado"]]]],"Todavía no",[["tarea","Recordar el depósito de {{contact.name}}","Lleva 30 minutos en Depósitos por verificar. La paciente está esperando su confirmación."]]]]},{"id":"C4","g":"Citas y depósito","n":"C4 · Depósito verificado","on":1,"t":{"tag":"depósito pagado"},"cuando":"Recepción confirma el depósito en Pagos.","porque":"La paciente recibe la confirmación al momento, sin que nadie la escriba.","s":[["salir","Detener los recordatorios del depósito","C2"],["untag","Quitar el pendiente","depósito pendiente"],["mover","Pasar a Depósito pagado","Depósito pagado"],["wa","Confirmar la cita","Recibimos tu depósito, {{contact.first_name}}. Tu cita está confirmada."]]},{"id":"C5","g":"Citas y depósito","n":"C5 · Consentimiento según el servicio","on":1,"t":{"tag":"depósito pagado"},"cuando":"La cita quedó confirmada.","porque":"Cada servicio tiene su propio consentimiento. La paciente lo firma desde el teléfono antes de llegar y la firma queda en su expediente.","s":[["tag","Marcar que falta la firma","consentimiento pendiente"],["campo","Consentimiento: enviado","Consentimiento","Enviado"],["si","¿Qué servicio es?",[["Láser",{"f":"Servicio","v":"Láser"},[["wa","Consentimiento de láser","{{contact.first_name}}, antes de tu cita lee y firma tu consentimiento de láser. Te toma un minuto desde el teléfono: https://api.leadconnectorhq.com/widget/form/z6SoNyjekV5MfZeojwZG"]]],["Facial",{"f":"Servicio","v":"Facial"},[["wa","Consentimiento facial","{{contact.first_name}}, antes de tu cita lee y firma tu consentimiento del tratamiento facial. Te toma un minuto desde el teléfono: https://api.leadconnectorhq.com/widget/form/RfXyMz0Jko4CKjLM59OI"]]],["Corporal",{"f":"Servicio","v":"Corporal"},[["wa","Consentimiento corporal","{{contact.first_name}}, antes de tu cita lee y firma tu consentimiento del tratamiento corporal. Te toma un minuto desde el teléfono: https://api.leadconnectorhq.com/widget/form/bUbgaqyZKRX2MNcamFip"]]]],"Otro servicio",[["wa","Consentimiento general","{{contact.first_name}}, antes de tu cita lee y firma tu consentimiento. Te toma un minuto desde el teléfono: https://api.leadconnectorhq.com/widget/form/Jz5gqE2AsG6xLoJEJWdY"]]]]},{"id":"C6","g":"Citas y depósito","n":"C6 · Recordatorios de la cita","on":1,"t":{"ap":"confirmed"},"cuando":"La cita pasa a confirmada.","porque":"Quien no puede venir avisa con tiempo y ese horario se puede ofrecer a otra paciente.","s":[["antes","Esperar hasta 24 horas antes",24],["wa","Recordatorio del día anterior","Hola {{contact.first_name}}, te recuerdo tu cita: {{appointment.start_time}}. Responde SÍ para confirmar o CAMBIAR si necesitas otro horario."],["antes","Esperar hasta 2 horas antes",2],["wa","Recordatorio del mismo día","{{contact.first_name}}, tu cita es hoy a las {{appointment.only_start_time}}. Llega 10 minutos antes. ¡Te esperamos!"]]},{"id":"C7","g":"Citas y depósito","n":"C7 · Depósito rechazado","on":1,"t":{"tag":"depósito rechazado"},"cuando":"Recepción rechaza el depósito en Pagos.","porque":"La cita no se confirma con una foto. La paciente se entera y puede mandar el comprobante correcto.","s":[["untag","Quitar la marca","depósito rechazado"],["wa","Avisar que no se confirmó","{{contact.first_name}}, no pude confirmar tu depósito con ese comprobante. Revisa tu transferencia y mándame el comprobante otra vez."]]},{"id":"C8","g":"Citas y depósito","n":"C8 · Consentimiento firmado","on":1,"t":{"forms":["laser","facial","corporal","general"]},"cuando":"La paciente firma un consentimiento desde su teléfono.","porque":"Recepción ve en la ficha que ya firmó, sin buscar papeles. La firma queda guardada con la fecha.","s":[["untag","Quitar que falta la firma","consentimiento pendiente"],["tag","Marcar firmado","consentimiento firmado"],["campo","Consentimiento: firmado","Consentimiento","Firmado"],["nota","Dejar constancia en la ficha","Firmó el consentimiento desde su teléfono. La firma está en la ficha, en la sección Consentimientos."]]},{"id":"C9","g":"Citas y depósito","n":"C9 · Falta firmar el consentimiento","on":1,"t":{"ap":"confirmed"},"cuando":"Falta un día para la cita y la paciente no ha firmado.","porque":"Nadie pasa a cabina sin consentimiento firmado. Recepción se entera un día antes, no cuando la paciente ya llegó.","s":[["w","Esperar 10 minutos","minutes",10],["antes","Esperar hasta 24 horas antes",24],["si","¿Ya firmó el consentimiento?",[["Falta firmar","consentimiento pendiente",[["tarea","Pedirle a {{contact.name}} que firme el consentimiento","La cita es el {{appointment.start_time}} y todavía no ha firmado. Mándale el enlace otra vez o pídele que lo firme al llegar, antes de pasar a cabina."],["wa","Recordar el consentimiento","{{contact.first_name}}, todavía falta tu firma en el consentimiento de tu cita. Te toma un minuto: está en el mensaje que te mandé cuando confirmamos tu depósito."]]]],"Ya firmó",[]]]},{"id":"D1","g":"Después de la cita","n":"D1 · Asistió","on":1,"t":{"ap":"showed"},"cuando":"Recepción marca que la paciente vino.","porque":"Un solo clic en la agenda pone en marcha todo lo que viene después.","s":[["mover","Pasar a Asistió","Asistió"],["wa","Agradecer la visita","Gracias por venir, {{contact.first_name}}. Si tienes alguna duda sobre el cuidado de tu piel estos días, escríbeme por aquí."],["tag","Marcar asistencia","asistió"]]},{"id":"D2","g":"Después de la cita","n":"D2 · No asistió","on":1,"t":{"ap":"noshow"},"cuando":"Recepción marca que la paciente no vino.","porque":"Escribirle el mismo día ayuda a recuperar la cita.","s":[["mover","Pasar a Por reagendar","Por reagendar"],["tag","Marcar la falta","no asistió"],["w","Esperar 15 minutos","minutes",15],["wa","Ofrecer otro horario","Hola {{contact.first_name}}, hoy no pudimos verte. ¿Quieres que te busque otro horario esta semana?"],["w","Esperar 1 día","days",1],["si","¿Respondió?",[["Sí","respondió",[["tag","Marcar que quiere volver","quiere volver"]]]],"No",[["tarea","Contactar a {{contact.name}}","No vino a su cita y no respondió el mensaje."]]]]},{"id":"D3","g":"Después de la cita","n":"D3 · Canceló y quiere volver después","on":1,"t":{"ap":"cancelled"},"cuando":"Se cancela una cita.","porque":"Una cita cancelada no es una paciente perdida. El sistema pregunta para cuándo quiere volver y, si no contesta, le escribe al mes.","s":[["tag","Marcar la cancelación","canceló"],["mover","Pasar a Volver más adelante","Volver más adelante"],["wa","Preguntar para cuándo","{{contact.first_name}}, cancelé tu cita. ¿Para qué fecha te gustaría volver? Me lo anoto y te escribo."],["w","Esperar 30 días","days",30],["wa","Escribirle al mes","Hola {{contact.first_name}}, hace un mes cancelaste tu cita. ¿Te busco otro horario?"],["w","Esperar 2 días","days",2],["si","¿Respondió?",[["Sí","respondió",[["tag","Marcar que quiere volver","quiere volver"]]]],"No",[["tarea","Contactar a {{contact.name}}","Canceló hace un mes y no respondió."]]]]},{"id":"D4","g":"Después de la cita","n":"D4 · Pagó el tratamiento","on":1,"t":{"tag":"pagó"},"cuando":"Recepción registra el pago del tratamiento.","porque":"La paciente sabe que su pago quedó anotado, y el embudo separa a quien ya pagó de quien todavía no.","s":[["mover","Pasar a Pagó","Pagó"],["wa","Dar las gracias por el pago","Gracias, {{contact.first_name}}. Tu pago quedó registrado. Si necesitas algo, escríbeme por aquí."]]},{"id":"D5","g":"Después de la cita","n":"D5 · Pedir la reseña","on":1,"reply":1,"t":{"tag":"asistió"},"cuando":"La paciente vino a su cita.","porque":"Las reseñas de Google ayudan a que otras pacientes elijan la clínica. El mejor momento para pedirla es el mismo día.","s":[["w","Esperar 2 horas","hours",2],["wa","Pedir la reseña","{{contact.first_name}}, ¿cómo te fue hoy? Si te gustó, me ayudas mucho con una reseña: {{custom_values.enlace_de_resea}}"],["w","Esperar 3 días","days",3],["wa","Recordar la reseña","Hola {{contact.first_name}}, por si se te pasó, este es el enlace para la reseña: {{custom_values.enlace_de_resea}}. Si ya la dejaste, gracias."]]},{"id":"D6","g":"Después de la cita","n":"D6 · Invitar a una amiga","on":1,"reply":1,"t":{"tag":"pagó"},"cuando":"La paciente ya pagó su tratamiento.","porque":"Una paciente contenta es quien mejor recomienda.","s":[["w","Esperar 2 días","days",2],["wa","Pedir el referido","Hola {{contact.first_name}}, si una amiga quiere probar, pásale este chat y la atiendo. ¿Hay alguien que te haya preguntado?"],["w","Esperar 7 días","days",7],["wa","Recordar el referido","{{contact.first_name}}, si alguna amiga se animó, mándame su nombre y le escribo de tu parte."]]},{"id":"D7","g":"Después de la cita","n":"D7 · Le quedan sesiones","on":1,"t":{"tag":"paquete con sesiones"},"cuando":"La paciente compró un paquete y le quedan sesiones.","porque":"Las sesiones pagadas que no se usan terminan en reclamos. Aquí se reservan a tiempo.","s":[["w","Esperar 3 semanas","days",21],["wa","Ofrecer la próxima sesión","Hola {{contact.first_name}}, te quedan {{contact.sesiones_restantes}} sesiones en tu paquete. ¿Reservamos la próxima?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["tag","Marcar que quiere volver","quiere volver"]]]],"No",[["tarea","Contactar a {{contact.name}}","Le quedan sesiones pagadas y no ha reservado."]]]]},{"id":"D8","g":"Después de la cita","n":"D8 · Ya toca volver","on":1,"reply":1,"t":{"tag":"pagó"},"cuando":"La paciente paga un tratamiento.","porque":"La paciente vuelve cuando le toca, aunque no se acuerde.","s":[["w","Esperar 12 semanas","days",84],["wa","Avisar que ya toca","Hola {{contact.first_name}}, ya pasaron 12 semanas desde tu último tratamiento. ¿Te busco un horario para el próximo?"],["w","Esperar 2 semanas","days",14],["wa","Segundo aviso","{{contact.first_name}}, todavía tengo espacio estas semanas. Dime qué día te queda mejor."]]},{"id":"D9","g":"Después de la cita","n":"D9 · Volver a escribir a quien se enfrió","on":1,"reply":1,"t":{"tag":"reactivar"},"cuando":"Una paciente preguntó y nunca reservó.","porque":"Ya mostró interés. Un mensaje al mes siguiente cuesta menos que un anuncio nuevo.","s":[["w","Esperar 30 días","days",30],["wa","Volver a escribir","Hola {{contact.first_name}}, hace un mes preguntaste por un servicio. ¿Todavía te interesa? Te digo qué horarios hay."],["w","Esperar 4 días","days",4],["wa","Último mensaje","{{contact.first_name}}, aquí estoy cuando quieras tu cita. Solo mándame un mensaje."],["mover","Pasar a Volver más adelante","Volver más adelante"]]},{"id":"D10","g":"Después de la cita","n":"D10 · Llegó la fecha que pidió","on":1,"t":{"tag":"dio fecha para volver"},"cuando":"La paciente canceló y dijo para cuándo quiere volver.","porque":"Si dice \"en marzo\", nadie tiene que acordarse. El sistema guarda la fecha y le escribe ese día.","s":[["salir","Detener el mensaje de los 30 días","D3"],["fecha","Tomar la fecha de su ficha","{{contact.fecha_para_volver}}"],["hasta","Esperar hasta ese día, a las 9 am",9],["untag","Quitar la marca de la fecha","dio fecha para volver"],["wa","Escribirle el día que pidió","Hola {{contact.first_name}}, quedé en escribirte por estos días. ¿Te busco un horario?"],["w","Esperar 2 días","days",2],["si","¿Respondió?",[["Sí","respondió",[["tag","Marcar que quiere volver","quiere volver"]]]],"No",[["tarea","Contactar a {{contact.name}}","Había pedido volver por estos días y no respondió."]]]]},{"id":"P1","g":"Campañas","n":"P1 · Láser de temporada","on":0,"reply":0,"t":{"tag":"campaña láser"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña láser\".","porque":"El láser funciona por sesiones. Conviene empezar varias semanas antes de la fecha en que se quiere el resultado.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, si quieres llegar con la piel lista a tus próximos planes, este es buen momento para empezar el láser. ¿Qué zona te interesa?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Láser de temporada."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, el láser va por sesiones, por eso conviene empezar con tiempo. ¿Te paso el precio de la zona que quieres?"],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P2","g":"Campañas","n":"P2 · Hidrafacial","on":0,"reply":0,"t":{"tag":"campaña hidrafacial"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña hidrafacial\".","porque":"Es un servicio fácil de repetir y sirve para que una paciente nueva conozca la clínica.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, ¿cuándo fue tu última limpieza profunda? Tengo horarios para Hidrafacial esta semana. ¿Te aparto uno?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Hidrafacial."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, el Hidrafacial limpia e hidrata en una sola visita. ¿Te digo qué días hay libres?"],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P3","g":"Campañas","n":"P3 · Peeling","on":0,"reply":0,"t":{"tag":"campaña peeling"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña peeling\".","porque":"Sirve para pacientes que preguntan por manchas o marcas.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, si te preocupan las manchas o la textura de la piel, te podemos evaluar para un peeling. ¿Quieres que te busque una cita?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Peeling."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, antes del peeling revisamos tu piel y te decimos cuál te conviene. ¿Te busco un horario?"],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P4","g":"Campañas","n":"P4 · Limpieza facial","on":0,"reply":0,"t":{"tag":"campaña limpieza"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña limpieza\".","porque":"Es el servicio más sencillo para volver a traer a una paciente.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, ¿ya te toca tu limpieza facial? Tengo espacio esta semana en las dos sucursales."],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Limpieza facial."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, dime qué sucursal te queda más cerca y te paso los horarios de limpieza facial."],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P5","g":"Campañas","n":"P5 · Tratamientos corporales","on":0,"reply":0,"t":{"tag":"campaña corporal"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña corporal\".","porque":"Muchas pacientes de láser no saben que también hay tratamientos corporales.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, además de láser y faciales tenemos tratamientos corporales. ¿Te cuento cuáles hay?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Tratamientos corporales."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, si hay una zona del cuerpo que quieras trabajar, dime cuál y te explico la opción."],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P6","g":"Campañas","n":"P6 · Día de las Madres","on":0,"reply":0,"t":{"tag":"campaña madres"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña madres\".","porque":"En República Dominicana es el último domingo de mayo. Se programa dos o tres semanas antes.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, se acerca el Día de las Madres. ¿Te gustaría regalarle a mamá un facial o venir juntas?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Día de las Madres."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, todavía quedan horarios para que vengas con mamá. ¿Te aparto dos?"],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P7","g":"Campañas","n":"P7 · Antes del verano","on":0,"reply":0,"t":{"tag":"campaña verano"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña verano\".","porque":"La gente pregunta por láser y limpieza antes de la playa.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, ya casi empieza la temporada de playa. ¿Quieres preparar tu piel? Te digo qué se puede hacer antes."],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Antes del verano."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, para llegar lista al verano conviene reservar ya. ¿Qué te interesa, láser o facial?"],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P8","g":"Campañas","n":"P8 · Navidad","on":0,"reply":0,"t":{"tag":"campaña navidad"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña navidad\".","porque":"En diciembre la agenda se llena. Las pacientes frecuentes reservan primero.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, diciembre se llena rápido. ¿Quieres apartar tu cita antes de las fiestas?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Navidad."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, me quedan pocos horarios antes de Nochebuena. ¿Te guardo uno?"],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P9","g":"Campañas","n":"P9 · Año Nuevo","on":0,"reply":0,"t":{"tag":"campaña año nuevo"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña año nuevo\".","porque":"Enero es buen mes para empezar un paquete completo.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, feliz año. Si uno de tus planes es cuidarte más, te ayudo a armar tu paquete de sesiones."],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Año Nuevo."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, dime qué te gustaría mejorar este año y te digo por dónde empezar."],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P10","g":"Campañas","n":"P10 · Pacientes que no vuelven","on":0,"reply":0,"t":{"tag":"campaña regreso"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña regreso\".","porque":"Ya conocen la clínica. Es más fácil que vuelvan a que llegue alguien nuevo.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, hace tiempo que no te vemos. ¿Cómo te ha ido? Si quieres, te busco un horario."],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Pacientes que no vuelven."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, dime qué servicio te hiciste la última vez y te digo cuál te toca ahora."],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"P11","g":"Campañas","n":"P11 · Preguntó y nunca reservó","on":0,"reply":0,"t":{"tag":"campaña nunca reservó"},"cuando":"Se elige la lista de pacientes y se le pone la etiqueta \"campaña nunca reservó\".","porque":"La lista ya existe en el teléfono de la clínica. Solo falta volver a escribirle.","s":[["camp","Entra al embudo de campañas","Enviada"],["wa","Primer mensaje","Hola {{contact.first_name}}, hace un tiempo me preguntaste por un servicio y no llegamos a reservar. ¿Todavía te interesa?"],["w","Esperar 3 días","days",3],["si","¿Respondió?",[["Sí","respondió",[["camp","Pasar a Respondió","Respondió"],["tarea","Ofrecer cita a {{contact.name}}","Respondió la campaña Preguntó y nunca reservó."]]]],"No",[["wa","Segundo mensaje","{{contact.first_name}}, si el horario fue el problema, dime qué día puedes y lo busco."],["w","Esperar 4 días","days",4],["camp","Pasar a Sin respuesta","Sin respuesta"]]]]},{"id":"M1","g":"Anuncios","n":"M1 · Avisar a Meta: reservó","on":0,"t":{"tag":"cita reservada"},"cuando":"Una paciente que llegó por un anuncio aparta su cita.","porque":"Meta aprende quién reserva de verdad y muestra el anuncio a personas parecidas.","s":[["meta","Avisar a Meta que reservó","Schedule"]]},{"id":"M2","g":"Anuncios","n":"M2 · Avisar a Meta: pagó","on":0,"t":{"tag":"pagó"},"cuando":"Esa paciente paga su tratamiento.","porque":"Así se sabe qué anuncio trajo dinero y no solo mensajes.","s":[["meta","Avisar a Meta que pagó","Purchase"]]}];})();
/* Panel: depositos por verificar, pagos y embudo */
(function () {
  "use strict";
  var C = window.__clinica; if (!C || !C.paginas || C.paginas.pagos) return; var e = C.esc;
  var L = null, PAC = null, suc = "", tab = "pagos", busca = "", sel = null, caja = null, acc = null, reloj = null, ocupado = false, ultima = "", error = "", viva = 0;
  var MOT = ["El dinero no llegó a la cuenta", "El comprobante parece editado", "El comprobante ya se usó en otro pago", "El monto no es el del depósito"];
  function fecha(s) { var m = /(\d\d)\/(\d\d)\/(\d{4}) (\d\d):(\d\d)/.exec(s || ""); return m ? m[3] + m[2] + m[1] + m[4] + m[5] : ""; }
  function partes(s) { s = String(s || "").split(" · "); return { quien: s[0] || "", cuando: s[1] || "", nota: s.slice(2).join(" · ") }; }
  function dia(s) { return (s || "").replace(/\/\d{4}/, ""); }
  function deSuc(p) { return !suc || p.f["Sucursal del pago"] === suc; }
  function grupos() {
    var l = (L || []).filter(deSuc), g = { ver: [], pag: [], rec: [], esp: [] };
    l.forEach(function (p) { ({ "Por verificar": g.ver, "Confirmado": g.pag, "Rechazado": g.rec, "Esperando pago": g.esp }[p.et] || []).push(p); });
    g.ver.sort(function (a, b) { return fecha(a.f["Comprobante"]).localeCompare(fecha(b.f["Comprobante"])); });
    g.pag.sort(function (a, b) { return fecha(b.f["Fecha del pago"]).localeCompare(fecha(a.f["Fecha del pago"])); });
    g.rec.sort(function (a, b) { return fecha(b.f["Revisión del pago"]).localeCompare(fecha(a.f["Revisión del pago"])); });
    return g;
  }
  function suma(l) { return l.reduce(function (t, p) { return t + monto(p); }, 0); }
  function monto(p) { return p.val; }
  async function cargar(silencio) {
    var t = ++viva, antes = silencio && L && !error ? JSON.stringify([L, PAC]) : null; if (!silencio) { error = ""; pintar(); }
    try { var r = await Promise.all([C.pagos(), C.todas("Pacientes")]); if (t !== viva) return; L = r[0]; PAC = r[1]; error = ""; var p = C.partes(); ultima = C.hora12(+p.hour, +p.minute); }
    catch (x) { if (t !== viva) return; error = x.message; }
    if (antes !== null && !error && antes === JSON.stringify([L, PAC])) { if (acc) acc.querySelector(".act").textContent = ultima ? "Actualizado " + ultima : ""; return; }   /* nada cambio: no se redibuja, asi un clic a mitad del refresco no se pierde */
    if (!(sel && sel.modo && silencio)) pintar();
  }
  function fila(n, a, est) { return '<tr><th scope="row">' + n + "</th><td>" + a + (est === 1 ? ' <i class="si" aria-label="está bien">✓</i>' : est === 0 ? ' <i class="no" aria-label="no cuadra">✗</i>' : "") + "</td></tr>"; }
  function tarjeta(p) {
    var c = C.leerAviso(p.f["Comprobante"]) || {}, v = C.veredicto(p, L), x = sel && sel.id === p.id ? sel : null, otra = c.nombre && C.norm(c.nombre) !== C.norm(p.name);
    var h = '<article class="gr-card gr-dep" data-id="' + p.id + '"><div class="cab"><div><h3>' + e(p.name) + "</h3><p>" + e(p.f["Concepto"]) + " · " + e(p.f["Cita"] || "") + "</p></div><div class=\"der\"><b>" + C.money(p.val) + '</b><span class="gr-chip g">' + e(p.f["Sucursal del pago"]) + "</span></div></div>";
    h += '<table><thead><tr><th scope="col" colspan="2">Lo que leyó la IA en el comprobante</th></tr></thead><tbody>';
    h += fila("Monto", c.monto ? C.money(c.monto) : "Sin dato", c.monto ? +(Math.abs(c.monto - p.val) < .001) : null);
    h += fila("Banco", e(c.banco || "Sin dato"), null);
    h += fila("Referencia", e(c.ref || "Sin dato"), v.dup ? 0 : null);
    h += fila("A nombre de", e(c.nombre || "Sin dato"), otra ? 0 : null);
    h += fila("Fecha", e(dia(c.hora) || "Sin dato"), null) + "</tbody></table>";
    h += '<p class="ver ' + v.k + '"><b>Revisión con IA.</b> ' + e(v.t) + "</p>";
    if (!x) h += '<div class="bot"><button class="gr-b p" data-a="conf">Confirmar</button><button class="gr-b r" data-a="rech">Rechazar</button><button class="gr-link" data-gr-ir="/contacts/detail/' + p.cid + '">Ver paciente</button></div>';
    else if (x.modo === "conf") h += '<form class="dec"><h3>Confirmar ' + C.money(p.val) + '</h3><label class="chk"><input type="checkbox" name="rev"> Revisé la cuenta del banco y el dinero está.</label><label>Nota (opcional)<input class="gr-in" name="nota" maxlength="120" value="' + e(x.nota || "") + '"></label><p class="fe" role="alert"></p><div class="bot"><button class="gr-b p" type="submit">Guardar confirmación</button><button class="gr-b" type="button" data-a="no">Cancelar</button></div></form>';
    else h += '<form class="dec"><h3>Rechazar este depósito</h3><label>Motivo<select class="gr-sel" name="mot"><option value="">Elige el motivo</option>' + MOT.map(function (m) { return "<option" + (x.mot === m ? " selected" : "") + ">" + m + "</option>"; }).join("") + '</select></label><label>Nota (opcional)<input class="gr-in" name="nota" maxlength="120"></label><p class="fe" role="alert"></p><div class="bot"><button class="gr-b p" type="submit">Guardar rechazo</button><button class="gr-b" type="button" data-a="no">Cancelar</button></div></form>';
    return h + "</article>";
  }
  function pasa(p) { if (!busca) return true; return C.norm(p.name + " " + (p.f["Referencia"] || "") + " " + (p.f["Concepto"] || "") + " " + (p.f["Número de factura"] || "")).indexOf(C.norm(busca)) >= 0; }
  /* factura electronica: la hace la automatizacion F1 al confirmar el pago y deja numero, PDF y estado en el mismo pago */
  function factura(p) {
    var n = String(p.f["Número de factura"] || "").trim(), s = String(p.f["Estado de la factura"] || "").trim(), u = String(p.f["Factura (PDF)"] || "").trim(); if (!/^https:\/\//.test(u)) u = "";
    if (/^(no se factur|rechazada)/i.test(s)) return { k: "mal", n: n, s: s, u: u, t: "Revisar" };
    if (n && /^aceptada/i.test(s)) return { k: "ok", n: n, s: s, u: u, t: n };
    if (n || s) return { k: "ojo", n: n, s: s || "La factura salió y falta la respuesta de la DGII.", u: u, t: /no respondi/i.test(s) ? "Sin respuesta" : "En proceso" };
    if (p.et === "Confirmado" && fecha(p.f["Fecha del pago"]) >= fecha(C.sello(new Date(Date.now() - 18e4)))) return { k: "ojo", n: "", s: "La factura está saliendo. Tarda menos de un minuto.", u: "", t: "En proceso" };
    return { k: "g", n: "", s: "Este pago no tiene factura electrónica.", u: "", t: "Sin factura" };
  }
  function celdaFactura(p) { var x = factura(p); return x.u ? '<a class="gr-link fa" href="' + e(x.u) + '" target="_blank" rel="noopener" title="Abrir la factura en PDF">' + e(x.n || "Abrir") + "</a>" : '<span class="gr-chip ' + x.k + '" title="' + e(x.s) + '">' + e(x.t) + "</span>"; }
  function detalleFactura(p) {
    if (p.et !== "Confirmado") return ""; var x = factura(p), tipo = /^E31/.test(x.n) ? "Para empresa, con RNC" : /^E32/.test(x.n) ? "De consumo" : "";
    return '<h3>Factura electrónica</h3><div class="fac fe-c" data-k="' + x.k + '">' + (x.n ? "<dl><dt>Número</dt><dd><b>" + e(x.n) + "</b></dd>" + (tipo ? "<dt>Tipo</dt><dd>" + tipo + "</dd>" : "") + "</dl>" : "") + '<p class="ver ' + (x.k === "g" ? "nada" : x.k) + '">' + e(x.s) + "</p>" + (x.u ? '<a class="gr-b p" href="' + e(x.u) + '" target="_blank" rel="noopener">Abrir la factura (PDF)</a>' : "") + (x.n ? "<small>Factura de demostración, hecha en el ambiente de pruebas de la DGII. No tiene validez fiscal.</small>" : "") + "</div>";
  }
  function esperaFactura(id) {                       /* la factura llega unos segundos despues de confirmar: se busca hasta verla */
    var n = 0; (function vuelta() { setTimeout(async function () {
      if (!caja || !caja.isConnected) return; var v = null; try { v = await C.pago(id); } catch (x) {}
      var i = L ? L.findIndex(function (x) { return x.id === id; }) : -1;
      if (v && i >= 0) { var antes = JSON.stringify(factura(L[i])); ["Número de factura", "Factura (PDF)", "Estado de la factura"].forEach(function (k) { if (v.f[k] != null) L[i].f[k] = v.f[k]; }); if (antes !== JSON.stringify(factura(L[i])) && !(sel && sel.modo && sel.modo !== "ver") && !ocupado) pintar(); var x = factura(L[i]); if (x.k === "mal" || (x.k === "ok" && x.u)) return; }
      if (++n < 40) vuelta();
    }, 3000); })();
  }
  function quien(r) { return r.quien === "Automática" ? "El sistema" : r.quien; }
  function tabla(g) {
    var l = { pagos: g.pag, rechazados: g.rec, esperando: g.esp }[tab].filter(pasa);
    if (!l.length) return '<div class="gr-vacio">' + (busca ? "No hay resultados para “" + e(busca) + "”." : { pagos: "Todavía no hay pagos.", rechazados: "No hay depósitos rechazados.", esperando: "Nadie está esperando para pagar." }[tab]) + "</div>";
    var h = '<div class="scr"><table class="lis"><thead><tr><th>Fecha</th><th>Paciente</th><th>Concepto</th><th>Sucursal</th><th>Forma de pago</th><th class="n">Monto</th><th>' + { pagos: "Confirmado por", rechazados: "Motivo", esperando: "Cita" }[tab] + "</th>" + (tab === "pagos" ? "<th>Factura</th>" : "") + "<th></th></tr></thead><tbody>";
    l.slice(0, 60).forEach(function (p) {
      var r = partes(p.f["Revisión del pago"]);
      h += '<tr data-id="' + p.id + '"><td>' + e(dia(tab === "pagos" ? p.f["Fecha del pago"] : tab === "rechazados" ? r.cuando : C.sello(new Date(p.creado || Date.now())))) + "</td><td>" + e(p.name) + "</td><td>" + e(p.f["Concepto"]) + "</td><td>" + e(p.f["Sucursal del pago"]) + "</td><td>" + e(p.f["Forma de pago"] || "Sin elegir") + '</td><td class="n">' + C.money(monto(p)) + "</td><td>";
      h += tab === "pagos" ? (r.quien === "Automática" ? '<span class="gr-chip ok">El sistema</span>' : r.quien ? '<span class="gr-chip">' + e(r.quien) + "</span>" : "") : e(tab === "rechazados" ? r.nota : p.f["Cita"] || "");
      if (tab === "pagos") h += "</td><td>" + celdaFactura(p);
      h += '</td><td class="n">' + (tab === "pagos" ? '<button class="gr-b s" data-a="abrir">Ver</button>' : tab === "rechazados" ? '<button class="gr-b s" data-a="volver">Volver a verificar</button>' : '<button class="gr-b s" data-gr-ir="/contacts/detail/' + p.cid + '">Ver paciente</button>') + "</td></tr>";
    });
    return h + "</tbody></table></div>";
  }
  function detalle(p) {
    var q = partes(p.f["Revisión del pago"]), fp = p.f["Forma de pago"], v = C.veredicto(p, L), li = function (ok, t) { return '<li class="' + (ok ? "si" : "no") + '">' + t + "</li>"; };
    return '<div class="velo" data-a="cerrar"></div><aside class="lat" role="dialog" aria-label="Pago" data-id="' + p.id + '"><div class="ct"><h2>Pago</h2><button class="gr-b s" data-a="cerrar">Cerrar</button></div>' +
      '<div class="fac"><dl><dt>Paciente</dt><dd>' + e(p.name) + "</dd><dt>Concepto</dt><dd>" + e(p.f["Concepto"]) + "</dd>" + (p.f["Cita"] ? "<dt>Cita</dt><dd>" + e(p.f["Cita"]) + "</dd>" : "") + "<dt>Sucursal</dt><dd>" + e(p.f["Sucursal del pago"]) + "</dd><dt>Fecha</dt><dd>" + e(p.f["Fecha del pago"]) + '</dd></dl><div class="tot"><span>Total</span><b>' + C.money(monto(p)) + "</b></div></div>" +
      detalleFactura(p) + '<h3>Cómo se comprobó</h3><ul class="chq">' +
      (fp === "Efectivo" ? li(1, "Efectivo, recibido en caja.") : fp === "Transferencia" ? li(v.k === "ok", "Revisión con IA: " + e(v.t)) : li(1, "Tarjeta, cobrada en la clínica.")) +
      li(!!q.quien, q.quien ? "Lo confirmó " + e(quien(q)) + " el " + e(q.cuando) + (q.nota ? ". " + e(q.nota) : "") + "." : "Nadie ha confirmado este pago.") + '</ul><button class="gr-link" data-gr-ir="/contacts/detail/' + p.cid + '">Ver paciente</button></aside>';
  }
  function esperaEtapa(cid) {                        /* la automatizacion mueve a la paciente unos segundos despues: el grafico la sigue */
    var antes = ((PAC || []).find(function (x) { return x.cid === cid; }) || {}).et, n = 0;
    (function vuelta() { setTimeout(async function () {
      if (!caja || !caja.isConnected) return; var l = null; try { l = await C.todas("Pacientes"); } catch (x) {}
      var o = l && l.find(function (x) { return x.cid === cid; });
      if (o && o.et !== antes) { PAC = l; refrescaEmbudo(); return; } if (++n < 15) vuelta();
    }, 2000); })();
  }
  function refrescaEmbudo() {
    var el = caja && caja.querySelector(".emb"); if (!el) return; var t = document.createElement("div"); t.innerHTML = embudo(); var nu = t.firstChild;
    Array.prototype.forEach.call(el.children, function (b, k) { var x = nu.children[k]; if (!x) return; b.querySelector("i").style.width = x.querySelector("i").style.width; b.querySelector("b").textContent = x.querySelector("b").textContent; });
  }
  function embudo() {
    var M = C._orden || [], n = {}, l = (PAC || []), mx = 1; l.forEach(function (p) { n[p.et] = (n[p.et] || 0) + 1; }); M.forEach(function (s) { mx = Math.max(mx, n[s] || 0); });
    return '<div class="gr-card emb">' + M.map(function (s) { return '<button data-gr-ir="/opportunities/list" title="Abrir el embudo"><span>' + e(s) + '</span><i style="width:' + Math.round(100 * (n[s] || 0) / mx) + '%"></i><b>' + (n[s] || 0) + "</b></button>"; }).join("") + "</div>";
  }
  function pintar() {
    if (!caja || !caja.isConnected) return; var sc = caja.scrollTop, foco = document.activeElement && document.activeElement.id === "gr-busca" ? document.activeElement.selectionStart : null;
    if (acc) { acc.querySelector(".act").textContent = ultima ? "Actualizado " + ultima : ""; }
    if (error && !L) { caja.innerHTML = '<div class="gr-err" role="alert"><span>' + e(error) + '</span><button class="gr-b" data-a="otra">Volver a intentar</button></div>'; return; }
    if (!L) { caja.innerHTML = '<div class="gr-vacio">Cargando los pagos…</div>'; return; }
    var g = grupos(), p = C.partes(), mes = p.year + p.month, hoy = mes + p.day, en = function (x) { return g.pag.filter(function (q) { return fecha(q.f["Fecha del pago"]).indexOf(x) === 0; }); }, ph = en(hoy), pm = en(mes), np = function (n) { return n + (n === 1 ? " pago" : " pagos"); };
    var t = function (k, n, v, f, d, hot) { return '<div class="gr-card gr-tile' + (hot ? " hot" : "") + '"><span>' + n + '</span><b data-k="' + k + '" data-n="' + v + '" data-f="' + f + '"></b><span>' + d + "</span></div>"; };
    var h = error ? '<div class="gr-err" role="alert" style="margin-bottom:16px"><span>' + e(error) + '</span><button class="gr-b" data-a="otra">Volver a intentar</button></div>' : "";
    h += '<section class="gr-tiles">' + t("p1", "Depósitos por verificar", g.ver.length, "n", C.money(suma(g.ver)) + " en espera", g.ver.length > 0) + t("p2", "Cobrado hoy", suma(ph), "rd", np(ph.length)) + t("p3", "Cobrado este mes", suma(pm), "rd", np(pm.length)) + t("p4", "Esperando pago", g.esp.length, "n", C.money(suma(g.esp)) + " en citas apartadas") + "</section>";
    h += '<div class="gr-sec"><div><h2>Depósitos por verificar</h2><p>La IA revisa cada comprobante. Una persona confirma que el dinero entró a la cuenta.</p></div></div>';
    h += g.ver.length ? '<div class="deps">' + g.ver.map(tarjeta).join("") + "</div>" : '<div class="gr-card gr-vacio">No hay depósitos por verificar.</div>';
    h += '<div class="gr-sec"><div><h2>Pagos</h2></div><input class="gr-in" id="gr-busca" type="search" placeholder="Buscar paciente, referencia o factura" aria-label="Buscar" value="' + e(busca) + '"></div>';
    h += '<div class="gr-card"><div class="tabs" role="tablist">' + [["pagos", "Últimos pagos", g.pag.length], ["esperando", "Esperando pago", g.esp.length], ["rechazados", "Rechazados", g.rec.length]].map(function (x) { return '<button role="tab" aria-selected="' + (tab === x[0]) + '" data-t="' + x[0] + '">' + x[1] + " <span>" + x[2] + "</span></button>"; }).join("") + "</div>" + tabla(g) + "</div>";
    h += '<div class="gr-sec"><div><h2>Pacientes por etapa</h2><p>De las dos sucursales.</p></div></div>' + embudo();
    if (sel && sel.modo === "ver") { var d = L.find(function (x) { return x.id === sel.id; }); if (d) h += detalle(d); }
    caja.innerHTML = h; caja.scrollTop = sc; C.anima(caja); if (foco != null) { var b = document.getElementById("gr-busca"); b.focus(); b.setSelectionRange(foco, foco); }
  }
  function cambia(v) { var i = L.findIndex(function (x) { return x.id === v.id; }); if (i >= 0) L[i] = v; else L.push(v); }
  async function hacer(boton, txt, f) {
    if (ocupado) return; ocupado = true; var o = boton && boton.textContent; if (boton) { boton.disabled = true; boton.textContent = txt; }
    try { await f(); } catch (x) { var fe = boton && boton.closest("form") && boton.closest("form").querySelector(".fe"); if (fe) fe.textContent = x.message; else C.avisar(x.message, 1); if (boton && boton.isConnected) { boton.disabled = false; boton.textContent = o; } ocupado = false; return; }
    ocupado = false;
  }
  function enviar(ev) {
    ev.preventDefault(); var fo = ev.target, box = fo.closest("[data-id]"), id = box.dataset.id, p = L.find(function (x) { return x.id === id; }), b = fo.querySelector("[type=submit]"), fe = fo.querySelector(".fe"), nota = (fo.elements.nota.value || "").replace(/ · /g, ", ").trim(); fe.textContent = "";
    if (sel.modo === "conf") {
      if (!fo.elements.rev.checked) { fe.textContent = "Marca que revisaste la cuenta del banco. Sin eso no se puede confirmar."; return; }
      return hacer(b, "Guardando…", async function () {
        var hoy = await C.pago(id); if (hoy.et !== "Por verificar") { sel = null; ocupado = false; await cargar(); throw new Error("Este depósito ya lo revisó otra persona."); }
        var rev = "Revisado en la cuenta del banco";
        var v = await C.guardarPago(p, "Confirmado", { "Revisión del pago": [await C.usuario(), C.sello(), rev].concat(nota || []).join(" · ") }); await C.alConfirmar(v); cambia(v); sel = null; pintar(); C.avisar("Depósito de " + p.name + " confirmado. La cita queda confirmada y la factura está saliendo."); cargar(true); esperaFactura(id); if (C.esDeposito(v)) esperaEtapa(p.cid);
      });
    }
    var mot = fo.elements.mot.value; if (!mot) { fe.textContent = "Elige el motivo del rechazo."; return; }
    hacer(b, "Guardando…", async function () {
      var hoy = await C.pago(id); if (hoy.et !== "Por verificar") { sel = null; ocupado = false; await cargar(); throw new Error("Este depósito ya lo revisó otra persona."); }
      var v = await C.guardarPago(p, "Rechazado", { "Revisión del pago": [await C.usuario(), C.sello(), mot].concat(nota || []).join(" · ") }); await C.etiqueta(p.cid, null, ["comprobante enviado", "depósito rechazado"]); await C.etiqueta(p.cid, ["depósito rechazado"]); cambia(v); sel = null; pintar(); C.avisar("Depósito rechazado. A la paciente se le pide otra forma de pago."); cargar(true);
    });
  }
  function clic(ev) {
    var b = ev.target.closest("[data-a],[data-t]"); if (!b) return; if (b.dataset.t) { tab = b.dataset.t; pintar(); return; }
    var a = b.dataset.a, bx = b.closest("[data-id]"), id = bx && bx.dataset.id, p = id && L.find(function (x) { return x.id === id; });
    if (a === "conf" || a === "rech") { sel = { id: id, modo: a }; pintar(); var f = caja.querySelector('.gr-dep[data-id="' + id + '"] form'); if (f) (f.querySelector("input,select") || f).focus(); }
    else if (a === "no" || a === "cerrar") { sel = null; pintar(); } else if (a === "otra") cargar();
    else if (a === "abrir") { sel = { id: id, modo: "ver" }; pintar(); var c = caja.querySelector(".lat .gr-b"); if (c) c.focus(); }
    else if (a === "volver") hacer(b, "Guardando…", async function () { var v = await C.guardarPago(p, "Por verificar", { "Revisión del pago": "" }); cambia(v); pintar(); C.avisar("El depósito volvió a la lista por verificar."); });
  }
  C.paginas.pagos = { menu: "Pagos", titulo: "Pagos", sub: "Verifica los depósitos y revisa los últimos pagos.", pintar: function (m, ac) {
    caja = m; acc = ac; sel = null; ac.innerHTML = '<span class="gr-chip">Datos de ejemplo</span><span class="act" style="color:#6F5B64;font-size:13px"></span><select class="gr-sel" aria-label="Sucursal"><option value="">Las dos sucursales</option></select><button class="gr-b">Actualizar</button>';
    C.meta().then(function (M) { C._orden = M.pip.Pacientes.orden; var s = ac.querySelector("select"); M.sucs.forEach(function (x) { var o = document.createElement("option"); o.value = o.textContent = x; if (x === suc) o.selected = true; s.appendChild(o); }); pintar(); }).catch(function () { });
    ac.querySelector("select").addEventListener("change", function () { suc = this.value; sel = null; pintar(); }); ac.querySelector("button").addEventListener("click", function () { var b = this; b.disabled = true; cargar(true).then(function () { b.disabled = false; }); });
    m.addEventListener("click", clic); m.addEventListener("submit", enviar); m.addEventListener("input", function (ev) { if (ev.target.id === "gr-busca") { busca = ev.target.value; pintar(); } }); m.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && sel) { sel = null; pintar(); } });
    cargar(!!L); if (L) pintar(); clearInterval(reloj); reloj = setInterval(function () { if (!document.hidden && !ocupado && !(sel && sel.modo)) cargar(true); }, 30000);
  }, salir: function () { clearInterval(reloj); caja = null; } };
  var st = document.createElement("style"); st.textContent = [
    ".deps{display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr));gap:16px;align-items:start}.gr-dep{padding:16px 18px}.gr-dep .cab{display:flex;justify-content:space-between;gap:10px;margin-bottom:10px}.gr-dep .cab h3{font-size:16px}.gr-dep .cab p{color:#6F5B64;font-size:13px}.gr-dep .der{text-align:right;display:flex;flex-direction:column;gap:4px;align-items:flex-end}.gr-dep .der b{font:700 18px Inter,system-ui,sans-serif;color:#5B1233}",
    ".gr-dep table{width:100%;border-collapse:collapse;font-size:13px}.gr-dep table th{font-weight:500;color:#6F5B64;text-align:left;padding:5px 6px 5px 0}.gr-dep thead th{font-size:12px;border-bottom:1px solid #F3DEDD;font-weight:600;color:#5B1233}.gr-dep td{padding:5px 6px 5px 0}.gr-dep tbody tr+tr>*{border-top:1px solid #FAF0EE}.gr-dep .si,.gr-dep .no{font-style:normal;font-weight:700}.gr-dep .si{color:#2E7D5B}.gr-dep .no{color:#B23A3A}.na{color:#A12F2F}",
    "#gr-app .ver{border-radius:8px;padding:9px 12px;margin:12px 0!important;font-size:13px;font-weight:500}.ver.ok{background:#DDF0E6;color:#1F6043}.ver.mal{background:#FBE9E9;color:#8E2727}.ver.ojo,.ver.falta{background:#FDF0D9;color:#6E4A0E}.bot{display:flex;gap:10px;align-items:center;flex-wrap:wrap}",
    ".dec{border-top:1px solid #F3DEDD;padding-top:12px;display:grid;gap:10px}.dec label{display:grid;gap:4px;font-size:13px;font-weight:500}.dec .chk{display:flex;gap:8px;align-items:center}.dec .chk input{width:17px;height:17px;accent-color:#B5215F}.dec .fe{color:#A12F2F;font-size:13px}.dec .fe:empty{display:none}",
    ".tabs{display:flex;gap:4px;border-bottom:1px solid #F3DEDD;padding:0 12px;overflow-x:auto}.tabs button{background:none;border:0;border-bottom:3px solid transparent;padding:13px 12px 10px;font-weight:600!important;color:#6F5B64;cursor:pointer;white-space:nowrap}.tabs button span{background:#F2ECEA;border-radius:99px;padding:1px 8px;font-size:12px}.tabs button[aria-selected=true]{color:#97194E;border-color:#B5215F}",
    ".scr{overflow-x:auto}.lis{width:100%;border-collapse:collapse;font-size:13.5px}.lis th{text-align:left;color:#6F5B64;font-weight:500;font-size:12.5px;padding:10px 12px;white-space:nowrap}.lis td{padding:9px 12px;border-top:1px solid #F8ECEA;white-space:nowrap}.lis .n{text-align:right;font-variant-numeric:tabular-nums}.lis tr:hover td{background:#FFFBFA}.lis small{color:#6F5B64;font-size:12px}#gr-busca{width:min(320px,100%)}",
    ".emb{padding:12px 18px}.emb button{display:grid;grid-template-columns:170px 1fr 34px;gap:12px;align-items:center;width:100%;background:none;border:0;padding:6px 0;text-align:left;cursor:pointer;color:#3A2A30}.emb button:hover span{color:#97194E}.emb i{height:12px;border-radius:4px;background:#B5215F;min-width:2px;transition:width .6s ease}.emb b{text-align:right}",
    ".velo{position:absolute;inset:0;background:rgba(58,18,34,.35);z-index:4}.lat{position:absolute;top:0;right:0;bottom:0;width:min(430px,100%);background:#fff;z-index:5;padding:20px 22px;overflow:auto;box-shadow:-8px 0 30px rgba(58,18,34,.18);display:flex;flex-direction:column;gap:14px}.lat .ct{display:flex;justify-content:space-between;align-items:center}.lat .gr-link{align-self:flex-start}.fac{border:1px solid #F0DDD8;border-radius:12px;padding:16px;display:grid;gap:10px;justify-items:start}.fac>b{font:600 18px Georgia,serif;color:#5B1233}.fac dl{display:grid;grid-template-columns:90px 1fr;gap:5px 12px;margin:0;width:100%;font-size:13.5px}.fac dt{color:#6F5B64}.fac dd{margin:0}.tot{display:flex;justify-content:space-between;width:100%;border-top:1px solid #F3DEDD;padding-top:10px}.tot b{font:700 18px Inter,system-ui,sans-serif;color:#5B1233}",
    "#gr-app a.fa{font:600 13px Inter,system-ui,sans-serif;letter-spacing:normal;color:#97194E}#gr-app a.fa:hover{color:#5B1233}#gr-app a.gr-b.p,#gr-app a.gr-b.p:hover{color:#fff;font:600 14px Inter,system-ui,sans-serif;letter-spacing:normal}.fe-c b{font-variant-numeric:tabular-nums;color:#5B1233}#gr-app .fe-c .ver{margin:0!important;width:100%;overflow-wrap:anywhere}.fe-c .ver.nada{background:#F2ECEA;color:#6B5760}.fe-c small{color:#6F5B64;font-size:12px}#gr-app a.gr-b{text-decoration:none;display:inline-flex;align-items:center}",
    ".chq{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:13.5px}.chq li{padding-left:24px;position:relative}.chq li::before{position:absolute;left:2px;font-weight:700}.chq .si::before{content:'✓';color:#2E7D5B}.chq .no::before{content:'✗';color:#B23A3A}@media(max-width:760px){.deps{grid-template-columns:1fr}.emb button{grid-template-columns:120px 1fr 28px}}"
  ].join("\n"); (document.head || document.documentElement).appendChild(st);
})();

/* WhatsApp de demostracion. Nada sale a un telefono: crea paciente, cita y pago de ejemplo en la cuenta para que se vea el recorrido. */
(function () {
  "use strict";
  var C = window.__clinica; if (!C || !C.paginas || C.paginas.whatsapp) return; var e = C.esc;
  var NOMBRES = ["Valeria Núñez", "Bianca Rosado", "Nicole Almonte", "Génesis Polanco", "Paola Medrano", "Daniela Reyes", "Melissa Castro", "Camila Ureña"];
  var SRV = { laser: "Láser", facial: "Facial", corporal: "Corporal" }, BAN = ["Banreservas", "Popular", "BHD"];
  var s = null, caja = null, ocupado = false, sondeo = null, precios = {}, gt = null;
  function key() { return "gr-chat-" + C.loc(); }
  function nuevo() { var ult = s && s.nombre, l = NOMBRES.filter(function (n) { return n !== ult; }); return { v: 3, nombre: l[Math.floor(Math.random() * l.length)], cid: null, msgs: [], log: [], et: "inicio", ctx: {}, humano: false, modo: "p", fallos: 0, ops: [] }; }
  function guardar() { try { localStorage.setItem(key(), JSON.stringify(s)); } catch (x) { } }
  function reloj() { var p = C.partes(); return C.hora12(+p.hour, +p.minute); }
  function di(quien, t, x) { s.msgs.push(Object.assign({ q: quien, t: t, h: reloj() }, x || {})); guardar(); pintar(); }
  function nota(tipo, t, x) { s.log.push(Object.assign({ k: tipo, t: t, h: reloj() }, x || {})); guardar(); pintar(); }
  function nom() { return s.nombre.split(" ")[0]; }
  function mayus(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  /* el mismo texto que tiene el paso en la automatizacion */
  C.mensajes = function (f) { var out = []; (function w(l) { (l || []).forEach(function (p) { if (p[0] === "wa") out.push(p); if (p[0] === "si") { p[2].forEach(function (b) { w(b[2]); }); w(p[4]); } }); })(f.s); return out; };
  function texto(id, n) {
    var l = C.mensajes(C.FLUJOS.find(function (f) { return f.id === id; })), p = typeof n === "number" ? l[n] : l.find(function (q) { return q[1] === n; });
    return p[2].replace(/\{\{contact\.first_name\}\}/g, nom()).replace(/\{\{appointment\.start_time\}\}/g, s.ctx.citaTxt || "").replace(/\{\{appointment\.only_start_time\}\}/g, s.ctx.citaHora || "").replace(/\{\{custom_values\.depsito_de_la_cita\}\}/g, s.ctx.dep || 500).replace(/\{\{custom_values\.enlace_de_resea\}\}/g, "example.com/resena").replace(/(https:\/\/api\.leadconnectorhq\.com\/widget\/form\/[A-Za-z0-9]+)\?\S*/g, "$1");
  }
  async function escribe(t, x, ms) { s.tec = true; pintar(); await C.sleep(ms || 750); s.tec = false; di("c", t, x); }
  function ops(a) { s.ops = a; guardar(); pintar(); }

  /* ---------- precios y servicios ---------- */
  function leePrecios(M) { if (!Object.keys(precios).length) try { precios = JSON.parse(M.cv["Lista de precios"] || "{}"); } catch (x) { precios = {}; } }
  function todosPrecios() { var o = []; Object.keys(precios).forEach(function (k) { Object.keys(precios[k]).forEach(function (n) { o.push({ cat: k, n: n, p: Number(precios[k][n]) }); }); }); return o; }
  var SIN = { axila: "axilas", pierna: "piernas completas", piernas: "piernas completas", bikini: "zona íntima", intima: "zona íntima", cara: "rostro completo", rostro: "rostro completo", bigote: "bozo", barbilla: "mentón", brazo: "brazos", gluteo: "glúteos", limpieza: "limpieza facial", hydrafacial: "hidrafacial" };
  function servicio(t) {
    var l = todosPrecios(), x = l.filter(function (q) { return t.indexOf(C.norm(q.n)) >= 0; }).sort(function (a, b) { return b.n.length - a.n.length; })[0]; if (x) return x;
    var w = t.split(/[^a-z]+/), k = Object.keys(SIN).find(function (q) { return w.indexOf(q) >= 0; }); return k ? l.find(function (q) { return C.norm(q.n) === C.norm(SIN[k]); }) : null;
  }
  function nomServ(x) { return x.cat === "laser" ? "Láser " + x.n : mayus(x.n); }
  function elige(sv) { s.ctx.cat = sv.cat; s.ctx.serv = nomServ(sv); s.ctx.precio = sv.p; }
  function listaZonas(cat) { return Object.keys(precios[cat] || {}).slice(0, 8).map(mayus); }
  function horario(M) {
    var h = {}, ab = function (b) { return C.hora12(b.openHour, b.openMinute).replace(":00", "") + " a " + C.hora12(b.closeHour, b.closeMinute).replace(":00", ""); };
    ((M.cals[0] || {}).horas || []).forEach(function (x) { x.daysOfTheWeek.forEach(function (d) { h[d] = ab(x.hours[0]); }); });
    return "Abrimos de lunes a viernes de " + h[1] + (h[6] ? " y los sábados de " + h[6] : "") + ".";
  }

  /* ---------- horarios libres de la agenda ---------- */
  async function libres(suc, cat, todos) {
    var M = await C.meta(), cal = M.cals.filter(function (c) { return c.suc === suc && (cat === "laser") === /l[aá]ser/i.test(c.name); }), ahora = Date.now(), fin = ahora + 9 * 864e5, r = [];
    await Promise.all(cal.map(async function (c) {
      var q = "?locationId=" + C.loc() + "&calendarId=" + c.id + "&startTime=" + ahora + "&endTime=" + fin, ev = (await C.api("GET", "/calendars/events" + q)).events || [], bl = [];
      try { bl = (await C.api("GET", "/calendars/blocked-slots" + q)).events || []; } catch (x) { }
      var oc = ev.filter(function (v) { return ["cancelled", "invalid", "noshow"].indexOf(v.appointmentStatus || v.appoinmentStatus) < 0 && !v.deleted; }).concat(bl).map(function (v) { return [+new Date(v.startTime), +new Date(v.endTime)]; });
      for (var d = 1; d <= 8; d++) {
        var p = C.partes(new Date(ahora + d * 864e5)), wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
        c.horas.filter(function (h) { return h.daysOfTheWeek.indexOf(wd) >= 0; }).forEach(function (h) {
          h.hours.forEach(function (b) {
            for (var m = b.openHour * 60 + b.openMinute; m + c.min <= b.closeHour * 60 + b.closeMinute; m += c.min) {
              var t0 = +new Date(p.year + "-" + p.month + "-" + p.day + "T" + String(m / 60 | 0).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0") + ":00-04:00"), t1 = t0 + c.min * 6e4;
              if (!oc.some(function (o) { return t0 < o[1] && t1 > o[0]; })) r.push({ cal: c.id, cn: c.name, t0: t0, t1: t1, dia: p.year + p.month + p.day, m: m });
            }
          });
        });
      }
    }));
    r.sort(function (a, b) { return a.t0 - b.t0; }); var v = {}; r = r.filter(function (x) { if (v[x.t0] || (s.ctx.reprog && s.ctx.t0 && (s.ctx.falta ? x.t0 <= s.ctx.t0 : x.t0 === s.ctx.t0))) return false; v[x.t0] = 1; return true; });
    if (todos) return r; var out = [], dias = []; r.forEach(function (x) { if (dias.indexOf(x.dia) < 0) dias.push(x.dia); });
    [[600, 0], [900, 0], [660, 1], [960, 2]].forEach(function (w) { var c = r.filter(function (x) { return x.dia === dias[w[1]] && out.indexOf(x) < 0; }).sort(function (a, b) { return Math.abs(a.m - w[0]) - Math.abs(b.m - w[0]); })[0]; if (c) out.push(c); });
    return out.sort(function (a, b) { return a.t0 - b.t0; });
  }
  var DIA = { Mon: "lunes", Tue: "martes", Wed: "miércoles", Thu: "jueves", Fri: "viernes", Sat: "sábado", Sun: "domingo" }, MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function corto(t) { var p = C.partes(new Date(t)); return DIA[p.weekday].slice(0, 3) + " " + (+p.day) + "/" + p.month + ", " + C.hora12(+p.hour, +p.minute); }
  function largo(t) { var p = C.partes(new Date(t)); return DIA[p.weekday] + ", " + (+p.day) + " de " + MES[+p.month - 1] + " de " + p.year + " " + C.hora12(+p.hour, +p.minute).toUpperCase(); }
  function ponCita(x) { var p = C.partes(new Date(x.t0)); s.ctx.t0 = x.t0; s.ctx.citaTxt = largo(x.t0); s.ctx.citaHora = C.hora12(+p.hour, +p.minute).toUpperCase(); s.ctx.citaF = C.sello(new Date(x.t0)); }
  function iso(t) { var p = C.partes(new Date(t)); return p.year + "-" + p.month + "-" + p.day + "T" + p.hour + ":" + p.minute + ":00-04:00"; }

  /* ---------- acciones reales en la cuenta ---------- */
  async function asegurar() {
    if (s.cid) return; var p = s.nombre.split(" "), k = C.norm(s.nombre).replace(/\s+/g, "."), n = 1000 + Math.floor(Math.random() * 8999);
    var r = await C.api("POST", "/contacts/", { locationId: C.loc(), firstName: p[0], lastName: p.slice(1).join(" "), email: k + "." + n + "@example.com", phone: "+1809555" + n, source: "WhatsApp de ejemplo", tags: ["ejemplo"] });
    s.cid = r.contact.id; guardar(); await C.etiqueta(s.cid, ["mensaje nuevo"]);
    nota("auto", s.nombre + " quedó guardada como paciente y entró al embudo en Mensaje nuevo.", { f: "R1", ir: "/contacts/detail/" + s.cid, il: "Ver paciente" });
  }
  /* "en marzo", "el 15 de marzo", "en dos semanas", "el mes que viene" -> fecha, o null si no dice ninguna */
  function cuando(t) {
    var h = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Santo_Domingo" }).format(new Date()).split("-").map(Number), hoy = new Date(Date.UTC(h[0], h[1] - 1, h[2])), d = null, m = -1, N = { un: 1, una: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, ocho: 8, diez: 10, quince: 15, veinte: 20 }, q;
    MES.some(function (x, i) { if (new RegExp("\\b" + x + "\\b").test(t)) { m = i; return true; } });
    if (m >= 0) { q = t.match(/\b(\d{1,2})\b/); q = q && +q[1] >= 1 && +q[1] <= 31 ? Math.min(+q[1], new Date(Date.UTC(2027, m + 1, 0)).getUTCDate()) : 1; d = new Date(Date.UTC(h[0], m, q)); if (d <= hoy) d = new Date(Date.UTC(h[0] + 1, m, q)); }
    else if ((q = t.match(/(?:(\d{1,3}|un|una|dos|tres|cuatro|cinco|seis|ocho|diez|quince|veinte)\s+)?(semanas?|mes|meses|dias?)\b/))) { var n = q[1] ? N[q[1]] || +q[1] : 1; if (/^dia/.test(q[2]) && !q[1]) return null; d = /^mes/.test(q[2]) ? new Date(Date.UTC(h[0], h[1] - 1 + n, Math.min(h[2], 28))) : new Date(hoy.getTime() + n * (/^sem/.test(q[2]) ? 7 : 1) * 864e5); }
    if (!d || d <= hoy || d - hoy > 400 * 864e5) return null; if (d.getUTCDay() === 0) d = new Date(d.getTime() + 864e5); return d.toISOString().slice(0, 10);
  }
  function diaMes(f) { var q = f.split("-"); return +q[2] + " de " + MES[q[1] - 1]; }
  async function campos(cid, o) { var M = await C.meta(); await C.api("PUT", "/contacts/" + cid, { customFields: Object.keys(o).map(function (n) { return { id: M.cf[n], field_value: o[n] }; }) }); }
  function transcribir() {
    clearTimeout(gt); var z = s; if (!z.cid) return;
    gt = setTimeout(function () { campos(z.cid, { "Chat de ejemplo": z.msgs.map(function (m) { return m.h + " " + ({ p: z.nombre, c: "Asistente", r: "Recepción" }[m.q]) + ": " + m.t; }).join("\n").slice(-4500) }).catch(function () { }); }, 2000);
  }
  async function persona(motivo) {
    s.humano = true; ops([]); await escribe(texto("R2", 0)); await C.etiqueta(s.cid, null, ["pide una persona"]); await C.etiqueta(s.cid, ["pide una persona"]);
    await C.api("POST", "/contacts/" + s.cid + "/tasks", { title: "Contestar a " + s.nombre + " por WhatsApp", body: motivo, dueDate: new Date(Date.now() + 36e5).toISOString(), completed: false });
    nota("persona", "El asistente dejó de responder. Recepción tiene una tarea para contestarle.", { f: "R2", ir: "/contacts/detail/" + s.cid, il: "Ver paciente" });
  }
  async function estado(st) { await C.api("PUT", "/calendars/events/appointments/" + s.ctx.cita, { appointmentStatus: st, toNotify: false, ignoreFreeSlotValidation: true, ignoreDateRange: true }); }

  /* ---------- conversacion ---------- */
  var MENU = ["¿Cuánto cuesta el láser de piernas?", "Quiero una cita", "¿Dónde están?", "Hablar con una persona"];
  async function preguntaSuc() { var M = await C.meta(); s.et = "suc"; ops([]); await escribe("¿En qué sucursal te queda mejor, " + M.sucs.join(" o ") + "?"); ops(M.sucs); }
  async function ofrece(pre) {
    s.et = "hora"; ops([]); s.tec = true; pintar(); var l = await libres(s.ctx.suc, s.ctx.cat); s.tec = false;
    if (!l.length) { await escribe("No me queda espacio en esa sucursal esta semana. ¿Quieres ver la otra?"); return preguntaSuc(); }
    s.ctx.slots = l; nota("agenda", "Leyó la agenda de " + s.ctx.suc + " y ofreció solo horarios libres.", { ir: "/calendars/view", il: "Ver agenda" });
    await escribe((pre || "") + "Estos horarios están libres en " + s.ctx.suc + ". ¿Cuál te aparto?"); ops(l.map(function (x) { return corto(x.t0); }).concat("Otros horarios"));
  }
  async function otros() {
    ops([]); var ya = (s.ctx.slots || []).map(function (q) { return q.t0; }), l = (await libres(s.ctx.suc, s.ctx.cat, 1)).filter(function (q) { return ya.indexOf(q.t0) < 0; }), paso = Math.max(1, Math.floor(l.length / 5));
    s.ctx.slots = [0, 1, 2, 3, 4].map(function (i) { return l[i * paso]; }).filter(Boolean); if (!s.ctx.slots.length) return ofrece("No tengo más espacios. ");
    await escribe("También tengo estos:"); ops(s.ctx.slots.map(function (q) { return corto(q.t0); }).concat("Otros horarios"));
  }
  async function aparta(x) {
    ops([]); var l = await libres(s.ctx.suc, s.ctx.cat, 1), t0 = x.t0; x = l.find(function (q) { return q.t0 === t0; }); if (!x) return ofrece("Ese horario lo acaban de tomar. ");
    if (s.ctx.reprog && s.ctx.cita) {
      await C.api("PUT", "/calendars/events/appointments/" + s.ctx.cita, { calendarId: x.cal, startTime: iso(x.t0), endTime: iso(x.t1), appointmentStatus: "confirmed", toNotify: false, ignoreFreeSlotValidation: true, ignoreDateRange: true }); ponCita(x);
      if (s.ctx.pago) await C.guardarPago(await C.pago(s.ctx.pago), null, { "Cita": s.ctx.serv + " · " + s.ctx.citaF });
      var M0 = await C.meta(), o = (await C.todas("Pacientes")).find(function (q) { return q.cid === s.cid; }); if (o && o.et === "Por reagendar") await C.api("PUT", "/opportunities/" + o.id, { pipelineId: M0.pip.Pacientes.id, pipelineStageId: M0.pip.Pacientes.st["Depósito pagado"] });
      s.ctx.reprog = false; s.ctx.falta = false; s.et = "lista"; nota("agenda", "La cita se movió en la agenda a " + corto(x.t0) + ".", { ir: "/calendars/view", il: "Ver agenda" }); return escribe("Listo, " + nom() + ". Tu cita quedó para el " + s.ctx.citaTxt + ".");
    }
    await campos(s.cid, { "Servicio": SRV[s.ctx.cat], "Zona o tratamiento": s.ctx.serv, "Sucursal": s.ctx.suc, "Cabina": x.cn });
    var r = await C.api("POST", "/calendars/events/appointments", { locationId: C.loc(), calendarId: x.cal, contactId: s.cid, startTime: iso(x.t0), endTime: iso(x.t1), title: s.ctx.serv, appointmentStatus: "new", toNotify: false, ignoreFreeSlotValidation: true, ignoreDateRange: true });
    s.ctx.cita = r.id; ponCita(x); var M = await C.meta(); s.ctx.dep = Number(M.cv["Depósito de la cita"]) || 500; guardar();
    var p = await C.crearPago({ et: "Esperando pago", cid: s.cid, name: s.nombre, val: s.ctx.dep, f: { "Concepto": "Depósito de la cita", "Forma de pago": "Transferencia", "Sucursal del pago": s.ctx.suc, "Cita": s.ctx.serv + " · " + s.ctx.citaF } }); s.ctx.pago = p.id; s.et = "transf"; guardar();
    nota("auto", "La cita quedó en la agenda, " + x.cn + ", sin confirmar. La paciente pasó a Cita reservada.", { f: "C1", ir: "/calendars/view", il: "Ver agenda" });
    await escribe(texto("C1", 0)); ops(["Enviar comprobante"]);
  }
  /* lo que encuentra la IA en la foto. En la clinica lo hace la IA de verdad; aqui se simula. */
  var IA = { ok: "ok · El monto, el banco, la referencia y la fecha se leen bien y cuadran con el depósito. No se ven señales de edición y no se ha usado en otro pago.",
    editado: "mal · El monto tiene otra letra y otro tamaño que el resto del comprobante. La imagen puede estar editada." };
  async function comprobante(tipo) {
    ops([]); var ref = String(10000 + Math.floor(Math.random() * 89999)), ban = BAN[Math.floor(Math.random() * BAN.length)], l = await C.pagos(), ia, u;
    if (tipo === "usado") { u = l.filter(function (p) { return p.f["Referencia"] && p.f["Banco"] && p.f["Forma de pago"] === "Transferencia" && p.et === "Confirmado" && p.cid !== s.cid; })[0]; if (u) { ref = u.f["Referencia"]; ban = u.f["Banco"]; } else tipo = "editado"; }
    ia = tipo === "usado" ? "mal · Este comprobante ya se usó en el pago de " + u.name + "." : IA[tipo];
    var f = C.sello(); s.ctx.comp = { tipo: tipo, ref: ref, ban: ban, f: f }; s.ctx.esperado = tipo !== "ok";
    di("p", "Aquí está mi comprobante", { recibo: { m: C.money(s.ctx.dep), b: ban, r: ref, n: s.nombre, f: f } });
    var p = await C.guardarPago(await C.pago(s.ctx.pago), "Por verificar", { "Forma de pago": "Transferencia", "Banco": ban, "Referencia": ref, "Comprobante": [C.money(s.ctx.dep), ban, "ref. " + ref, s.nombre, f].join(" · "), "Revisión con IA": ia, "Revisión del pago": "" }); p.name = s.nombre;
    await C.etiqueta(s.cid, null, ["comprobante enviado"]); await C.etiqueta(s.cid, ["comprobante enviado"]); s.et = "verificando"; guardar();
    var v = C.veredicto(p, l); nota("ia", "Leyó la foto: " + C.money(s.ctx.dep) + ", " + ban + ", referencia " + ref + ", a nombre de " + s.nombre + ". " + v.t);
    await escribe(texto("C3", 0));
    if (v.k === "ok") nota("auto", "Recepción recibió una tarea para revisar la cuenta del banco y confirmar el depósito en Pagos.", { f: "C3", pagos: 1 });
    else nota("alerta", "No se confirma. Queda marcado en Pagos para que una persona decida.", { pagos: 1 });
  }
  async function confirmaRecep() {
    var p = await C.pago(s.ctx.pago); if (p.et !== "Por verificar") return revisa(p);
    p = await C.guardarPago(p, "Confirmado", { "Revisión del pago": [await C.usuario(), C.sello(), "Revisado en la cuenta del banco"].join(" · ") }); p.name = s.nombre; await C.alConfirmar(p);
    nota("persona", "Recepción revisó la cuenta del banco, vio el dinero y confirmó el depósito en Pagos.", { pagos: 1 }); return confirmado(p, false);
  }
  async function confirmado(p, solo) {
    if (s.et === "lista") return; s.et = "lista"; ops([]); p.name = s.nombre; if (solo) await C.alConfirmar(p);
    nota("auto", "La cita pasó a confirmada y la paciente a Depósito pagado.", { f: "C4", ir: "/opportunities/list", il: "Ver embudo" }); await escribe(texto("C4", 0));
    nota("auto", "Envió el consentimiento de " + SRV[s.ctx.cat].toLowerCase() + ", el que le toca a su servicio.", { f: "C5" }); await escribe(texto("C5", { laser: "Consentimiento de láser", facial: "Consentimiento facial", corporal: "Consentimiento corporal" }[s.ctx.cat]));
    mandaFactura(p.id || s.ctx.pago);
  }
  /* la factura (automatizacion F1) queda en el pago unos segundos despues de confirmarlo: se espera hasta un minuto y se muestra igual que le llega a la paciente */
  async function mandaFactura(id) {
    var z = s, p, u;
    for (var i = 0; i < 12; i++) {
      if (i) await C.sleep(5000); if (z !== s || !caja || s.ctx.factura) return; if (ocupado && i) continue;
      try { p = await C.pago(id); } catch (x) { continue; } u = String(p.f["Factura (PDF)"] || "").trim(); if (!/^https:\/\//.test(u)) continue; if (z !== s || s.ctx.factura) return;
      s.ctx.factura = String(p.f["Número de factura"] || "").trim(); nota("auto", "Envió la factura electrónica " + s.ctx.factura + " y guardó una copia en el pago.", { f: "F1", pagos: 1 });
      return escribe(nom() + ", aquí tienes la factura electrónica de tu depósito por " + C.money(s.ctx.dep) + ".", { doc: { n: s.ctx.factura, u: u } });
    }
  }
  async function revisa(p) {
    if (p.et === "Confirmado") { nota("persona", "Recepción confirmó el depósito en el panel.", { pagos: 1 }); return confirmado(p, false); }
    if (p.et === "Rechazado") { s.et = "transf"; nota("persona", "Recepción rechazó el depósito: " + mayus(String(p.f["Revisión del pago"] || "").split(" · ")[2] || "sin motivo") + ".", { f: "C7", pagos: 1 }); await escribe(texto("C7", 0)); ops(["Enviar comprobante"]); }
  }
  function vigila() { return s && s.et === "verificando"; }
  function mira() {
    if (!vigila()) return clearInterval(sondeo); if (ocupado || document.hidden) return; var z = s;
    C.pago(s.ctx.pago).then(function (p) { if (z !== s || !vigila() || ocupado) return; if (p.et !== "Por verificar") turno(function () { return revisa(p); }); }).catch(function () { });
  }
  function sondear(ya) { clearInterval(sondeo); if (!caja || !vigila()) return; sondeo = setInterval(mira, 5000); if (ya) mira(); }

  async function responde(txt) {
    var t = C.norm(txt), M = await C.meta(), sv, x; leePrecios(M); await asegurar(); if (s.humano) return;
    var libre = ["inicio", "precio", "cancelada", "vino", "fin"].indexOf(s.et) >= 0, antes = s.ops || [];
    async function lado(r) { ops([]); await escribe(r); ops(antes); }
    if (/persona|humano|recepcion|asesor|llamar|llamada|hablar con|encargad|reclamo|queja|quemad|quemo|alergi|embaraz|lactan|dolor|me arde|reaccion|medicament|devol/.test(t)) return persona("Escribió: " + txt);
    if (s.et === "pago" || s.et === "transf") {
      if (/comprobante/.test(t)) return comprobante("ok");
      if (/tarjeta|credito|debito|transfer|deposit|cuenta|pago|pagar/.test(t)) return lado("El depósito se paga por transferencia a la cuenta de la clínica en Popular, Banreservas o BHD. Cuando la hagas, mándame la foto del comprobante.");
    }
    if (s.et === "hora") { x = (s.ctx.slots || []).find(function (q) { return C.norm(corto(q.t0)) === t; }); if (x) return aparta(x); if (/otro/.test(t)) return otros(); }
    if (s.et === "suc") { x = M.sucs.find(function (q) { return t.indexOf(C.norm(q)) >= 0; }) || (/\beste\b|oriental/.test(t) ? M.sucs.find(function (q) { return /Este/.test(q); }) : /distrito|nacional|naco|piantini/.test(t) ? M.sucs.find(function (q) { return /Distrito/.test(q); }) : null); if (x) { s.ctx.suc = x; return ofrece(); } }
    if (s.et === "lista") {
      if (/cambiar|otro horario|otro dia|mover|reagend/.test(t)) { s.ctx.reprog = true; return ofrece("Sin problema. "); }
      if (/cancel|no puedo ir/.test(t)) return cancela();
      if (/^(si\b|confirmo|ahi estare)/.test(t)) { nota("agenda", "La paciente respondió que viene."); ops([]); return escribe("Perfecto, " + nom() + ". Te esperamos."); }
    }
    if (s.et === "cancelada" && !/cita|reserv/.test(t) && (x = cuando(t))) {
      ops([]); await campos(s.cid, { "Fecha para volver": x }); await C.etiqueta(s.cid, null, ["dio fecha para volver"]); await C.etiqueta(s.cid, ["dio fecha para volver"]); x = diaMes(x);
      nota("auto", "Guardó la fecha en su ficha y le escribe solo el " + x + ".", { f: "D10", ir: "/contacts/detail/" + s.cid, il: "Ver paciente" }); s.et = "fin"; return escribe("Anotado, " + nom() + ". Te escribo el " + x + ".");
    }
    sv = servicio(t);
    if (/precio|cuanto|cuesta|costo|\bvale\b|valor|tarifa/.test(t) || (sv && libre && !/cita|reserv|agend|turno/.test(t))) {
      s.fallos = 0;
      if (sv) {
        nota("chat", "Buscó el precio en la lista de la clínica. No lo inventa."); if (!libre) return lado(nomServ(sv) + " cuesta " + C.money(sv.p) + ".");
        if (s.et !== "precio" && s.et !== "inicio") s.ctx = {}; elige(sv); s.et = "precio"; ops([]); await escribe(nomServ(sv) + " cuesta " + C.money(sv.p) + ". ¿Te busco una cita?"); return ops(["Sí, quiero una cita", "Ver otro precio"]);
      }
      var cat = /facial|cara/.test(t) ? "facial" : /corporal|cuerpo/.test(t) ? "corporal" : /laser|depil/.test(t) ? "laser" : null; if (!libre) return lado("Dime la zona o el tratamiento y te paso el precio.");
      ops([]); if (cat) { await escribe("¿Qué " + (cat === "laser" ? "zona" : "tratamiento") + " te interesa?"); return ops(listaZonas(cat)); }
      await escribe("Claro. ¿Qué te interesa, láser, facial o corporal?"); return ops(["Precio de láser", "Precio de facial", "Precio de corporal"]);
    }
    if (/cita|reserv|agend|turno|quiero ir/.test(t) || (s.et === "precio" && /^(si\b|dale|claro|ok|bueno)/.test(t))) {
      s.fallos = 0; if (s.et === "lista") return lado("Ya tienes una cita: " + s.ctx.citaTxt + ". Si necesitas otro horario, escríbeme CAMBIAR.");
      if (["pago", "transf", "verificando"].indexOf(s.et) >= 0) return lado("Tu horario está apartado para el " + s.ctx.citaTxt + ".");
      if (["vino", "fin", "cancelada"].indexOf(s.et) >= 0) s.ctx = {};
      if (sv) elige(sv); if (s.ctx.serv) return preguntaSuc();
      s.et = "inicio"; s.ctx = {}; ops([]); await escribe("Con gusto. ¿Para qué servicio?"); var z = listaZonas("laser").slice(0, 2).concat(listaZonas("facial").slice(0, 2), listaZonas("corporal").slice(0, 1)); return ops(z);
    }
    if (/donde|direccion|ubicacion|sucursal|queda|horario|abren|cierran|hora\b/.test(t)) { s.fallos = 0; x = "Tenemos dos sucursales, " + M.sucs.join(" y ") + ". " + horario(M); if (!libre) return lado(x); ops([]); await escribe(x); return ops(["Quiero una cita", "¿Cuánto cuesta el láser de piernas?"]); }
    if (s.et === "verificando") return lado("Tu pago todavía se está verificando. Te escribo en cuanto quede confirmado.");
    if (/gracias|perfecto|excelente|\bok\b/.test(t)) return lado("Con gusto, " + nom() + ".");
    if (/hola|buen[ao]s|saludo|info/.test(t)) { s.fallos = 0; if (!libre) return lado("Hola " + nom() + ", aquí estoy."); ops([]); await escribe("Hola " + nom() + ", gracias por escribir a " + (C.name || "la clínica") + ". Te ayudo con precios, horarios y citas. ¿Qué necesitas?"); return ops(MENU); }
    s.fallos++; if (s.fallos >= 2) { s.fallos = 0; return persona("El asistente no entendió dos mensajes seguidos. El último fue: " + txt); }
    nota("chat", "No entendió el mensaje. Lo dice y ofrece opciones en vez de inventar."); ops([]); await escribe("No entendí bien ese mensaje. ¿Es por un precio, una cita o la ubicación?"); ops(libre ? MENU : antes);
  }
  async function cancela() { ops([]); await estado("cancelled"); s.et = "cancelada"; nota("auto", "La cita se canceló, el horario quedó libre y la paciente pasó a Volver más adelante.", { f: "D3", ir: "/opportunities/list", il: "Ver embudo" }); await escribe(texto("D3", 0)); ops(["En marzo", "En dos semanas"]); }
  var SALTO = {
    dia: ["Un día antes", async function () { ops([]); nota("auto", "Faltan 24 horas para la cita.", { f: "C6" }); await escribe(texto("C6", 0)); ops(["SÍ", "CAMBIAR", "No puedo ir"]); }],
    horas: ["Dos horas antes", async function () { ops([]); nota("auto", "Faltan 2 horas para la cita.", { f: "C6" }); await escribe(texto("C6", 1)); }],
    vino: ["Vino a su cita", async function () { ops([]); await estado("showed"); s.et = "vino"; nota("auto", "Recepción la marcó como asistió. Pasó a la etapa Asistió.", { f: "D1", ir: "/opportunities/list", il: "Ver embudo" }); await escribe(texto("D1", 0)); nota("auto", "Dos horas después pide la reseña.", { f: "D5" }); await escribe(texto("D5", 0), null, 1400); }],
    falta: ["No vino", async function () { ops([]); await estado("noshow"); s.ctx.reprog = true; s.ctx.falta = true; nota("auto", "Recepción la marcó como no asistió. Pasó a Por reagendar.", { f: "D2", ir: "/opportunities/list", il: "Ver embudo" }); await escribe(texto("D2", 0), null, 1200); ops(["Busca otro horario", "Cancelar"]); }]
  };
  async function cobra() {
    ops([]); var m = (s.ctx.precio || 0) - s.ctx.dep; if (m > 0) await C.crearPago({ et: "Confirmado", cid: s.cid, name: s.nombre, val: m, f: { "Concepto": "Tratamiento", "Sucursal del pago": s.ctx.suc, "Cita": s.ctx.serv + " · " + s.ctx.citaF, "Forma de pago": "Efectivo", "Revisión del pago": (await C.usuario()) + " · " + C.sello() + " · Recibido en caja" } });
    await C.sumaCompra(s.cid, s.ctx.serv, s.ctx.precio); await C.contacto(s.cid, "En la clínica"); await C.etiqueta(s.cid, null, ["pagó"]); await C.etiqueta(s.cid, ["pagó"]); s.et = "fin";
    nota("pago", m > 0 ? "Pagó " + C.money(m) + " en recepción, ya descontado el depósito. Quedó en Pagos." : "El depósito cubrió todo el servicio. No queda nada por cobrar.", { pagos: 1 }); nota("auto", "La paciente pasó a Pagó, y la compra ya cuenta en Clientes leales.", { f: "D4", leales: 1 }); await escribe(texto("D4", 0));
  }
  function turno(f) {
    if (ocupado) return; ocupado = true; pintar();
    return Promise.resolve().then(f).catch(function (x) { s.tec = false; if (!(s.ops || []).length && ["pago", "transf"].indexOf(s.et) >= 0) s.ops = ["Enviar comprobante"]; nota("alerta", x.message); C.avisar(x.message, 1); }).then(function () { ocupado = false; s.tec = false; guardar(); transcribir(); pintar(); sondear(); var i = caja && caja.querySelector(".wa-in input"); if (i) i.focus({ preventScroll: true }); });
  }
  function enviar(t) {
    t = String(t || "").trim().slice(0, 500); if (!t) return;
    if (s.modo === "r") { if (!s.cid) return C.avisar("Primero tiene que escribir la paciente.", 1); di("r", t); if (!s.humano) { s.humano = true; s.ops = []; nota("persona", "Recepción tomó la conversación. El asistente deja de responder."); } C.contacto(s.cid, "WhatsApp").catch(function () { }); return transcribir(); }
    if (ocupado) return; var c = s.et === "transf" && !s.humano && /comprobante/.test(C.norm(t)); if (!c) di("p", t); turno(function () { return responde(t); });
  }

  /* ---------- pantalla ---------- */
  function burbuja(m) {
    var h = '<div class="bb ' + m.q + '">' + (m.q === "r" ? "<em>Recepción</em>" : "");
    if (m.recibo) h += '<div class="rec"><span class="gr-chip ojo">Comprobante de ejemplo</span><b>' + e(m.recibo.m) + "</b><dl><dt>Banco</dt><dd>" + e(m.recibo.b) + "</dd><dt>Referencia</dt><dd>" + e(m.recibo.r) + "</dd><dt>De</dt><dd>" + e(m.recibo.n) + "</dd><dt>Fecha</dt><dd>" + e(m.recibo.f) + "</dd></dl></div>";
    if (m.doc && /^https:\/\//.test(m.doc.u)) h += '<a class="doc" href="' + e(m.doc.u) + '" target="_blank" rel="noopener"><i>PDF</i><span><b>Factura electrónica</b><small>' + e(m.doc.n) + "</small></span></a>";
    h += "<p>" + e(m.t) + "</p>";
    return h + "<time>" + e(m.h) + "</time></div>";
  }
  var TIP = { auto: "Automatización", chat: "Asistente", agenda: "Agenda", pago: "Pago", ia: "Revisión con IA", persona: "Recepción", alerta: "Revisar" };
  function pasos() {
    var b = function (w, t, p) { return '<button class="gr-b' + (p ? " p" : "") + '" data-w="' + w + '">' + t + "</button>"; }, l = [], ti = "", su = "";
    if (s.humano) { ti = "La conversación la lleva recepción"; su = "Cambia a Recepción para contestarle desde aquí."; l.push(b("volver", "Devolver la conversación al asistente")); }
    else if (s.et === "transf") { ti = "Probar un comprobante con problemas"; su = "Para ver qué encuentra la IA cuando la foto no es confiable."; l.push(b("editado", "Comprobante editado"), b("usado", "Ya se usó en otro pago")); }
    else if (s.et === "verificando") { ti = "Qué pasa con el pago"; var okv = !s.ctx.esperado; su = okv ? "Recepción revisa la cuenta del banco y lo confirma en Pagos. Aquí puedes simularlo." : "Recepción lo decide en Pagos. Esta conversación sigue sola cuando lo guarden."; if (okv) l.push(b("confirma", "Recepción confirma el depósito", 1)); l.push(b("panel", "Abrir Pagos", !okv)); }
    else if (s.et === "lista" && !s.ctx.reprog) { ti = "Adelantar el tiempo"; su = "En la vida real cada mensaje sale en su momento."; Object.keys(SALTO).forEach(function (k) { l.push(b(k, SALTO[k][0])); }); }
    else if (s.et === "vino") { ti = "Cobrar el tratamiento"; l.push(b("cobra", "Paga en recepción", 1)); }
    return l.length ? "<h3>" + ti + "</h3>" + (su ? "<p>" + su + "</p>" : "") + '<div class="bot">' + l.join("") + "</div>" : "";
  }
  function pintar() {
    if (!caja || !caja.isConnected || !s) return; var ch = caja.querySelector(".wa-msgs"), inp = caja.querySelector(".wa-in input");
    caja.querySelector(".wa-nom").textContent = s.nombre;
    ch.innerHTML = '<div class="dem">Demostración. Nada de esto sale a un teléfono.</div>' + s.msgs.map(burbuja).join("") + (s.tec ? '<div class="bb c tec" aria-label="Escribiendo"><i></i><i></i><i></i></div>' : ""); ch.scrollTop = ch.scrollHeight;
    var o = s.msgs.length ? (s.ops || []) : MENU; caja.querySelector(".wa-ops").innerHTML = s.modo === "r" || ocupado || s.humano ? "" : o.map(function (x) { return '<button data-op="' + e(x) + '">' + e(x) + "</button>"; }).join(""); ch.scrollTop = ch.scrollHeight;
    caja.querySelectorAll(".wa-modo button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.m === s.modo)); }); inp.placeholder = s.modo === "r" ? "Responde como recepción" : "Escribe como la paciente"; caja.querySelector(".wa-in button").disabled = ocupado && s.modo !== "r";
    caja.querySelector(".wa-pasos").innerHTML = pasos(); caja.querySelectorAll(".wa-pasos button").forEach(function (x) { x.disabled = ocupado; });
    caja.querySelector(".wa-log").innerHTML = s.log.length ? s.log.slice().reverse().map(function (l) { return '<li><span class="gr-chip ' + (l.k === "alerta" ? "mal" : l.k === "auto" ? "" : l.k === "persona" ? "ojo" : "g") + '">' + TIP[l.k] + (l.f ? " " + l.f : "") + "</span><time>" + e(l.h) + "</time><p>" + e(l.t) + "</p>" + (l.ir ? '<button class="gr-link" data-gr-ir="' + l.ir + '">' + e(l.il) + "</button>" : "") + (l.pagos ? '<button class="gr-link" data-w="panel">Ver en Pagos</button>' : "") + (l.leales ? '<button class="gr-link" data-w="leales">Ver en Clientes leales</button>' : "") + "</li>"; }).join("") : '<li class="vac">Escribe el primer mensaje en el teléfono. Aquí vas a ver cada cosa que hace el sistema.</li>';
  }
  C.paginas.whatsapp = { menu: "WhatsApp", titulo: "WhatsApp", sub: "Así conversa el sistema con una paciente, de la primera pregunta al pago.", pintar: function (m, ac) {
    caja = m; ac.innerHTML = '<span class="gr-chip ojo">Demostración</span><button class="gr-b">Empezar con otra paciente</button>'; m.classList.add("wa"); if (!s) { try { s = JSON.parse(localStorage.getItem(key())); } catch (x) { } if (!s || s.v !== 3) s = nuevo(); s.tec = false; }
    m.innerHTML = '<div class="wa-tel"><div class="wa-cab"><span class="av">' + e((C.name || "C").charAt(0)) + "</span><div><b>" + e(C.name || "Clínica") + '</b><small>Teléfono de <span class="wa-nom"></span></small></div></div><div class="wa-msgs"></div><div class="wa-ops"></div><form class="wa-in"><input maxlength="500" aria-label="Mensaje" autocomplete="off"><button aria-label="Enviar"><svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor"><path d="M2 3l16 7-16 7 2-6 8-1-8-1z"/></svg></button></form></div><div class="wa-der"><div class="wa-modo" role="group" aria-label="Quién escribe"><span>Escribes como</span><button data-m="p">Paciente</button><button data-m="r">Recepción</button></div><div class="wa-pasos"></div><div class="gr-card wa-lc"><h2>Qué hace el sistema</h2><ul class="wa-log"></ul></div></div>';
    ac.querySelector("button").addEventListener("click", function () { if (ocupado) return; clearInterval(sondeo); s = nuevo(); guardar(); pintar(); });
    m.addEventListener("submit", function (ev) { ev.preventDefault(); var i = m.querySelector(".wa-in input"), t = i.value; if (ocupado && s.modo !== "r") return; i.value = ""; enviar(t); });
    m.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-op],[data-m],[data-w]"); if (!b || b.disabled) return; if (b.dataset.op) return enviar(b.dataset.op); if (b.dataset.m) { s.modo = b.dataset.m; guardar(); return pintar(); }
      var w = b.dataset.w; if (w === "panel" || w === "leales") return C.abrir(w === "panel" ? "pagos" : w); if (ocupado) return;
      if (w === "confirma") turno(confirmaRecep); else if (w === "cobra") turno(cobra); else if (w === "editado" || w === "usado") turno(function () { return comprobante(w); });
      else if (w === "volver") turno(async function () { await C.etiqueta(s.cid, null, ["pide una persona"]); s.humano = false; s.modo = "p"; s.fallos = 0; if (!(s.ops || []).length && ["inicio", "precio"].indexOf(s.et) >= 0) s.ops = MENU; if (s.et === "pago" || s.et === "transf") s.ops = ["Enviar comprobante"]; nota("chat", "El asistente volvió a tomar la conversación."); }); else if (SALTO[w]) turno(SALTO[w][1]);
    });
    C.meta().then(leePrecios).catch(function (x) { C.avisar(x.message, 1); }); pintar(); sondear(true);
  }, salir: function () { clearInterval(sondeo); caja = null; } };
  var st = document.createElement("style"); st.textContent = [
    ".gr-main.wa{display:grid;grid-template-columns:minmax(320px,400px) 1fr;gap:26px;align-items:start}.wa-tel{position:sticky;top:0;height:calc(100vh - 150px);min-height:460px;background:#F6EAE6;border:1px solid #E8CFCB;border-radius:26px;overflow:hidden;display:flex;flex-direction:column}.wa-cab{display:flex;gap:10px;align-items:center;background:#5B1233;color:#fff;padding:13px 16px}.wa-cab b{display:block}.wa-cab small{color:#F3DEDD;font-size:12px}.av{width:36px;height:36px;border-radius:50%;background:#FDF5F3;color:#B5215F;display:grid;place-items:center;font:600 18px Georgia,serif}",
    ".wa-msgs{flex:1;overflow:auto;padding:14px 12px;display:flex;flex-direction:column;gap:8px}.dem{align-self:center;background:#FDF0D9;color:#6E4A0E;border-radius:8px;padding:5px 12px;font-size:12px;font-weight:500;text-align:center}.bb{flex:none;max-width:84%;background:#fff;border-radius:14px 14px 14px 4px;padding:8px 11px;font-size:14px;align-self:flex-start;box-shadow:0 1px 1px rgba(91,18,51,.08)}.bb.p{align-self:flex-end;background:#F6D3DF;border-radius:14px 14px 4px 14px}.bb p{white-space:pre-wrap;overflow-wrap:anywhere}.bb time{display:block;text-align:right;font-size:11px;color:#6F5B64;margin-top:2px}.bb em{display:block;font-style:normal;font-weight:600;font-size:12px;color:#97194E}",
    ".rec{background:#fff;border:1px dashed #DDAEAF;border-radius:10px;padding:10px 12px;margin-bottom:6px;display:grid;gap:5px;justify-items:start}.rec b{font-size:17px;color:#5B1233}.rec dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:0;font-size:12.5px}.rec dt{color:#6F5B64}.rec dd{margin:0}.lnk{display:flex;flex-direction:column;align-items:flex-start;width:100%;margin-top:7px;border:1px solid #DDAEAF;background:#FDF5F3;border-radius:10px;padding:9px 12px;cursor:pointer;color:#97194E}.lnk small{color:#6F5B64}.bb a.doc{display:flex;align-items:center;gap:10px;background:#FDF5F3;border:1px solid #DDAEAF;border-radius:10px;padding:9px 12px;margin-bottom:6px;color:#5B1233;text-decoration:none}.bb a.doc i{font-style:normal;font-size:11px;font-weight:700;background:#B5215F;color:#fff;border-radius:6px;padding:7px 6px}.bb a.doc b,.bb a.doc small{display:block}.bb a.doc small{color:#6F5B64;font-size:12px}",
    ".tec{display:flex;gap:4px;padding:13px}.tec i{width:7px;height:7px;border-radius:50%;background:#C9A3A6;animation:grp 1s infinite alternate}.tec i:nth-child(2){animation-delay:.25s}.tec i:nth-child(3){animation-delay:.5s}@keyframes grp{to{opacity:.25}}@media(prefers-reduced-motion:reduce){.tec i{animation:none}}",
    ".wa-ops{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px 0}.wa-ops:empty{display:none}.wa-ops button{border:1px solid #B5215F;background:#fff;color:#97194E;border-radius:99px;padding:6px 12px;font-size:13px!important;font-weight:500!important;cursor:pointer;min-height:32px}.wa-ops button:hover{background:#FBECEE}.wa-in{display:flex;gap:8px;padding:10px 12px 12px}.wa-in input{flex:1;min-width:0;border:1px solid #E3C9C7;border-radius:99px;padding:9px 15px;background:#fff;color:#3A2A30}.wa-in button{width:40px;height:40px;border:0;border-radius:50%;background:#B5215F;color:#fff;display:grid;place-items:center;cursor:pointer}.wa-in button:disabled{opacity:.5}",
    ".wa-der{display:grid;gap:16px}.wa-modo{display:flex;align-items:center}.wa-modo span{color:#6F5B64;margin-right:10px}.wa-modo button{border:1px solid #DDAEAF;background:#fff;padding:7px 14px;cursor:pointer;color:#7A143F;font-weight:600!important}.wa-modo button:nth-of-type(1){border-radius:8px 0 0 8px}.wa-modo button:nth-of-type(2){border-radius:0 8px 8px 0;border-left:0}.wa-modo button[aria-pressed=true]{background:#5B1233;color:#fff;border-color:#5B1233}.wa-pasos:empty{display:none}.wa-pasos p{color:#6F5B64}.wa-pasos .bot{margin-top:9px}.wa-lc{padding:18px 20px}.wa-log{list-style:none;margin:12px 0 0;padding:0}.wa-log li{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;padding:11px 0;border-top:1px solid #F8ECEA;justify-items:start}.wa-log li time{color:#6F5B64;font-size:12px;align-self:center}.wa-log li p{grid-column:1/-1}.wa-log .gr-link{font-size:13px;grid-column:1/-1}.wa-log .vac{display:block;color:#6F5B64}",
    ".wa-pay{position:absolute;inset:0;background:rgba(58,18,34,.5);display:grid;place-items:center;padding:18px;z-index:3}.wa-pay>div{background:#fff;border-radius:16px;padding:20px;display:grid;gap:11px;justify-items:start;width:100%}.wa-pay b{font-size:24px;color:#5B1233}.wa-pay .chi{color:#6F5B64;font-size:13px}.wa-pay .gr-b{width:100%}@media(max-width:900px){.gr-main.wa{grid-template-columns:1fr}.wa-tel{position:relative;height:560px}}"
  ].join("\n"); (document.head || document.documentElement).appendChild(st);
})();

/* Clientes leales: quien compra mas y cuantos dias lleva sin que el equipo le hable. Mapa en movimiento, ranking y ficha. */
(function () {
  "use strict";
  var C = window.__clinica; if (!C || !C.paginas || C.paginas.leales) return; var e = C.esc, NS = "http://www.w3.org/2000/svg";
  var TI = [{ max: 7, t: "Esta semana", a: "7 días", c: "#2E7D5B", x: "#fff" }, { max: 14, t: "8 a 14 días", a: "14 días", c: "#E3B23C", x: "#3A2A30" }, { max: 30, t: "15 a 30 días", a: "30 días", c: "#C2601F", x: "#fff" }, { max: 1e9, t: "Más de 30 días", a: "más de 30", c: "#B23A3A", x: "#fff" }];
  var SV = { laser: ["Láser", "#B5215F"], facial: ["Facial", "#C9821A"], corporal: ["Corporal", "#00958B"] }, BANDA = [[0, .4], [.4, .6], [.6, .8], [.8, 1]];
  var caja = null, barra = null, L = null, vista = "mapa", por = "compras", suc = "", busca = "", cita = "", on = [1, 1, 1, 1], sel = null, modo = "", error = "", reloj = null, viva = 0, raf = 0, quieto = false, ocupado = false, precios = null, svg = null, W = 0, H = 0, ro = null, arr = null;
  var MAX = 200, DIA = { Mon: "lunes", Tue: "martes", Wed: "miércoles", Thu: "jueves", Fri: "viernes", Sat: "sábado", Sun: "domingo" }, MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], CAL = "M-4.6-3.6h9.2v8.4h-9.2zM-4.6-.9h9.2M-2.2-5.4v2.6M2.2-5.4v2.6";

  /* ---------- datos ---------- */
  function diaN(s) { var m = /(\d\d)\/(\d\d)\/(\d{4})/.exec(s || ""); return m ? Date.UTC(+m[3], m[2] - 1, +m[1]) / 864e5 : null; }
  function minN(s) { var m = /(\d\d)\/(\d\d)\/(\d{4})(?: (\d\d):(\d\d))?/.exec(s || ""); return m ? Date.UTC(+m[3], m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)) / 6e4 : null; }
  function hoyN() { var p = C.partes(); return Date.UTC(+p.year, p.month - 1, +p.day) / 864e5; }
  function cat(n) { if (/^l[aá]ser/i.test(n)) return "laser"; var k = C.norm(n); return Object.keys((precios || {}).corporal || {}).some(function (x) { return C.norm(x) === k; }) ? "corporal" : "facial"; }
  function leer(c, M) {
    var f = {}; (c.customFields || []).forEach(function (x) { Object.keys(M.cf).forEach(function (n) { if (M.cf[n] === x.id) f[n] = x.value != null ? x.value : x.fieldValueString != null ? x.fieldValueString : x.fieldValue; }); });
    var hoy = hoyN(), cp = String(f["Compras"] || "").split("\n").map(function (l) { var q = l.split(" · "); return q.length < 3 ? null : { f: q[0], d: hoy - diaN(q[0]), n: q[1], p: parseFloat(String(q[2]).replace(/[^\d.]/g, "")) || 0, c: cat(q[1]) }; }).filter(function (x) { return x && x.d >= 0 && x.d <= 365; }).sort(function (a, b) { return a.d - b.d; });
    var uc = String(f["Último contacto"] || "").split(" · "), dc = diaN(uc[0]) == null ? null : Math.max(0, hoy - diaN(uc[0])), um = f["Último mensaje"], esp = um && (minN(uc[0]) == null || minN(um) > minN(uc[0])) ? Math.max(0, hoy - diaN(um)) : null;
    var nm = [c.firstNameRaw || c.firstName, c.lastNameRaw || c.lastName].filter(Boolean).join(" ") || c.contactName || "Sin nombre", tot = cp.reduce(function (t, x) { return t + x.p; }, 0);
    return { id: c.id, name: nm, suc: f["Sucursal"] || "", cp: cp, n: cp.length, tot: tot, cada: cp.length > 1 ? Math.round((cp[cp.length - 1].d - cp[0].d) / (cp.length - 1)) : null, dc: dc, canal: uc[1] || "", quien: uc[2] || "", esp: esp, ti: dc == null ? 3 : TI.findIndex(function (t) { return dc <= t.max; }), leal: cp.length >= 5, ses: f["Sesiones restantes"] };
  }
  /* la proxima cita de cada paciente, de hoy en adelante; null si la agenda no contesto */
  async function citas(M) {
    try {
      var a = Date.now(), o = {}, r = await Promise.all(M.cals.map(async function (k) { return ((await C.api("GET", "/calendars/events?locationId=" + C.loc() + "&calendarId=" + k.id + "&startTime=" + a + "&endTime=" + (a + 120 * 864e5))).events || []).map(function (v) { return { id: v.contactId, t: +new Date(v.startTime), n: v.title || "", suc: k.suc, st: v.appointmentStatus || v.appoinmentStatus || "", del: v.deleted }; }); }));
      [].concat.apply([], r).forEach(function (v) { if (!v.id || v.del || v.t < a || ["cancelled", "invalid", "noshow"].indexOf(v.st) >= 0) return; if (!o[v.id] || v.t < o[v.id].t) o[v.id] = v; }); return o;
    } catch (x) { return null; }
  }
  function fcita(t) { var p = C.partes(new Date(t)); return DIA[p.weekday] + " " + (+p.day) + " de " + MES[+p.month - 1] + ", " + C.hora12(+p.hour, +p.minute); }
  async function traer() {
    var M = await C.meta(), out = [], p = 1, r; if (!precios) try { precios = JSON.parse(M.cv["Lista de precios"] || "{}"); } catch (x) { precios = {}; }
    var ci = citas(M);
    do { r = await C.api("POST", "/contacts/search", { locationId: C.loc(), pageLimit: 100, page: p, filters: [{ field: "tags", operator: "contains", value: "cliente" }] }); out = out.concat(r.contacts || []); p++; } while ((r.contacts || []).length === 100 && p < 40);
    ci = await ci; return out.filter(function (c) { return (c.tags || []).indexOf("cliente") >= 0; }).map(function (c) { var x = leer(c, M); x.cita = ci ? ci[c.id] || null : undefined; return x; }).filter(function (c) { return c.n; }).sort(function (a, b) { return b.n - a.n || b.tot - a.tot; });
  }
  var mios = {};  /* lo recien guardado, mientras la busqueda se pone al dia */
  async function cargar(sil) {
    var t = ++viva; if (!sil) { error = ""; pintar(); }
    try {
      var l = await traer(); if (t !== viva || !caja) return; l = l.slice(0, MAX); var viejo = {}; (L || []).forEach(function (c) { viejo[c.id] = c; });
      l.forEach(function (c) { var m = mios[c.id]; if (m && Date.now() < m.h && c.dc !== 0) { c.dc = 0; c.ti = 0; c.esp = null; c.canal = m.canal; c.quien = m.quien; } var v = viejo[c.id]; if (v) ["x", "y", "vx", "vy", "r", "fase", "g", "el"].forEach(function (k) { c[k] = v[k]; }); });
      var nuevo = !L || L.length !== l.length || l.some(function (c) { return !viejo[c.id] || viejo[c.id].n !== c.n; }); L = l; error = ""; if (!sel || !L.some(function (c) { return c.id === sel; })) sel = primero();
      if (nuevo || !svg) pintar(); else { refresca(); if (!modo) ficha(); }
    } catch (x) { if (t !== viva) return; error = x.message; if (!L) pintar(); else C.avisar(x.message, 1); }
  }
  function ver() { return (L || []).filter(function (c) { return !suc || c.suc === suc; }); }
  function pasa(c) { return on[c.ti] && (!cita || c.cita === undefined || !!c.cita === (cita === "con")) && (!busca || C.norm(c.name).indexOf(C.norm(busca)) >= 0); }
  function primero() { var l = ver().slice().sort(function (a, b) { return (b.ti === 3 && b.leal) - (a.ti === 3 && a.leal) || b.n - a.n; })[0]; return l ? l.id : null; }
  function val(c) { return por === "compras" ? c.n : c.tot; }
  function dias(n) { return n === 0 ? "hoy" : n === 1 ? "1 día" : n + " días"; }
  function peso(v) { return v >= 1e4 ? "RD$" + (v / 1e3).toFixed(v >= 1e5 ? 0 : 1).replace(/\.0$/, "") + "k" : C.money(v); }

  /* ---------- pantalla ---------- */
  function tiles() {
    var l = ver(), n = l.length, tc = l.reduce(function (t, c) { return t + c.n; }, 0), q = l.filter(function (c) { return c.cada; }), m30 = l.filter(function (c) { return c.ti === 3; });
    var T = function (k, t, v, f, d, hot) { return '<div class="gr-card gr-tile' + (hot ? " hot" : "") + '"><span>' + t + '</span><b data-k="' + k + '" data-n="' + v + '" data-f="' + f + '"></b><span>' + d + "</span></div>"; };
    return T("l1", "Clientes leales", l.filter(function (c) { return c.leal; }).length, "n", "5 compras o más en 12 meses") + T("l2", "Compraron en 12 meses", l.reduce(function (t, c) { return t + c.tot; }, 0), "rd", tc + " compras de " + n + " clientes") + T("l3", "Vuelven cada", q.length ? Math.round(q.reduce(function (t, c) { return t + c.cada; }, 0) / q.length) : 0, "d", "en promedio") + T("l4", "Con contacto en 14 días", l.filter(function (c) { return c.ti < 2; }).length, "n", "de " + n + " clientes") + T("l5", "Más de 30 días sin contacto", m30.length, "n", l.filter(function (c) { return c.esp != null; }).length + " esperan respuesta", m30.length > 0);
  }
  var ICO = '<svg class="ic" viewBox="-7 -7 14 14" aria-hidden="true"><path d="' + CAL + '"/></svg>';
  function chips() { var l = ver(); return TI.map(function (t, i) { return '<button class="chi" data-ti="' + i + '" aria-pressed="' + !!on[i] + '"><i style="background:' + t.c + '"></i>' + t.t + " <b>" + l.filter(function (c) { return c.ti === i; }).length + "</b></button>"; }).join("") + (l.some(function (c) { return c.cita === undefined; }) ? "" : '<i class="sep"></i>' + [["con", "Con cita"], ["sin", "Sin cita"]].map(function (x) { return '<button class="chi ci" data-ci="' + x[0] + '" aria-pressed="' + (cita === x[0]) + '">' + (x[0] === "con" ? ICO : "") + x[1] + " <b>" + l.filter(function (c) { return !!c.cita === (x[0] === "con"); }).length + "</b></button>"; }).join("")); }
  function pintar() {
    if (!caja) return; cancelAnimationFrame(raf); svg = null; if (ro) ro.disconnect();
    if (error && !L) { caja.innerHTML = '<div class="gr-err" role="alert"><span>' + e(error) + '</span><button class="gr-b" data-a="otra">Volver a intentar</button></div>'; return; }
    if (!L) { caja.innerHTML = '<div class="gr-vacio">Cargando los clientes…</div>'; return; }
    if (!L.length) { caja.innerHTML = '<div class="gr-card gr-vacio">Todavía no hay clientes con compras.</div>'; return; }
    caja.innerHTML = '<section class="gr-tiles le-t">' + tiles() + '</section><section class="le-g"><div class="gr-card le-m"><div class="le-b"><div class="le-c">' + chips() + '</div><input class="gr-in" type="search" id="le-q" placeholder="Buscar cliente" aria-label="Buscar cliente" value="' + e(busca) + '"></div><div class="le-v"></div></div><aside class="gr-card le-f" aria-live="polite"></aside></section>';
    C.anima(caja); if (vista === "mapa") mapa(); else ranking(); ficha();
  }
  function refresca() {          /* cambia numeros y lugares sin volver a dibujar */
    var t = caja.querySelector(".le-t"); t.innerHTML = tiles(); C.anima(t); caja.querySelector(".le-c").innerHTML = chips(); if (vista === "mapa" && svg) { hogares(); viste(); } else ranking();
  }

  /* ---------- mapa en movimiento ---------- */
  function E(n, a, p) { var x = document.createElementNS(NS, n); for (var k in a) x.setAttribute(k, a[k]); if (p) p.appendChild(x); return x; }
  function eje() { return [W / 2 - 30, H / 2 - 22]; }
  /* cada grupo recibe un anillo tan ancho como el espacio que ocupan sus burbujas */
  function hogares() {
    var l = ver(), mx = Math.max.apply(null, l.map(val).concat(1)), cx = W / 2, cy = H / 2, X = eje(), ax = X[0], ay = X[1], k = 1, area = function (c) { return Math.pow(c.rt + 12, 2); }, sum = function (q) { return q.reduce(function (t, c) { return t + area(c); }, 0); };
    for (var v = 0; v < 12; v++) { l.forEach(function (c) { c.rt = Math.max(21, Math.min(31, c.name.split(" ")[0].length * 2.32 + 2.8), (24 + 29 * Math.sqrt(val(c) / mx)) * k); }); if (sum(l) <= ax * ay * .74) break; k *= .93; }
    var tot = sum(l) || 1, ac = 0; TI.forEach(function (t, i) { var q = l.filter(function (c) { return c.ti === i; }).sort(function (a, b) { return val(b) - val(a); }), n = q.length, b0 = Math.sqrt(ac / tot), b1; ac += sum(q); b1 = Math.sqrt(ac / tot); BANDA[i] = [b0, b1];
      q.forEach(function (c, j) { var f = Math.sqrt(b0 * b0 + (b1 * b1 - b0 * b0) * (j + .5) / n), th = i ? (j + (j % 2 ? .18 : -.18)) / n * 6.2832 + i * 1.3 : j * 2.39996; c.hx = cx + Math.cos(th) * f * ax; c.hy = cy + Math.sin(th) * f * ay; }); });
    if (svg) anillos();
  }
  function mapa() {
    var v = caja.querySelector(".le-v"); v.className = "le-v mapa"; v.innerHTML = '<div class="le-tip" hidden></div><div class="le-l"><span>Cada punto es una compra:</span>' + Object.keys(SV).map(function (k) { return '<span><i style="background:' + SV[k][1] + '"></i>' + SV[k][0] + "</span>"; }).join("") + '<span><i class="an"></i>Cliente leal</span><span>' + ICO + 'Ya tiene cita</span><span class="mas">Más cerca del centro, contacto más reciente.</span></div>';
    medir(v); svg = E("svg", { role: "group", "aria-label": "Clientes ubicados según los días desde el último contacto" }); v.insertBefore(svg, v.firstChild);
    var d = E("defs", {}, svg), g = E("radialGradient", { id: "gr-luz", cx: "34%", cy: "28%", r: "75%" }, d); E("stop", { offset: "0%", "stop-color": "#fff", "stop-opacity": .42 }, g); E("stop", { offset: "60%", "stop-color": "#fff", "stop-opacity": 0 }, g); E("g", { class: "an-g" }, svg); hogares();
    ver().slice().reverse().forEach(function (c, i) {
      var G = E("g", { class: "bu", tabindex: 0, role: "button", "data-id": c.id }, svg); c.el = { G: G }; if (c.x == null) { c.x = W / 2 + Math.cos(i) * 8; c.y = H / 2 + Math.sin(i) * 8; c.vx = c.vy = 0; c.r = 1; } c.fase = c.fase || i * 1.7;
      c.el.pista = E("circle", { class: "pi" + (c.leal ? " leal" : ""), fill: "none" }, G); c.el.pts = E("g", {}, G); c.el.q = c.cp.slice(0, 14).map(function (k) { return E("circle", { r: 2.6 + Math.sqrt(k.p / 4500) * 2.4, fill: SV[k.c][1], stroke: "#fff", "stroke-width": 1 }, c.el.pts); });
      c.el.b = E("circle", { class: "cu" }, G); c.el.z = E("circle", { fill: "url(#gr-luz)", "pointer-events": "none" }, G); c.el.n = E("text", { "text-anchor": "middle", "pointer-events": "none", class: "no" }, G); c.el.n.textContent = c.name.split(" ")[0]; c.el.d = E("text", { "text-anchor": "middle", "pointer-events": "none", class: "di" }, G); c.el.w = E("circle", { r: 5, class: "es" }, G); c.el.a = E("g", { class: "ag" }, G); E("circle", { r: 9 }, c.el.a); E("path", { d: CAL }, c.el.a);
    });
    viste(); ro = new ResizeObserver(function () { if (!svg || !v.clientWidth || (v.clientWidth === W && v.clientHeight - 38 === H)) return; medir(v); hogares(); if (quieto) asienta(); }); ro.observe(v);
    if (quieto) asienta(); else { cancelAnimationFrame(raf); raf = requestAnimationFrame(cuadro); }
  }
  function medir(v) { W = v.clientWidth; H = v.clientHeight - 38; }
  function anillos() { var g = svg.querySelector(".an-g"), X = eje(); g.innerHTML = ""; svg.setAttribute("viewBox", "0 0 " + W + " " + H); [3, 2, 1, 0].forEach(function (i) { if (BANDA[i][1] - BANDA[i][0] > .001) E("ellipse", { cx: W / 2, cy: H / 2, rx: BANDA[i][1] * X[0] + (i === 3 ? 22 : 0), ry: BANDA[i][1] * X[1] + (i === 3 ? 16 : 0), class: "an" + i }, g); }); }
  function viste() {
    ver().forEach(function (c) { if (!c.el) return; var k = c.el; k.b.style.fill = TI[c.ti].c; k.d.textContent = dias(c.dc); k.n.style.fill = k.d.style.fill = TI[c.ti].x; k.w.style.display = c.esp != null ? "" : "none"; k.a.style.display = c.cita ? "" : "none"; k.G.setAttribute("aria-label", c.name + ", " + c.n + " compras, último contacto " + (c.dc ? "hace " + dias(c.dc) : "hoy") + (c.cita ? ", tiene cita el " + fcita(c.cita.t) : "")); k.G.classList.toggle("se", c.id === sel); k.G.classList.toggle("of", !pasa(c)); });
  }
  function fisica(t) {
    var l = ver(), i, j, a, b, dx, dy, d, m, X = eje(), lo, hi;
    for (i = 0; i < l.length; i++) { a = l[i]; if (a.vx == null) a.vx = a.vy = 0; if (a === arr) continue; a.vx += (a.hx - a.x) * .0035 + Math.cos(t * .0006 + a.fase) * .012; a.vy += (a.hy - a.y) * .0035 + Math.sin(t * .00075 + a.fase * 1.3) * .012; a.r += (a.rt - a.r) * .07;
      dx = (a.x - W / 2) / X[0]; dy = (a.y - H / 2) / X[1]; d = Math.sqrt(dx * dx + dy * dy) || .01; m = a.r / X[1] * .62; lo = a.ti ? BANDA[a.ti][0] + m : 0; hi = Math.max(lo, BANDA[a.ti][1] - m * .7); if (hi < lo + .01) lo = hi = (BANDA[a.ti][0] + BANDA[a.ti][1]) / 2; m = d < lo ? lo - d : d > hi ? hi - d : 0; if (m) { a.vx += dx / d * m * X[0] * .02; a.vy += dy / d * m * X[1] * .02; } }
    for (i = 0; i < l.length; i++) for (j = i + 1; j < l.length; j++) { a = l[i]; b = l[j]; dx = b.x - a.x; dy = b.y - a.y; m = a.r + b.r + 16; if (Math.abs(dx) > m || Math.abs(dy) > m) continue; d = Math.sqrt(dx * dx + dy * dy) || .01; if (d < m) { m = (m - d) / d * .05; dx *= m; dy *= m; if (a !== arr) { a.vx -= dx; a.vy -= dy; } if (b !== arr) { b.vx += dx; b.vy += dy; } } }
    for (i = 0; i < l.length; i++) { a = l[i]; if (a === arr) continue; a.vx *= .9; a.vy *= .9; a.x = Math.max(a.r + 13, Math.min(W - a.r - 13, a.x + a.vx)); a.y = Math.max(a.r + 13, Math.min(H - a.r - 13, a.y + a.vy)); }
    /* ninguna burbuja tapa a otra: se separan hasta no tocarse */
    for (var v = 0; v < 5; v++) for (i = 0; i < l.length; i++) for (j = i + 1; j < l.length; j++) { a = l[i]; b = l[j]; dx = b.x - a.x; dy = b.y - a.y; m = a.r + b.r + 5; if (Math.abs(dx) > m || Math.abs(dy) > m) continue; d = Math.sqrt(dx * dx + dy * dy) || .01; if (d >= m) continue;
      m = (m - d) / d * (a === arr || b === arr ? 1 : .5); dx *= m; dy *= m; if (a !== arr) { a.x = Math.max(a.r + 13, Math.min(W - a.r - 13, a.x - dx)); a.y = Math.max(a.r + 13, Math.min(H - a.r - 13, a.y - dy)); } if (b !== arr) { b.x = Math.max(b.r + 13, Math.min(W - b.r - 13, b.x + dx)); b.y = Math.max(b.r + 13, Math.min(H - b.r - 13, b.y + dy)); } }
  }
  function dibuja(t) {
    ver().forEach(function (c) {
      var k = c.el; if (!k) return; k.G.setAttribute("transform", "translate(" + c.x.toFixed(1) + "," + c.y.toFixed(1) + ")"); k.pts.setAttribute("transform", "rotate(" + ((t * .006 * (c.leal ? 1 : .6) + c.fase * 60) % 360).toFixed(1) + ")"); if (Math.abs((k.r || 0) - c.r) < .15) return; k.r = c.r;
      k.b.setAttribute("r", c.r); k.z.setAttribute("r", c.r); k.pista.setAttribute("r", c.r + 7); k.q.forEach(function (p, i) { var a = i / k.q.length * 6.2832; p.setAttribute("cx", (Math.cos(a) * (c.r + 7)).toFixed(1)); p.setAttribute("cy", (Math.sin(a) * (c.r + 7)).toFixed(1)); }); k.w.setAttribute("cx", c.r * .72); k.w.setAttribute("cy", -c.r * .72); k.a.setAttribute("transform", "translate(" + (-c.r * .74).toFixed(1) + "," + (-c.r * .74).toFixed(1) + ")");
      var f = Math.min(14, c.r * .46, (c.r * 2 - 5) / (k.n.textContent.length * .57)), g = f >= 8; k.n.classList.toggle("fu", !g); k.n.style.fontSize = (g ? f : 10.5) + "px"; k.n.setAttribute("y", g ? -1 : c.r + 19); k.d.style.fontSize = (g ? Math.max(9.5, f * .8) : 9.5) + "px"; k.d.setAttribute("y", g ? f * .95 : 3.5); k.d.textContent = g ? dias(c.dc) : c.dc === 0 ? "hoy" : c.dc + "d";
    });
  }
  function cuadro(t) { if (!svg || !caja) return; fisica(t); dibuja(t); if (!quieto) raf = requestAnimationFrame(cuadro); }
  function asienta() { for (var i = 0; i < 420; i++) fisica(0); dibuja(0); }

  /* ---------- ranking ---------- */
  function ranking() {
    if (ro) ro.disconnect(); var v = caja.querySelector(".le-v"), l = ver().filter(pasa).sort(function (a, b) { return val(b) - val(a) || b.tot - a.tot; }), mx = Math.max.apply(null, l.map(val).concat(1)), antes = {}; cancelAnimationFrame(raf); svg = null;
    v.querySelectorAll(".ra").forEach(function (r) { antes[r.dataset.id] = [r.offsetTop, r.querySelector(".ba i").style.width]; }); var sc = v.scrollTop; v.className = "le-v rank";
    v.innerHTML = l.length ? l.map(function (c, i) { return '<button class="ra' + (c.id === sel ? " se" : "") + '" data-id="' + c.id + '"><em>' + (i + 1) + '</em><span class="nn">' + e(c.name) + (c.leal ? ' <small>Leal</small>' : "") + '</span><span class="ba"><i style="width:' + (antes[c.id] ? antes[c.id][1] : "0%") + '"></i></span><span class="va">' + (por === "compras" ? c.n + (c.n === 1 ? " compra" : " compras") : C.money(c.tot)) + '</span><span class="cd"><i style="background:' + TI[c.ti].c + '"></i>' + (c.dc === 0 ? "Hoy" : "Hace " + dias(c.dc)) + (c.esp != null ? ' <b title="Espera respuesta">Espera</b>' : "") + (c.cita ? '<span class="rc" title="Cita el ' + fcita(c.cita.t) + '">' + ICO + "</span>" : "") + "</span></button>"; }).join("") : '<div class="gr-vacio">No hay clientes con ese filtro.</div>'; v.scrollTop = sc;
    v.querySelectorAll(".ra").forEach(function (r, i) { var c = l[i], a = antes[c.id], b = r.querySelector(".ba i"); if (a && !quieto && a[0] !== r.offsetTop) r.animate([{ transform: "translateY(" + (a[0] - r.offsetTop) + "px)" }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" }); requestAnimationFrame(function () { requestAnimationFrame(function () { b.style.width = (val(c) / mx * 100).toFixed(1) + "%"; }); }); });
  }

  /* ---------- ficha ---------- */
  function sugerido(c) { var n = c.name.split(" ")[0], u = c.cp[0]; if (c.esp != null) return "Hola " + n + ", perdona la demora. Cuéntame, ¿en qué te ayudo?"; if (c.cita) return "Hola " + n + ", te esperamos el " + fcita(c.cita.t) + ". Si necesitas cambiar la hora, escríbeme por aquí."; if (u.d <= 14) return "Hola " + n + ", ¿cómo te has sentido después de tu cita? Si tienes alguna duda, escríbeme por aquí."; return "Hola " + n + ", hace " + Math.round(u.d / 7) + " semanas que no te vemos. La última vez viniste por " + u.n.charAt(0).toLowerCase() + u.n.slice(1) + ". ¿Te busco un horario?"; }
  function ficha() {
    var f = caja && caja.querySelector(".le-f"), c = (L || []).find(function (x) { return x.id === sel; }); if (!f) return; if (!c) { f.innerHTML = '<div class="gr-vacio">Elige un cliente.</div>'; return; }
    var por3 = {}; c.cp.forEach(function (x) { por3[x.c] = (por3[x.c] || 0) + 1; }); var t = TI[c.ti];
    var h = '<div class="cab"><h2>' + e(c.name) + '</h2><div class="pl">' + (c.leal ? '<span class="gr-chip ma">Cliente leal</span>' : "") + (c.suc ? '<span class="gr-chip g">' + e(c.suc) + "</span>" : "") + "</div></div>";
    h += '<div class="dd"><b style="color:' + (c.ti === 1 ? "#8A6410" : t.c) + '" data-k="dc" data-n="' + (c.dc || 0) + '" data-f="n"></b><div><strong>' + (c.dc === 0 ? "Hablaron hoy" : c.dc === 1 ? "día sin contacto" : "días sin contacto") + "</strong><span>" + (c.canal ? "El último fue por " + e(c.canal.replace(/^En la clínica$/, "visita a la clínica").replace("Llamada", "llamada")) : "Sin registro") + "</span></div></div>";
    if (c.esp != null) h += '<p class="ver mal">Escribió ' + (c.esp === 0 ? "hoy" : "hace " + dias(c.esp)) + " y nadie le ha contestado.</p>";
    if (c.cita !== undefined) h += '<p class="pc' + (c.cita ? "" : " no") + '">' + ICO + "<span>" + (c.cita ? "<strong>Próxima cita: " + fcita(c.cita.t) + "</strong>" + e([c.cita.n, c.cita.suc, c.cita.st === "new" ? "por confirmar" : ""].filter(Boolean).join(" · ")) : "<strong>No tiene cita reservada</strong>") + "</span></p>";
    if (modo === "msg") h += '<form class="dec" data-f="msg"><label>Mensaje de WhatsApp<textarea class="gr-in" name="txt" rows="4" maxlength="600">' + e(sugerido(c)) + '</textarea></label><p class="ej">Ejemplo. Queda guardado en su ficha y no sale a un teléfono.</p><p class="fe" role="alert"></p><div class="bot"><button class="gr-b p" type="submit">Guardar mensaje</button><button class="gr-b" type="button" data-a="no">Cancelar</button></div></form>';
    else if (modo === "reg") h += '<form class="dec" data-f="reg"><label>¿Cómo le hablaste?<select class="gr-sel" name="canal"><option>Llamada</option><option>WhatsApp</option><option>En la clínica</option></select></label><label>Nota (opcional)<input class="gr-in" name="txt" maxlength="200"></label><p class="fe" role="alert"></p><div class="bot"><button class="gr-b p" type="submit">Guardar contacto</button><button class="gr-b" type="button" data-a="no">Cancelar</button></div></form>';
    else h += '<div class="bot"><button class="gr-b p" data-a="msg">Escribirle</button><button class="gr-b" data-a="reg">Ya le hablé</button><button class="gr-link" data-gr-ir="/contacts/detail/' + c.id + '">Ver ficha</button></div>';
    h += '<div class="st"><div><span>Compras</span><b data-k="n" data-n="' + c.n + '" data-f="n"></b></div><div><span>Ha gastado</span><b data-k="t" data-n="' + c.tot + '" data-f="rd"></b></div><div><span>Última compra</span><b>' + (c.cp[0].d === 0 ? "Hoy" : "Hace " + dias(c.cp[0].d)) + "</b></div><div><span>Vuelve cada</span><b>" + (c.cada ? c.cada + " días" : "Primera vez") + "</b></div></div>";
    h += '<div class="pb">' + Object.keys(SV).filter(function (k) { return por3[k]; }).map(function (k) { return '<i style="flex:' + por3[k] + ";background:" + SV[k][1] + '"></i>'; }).join("") + '</div><div class="pt">' + Object.keys(SV).filter(function (k) { return por3[k]; }).map(function (k) { return '<span><i style="background:' + SV[k][1] + '"></i>' + SV[k][0] + " " + por3[k] + "</span>"; }).join("") + "</div>";
    h += '<h3>Compras de 12 meses</h3><ul class="co">' + c.cp.map(function (x) { return '<li><i style="background:' + SV[x.c][1] + '"></i><span>' + e(x.n) + "<small>" + e(x.f) + "</small></span><b>" + C.money(x.p) + "</b></li>"; }).join("") + "</ul>";
    f.innerHTML = h; C.anima(f, true);
  }
  function elegir(id, foco) { sel = id; modo = ""; if (vista === "mapa") { viste(); var c = L.find(function (x) { return x.id === id; }); if (svg && c && c.el && !foco) svg.appendChild(c.el.G); } else caja.querySelectorAll(".ra").forEach(function (r) { r.classList.toggle("se", r.dataset.id === id); }); ficha(); if (caja.clientWidth < 900) caja.querySelector(".le-f").scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "start" }); }
  async function guardar(ev) {
    ev.preventDefault(); if (ocupado) return; var fo = ev.target, c = L.find(function (x) { return x.id === sel; }), b = fo.querySelector("[type=submit]"), fe = fo.querySelector(".fe"), msg = fo.dataset.f === "msg", txt = fo.elements.txt.value.trim(), canal = msg ? "WhatsApp" : fo.elements.canal.value, o = b.textContent; fe.textContent = "";
    if (msg && !txt) { fe.textContent = "Escribe el mensaje."; return; } ocupado = true; b.disabled = true; b.textContent = "Guardando…";
    try {
      var u = await C.usuario(); if (msg || txt) await C.api("POST", "/contacts/" + c.id + "/notes", { title: msg ? "WhatsApp de ejemplo" : canal, body: txt }); await C.contacto(c.id, canal);
      mios[c.id] = { h: Date.now() + 60000, canal: canal, quien: u }; c.dc = 0; c.ti = 0; c.esp = null; c.canal = canal; c.quien = u; modo = ""; refresca(); ficha(); C.avisar((msg ? "Mensaje guardado. " : "Contacto guardado. ") + c.name.split(" ")[0] + " pasó a Esta semana.");
    } catch (x) { fe.textContent = x.message; b.disabled = false; b.textContent = o; } ocupado = false;
  }
  function raton(ev) {
    if (!svg) return; var tip = caja.querySelector(".le-tip"), g = ev.target.closest && ev.target.closest(".bu"), v = caja.querySelector(".le-v").getBoundingClientRect();
    if (arr) { arr.x = Math.max(arr.r, Math.min(W - arr.r, ev.clientX - v.left)); arr.y = Math.max(arr.r, Math.min(H - arr.r, ev.clientY - v.top)); arr.mov = (arr.mov || 0) + 1; tip.hidden = true; return; }
    if (!g) { tip.hidden = true; return; } var c = L.find(function (x) { return x.id === g.dataset.id; }); tip.innerHTML = "<b>" + e(c.name) + "</b><span>" + c.n + (c.n === 1 ? " compra, " : " compras, ") + C.money(c.tot) + "</span><span>" + (c.dc === 0 ? "Hablaron hoy" : dias(c.dc) + " sin contacto") + (c.esp != null ? ". Espera respuesta" : "") + "</span>" + (c.cita ? "<span>Cita: " + fcita(c.cita.t) + "</span>" : c.cita === null ? "<span>Sin cita reservada</span>" : ""); tip.hidden = false; tip.style.left = Math.min(W - 210, ev.clientX - v.left + 14) + "px"; tip.style.top = Math.min(H - 80, ev.clientY - v.top + 14) + "px";
  }
  C.paginas.leales = { menu: "Clientes leales", titulo: "Clientes leales", sub: "Quién compra más y cuánto tiempo lleva sin que le hablen.", pintar: function (m, ac) {
    caja = m; m.classList.add("le"); modo = ""; svg = null; quieto = matchMedia("(prefers-reduced-motion: reduce)").matches; (L || []).forEach(function (c) { c.x = c.el = null; });
    var seg = function (n, l, a) { return '<div class="seg" role="group" aria-label="' + n + '">' + l.map(function (x) { return '<button data-' + a + '="' + x[0] + '" aria-pressed="' + ((a === "v" ? vista : por) === x[0]) + '">' + x[1] + "</button>"; }).join("") + "</div>"; };
    ac.innerHTML = '<span class="gr-chip">Datos de ejemplo</span>' + seg("Ver", [["mapa", "Mapa"], ["ranking", "Ranking"]], "v") + seg("Ordenar por", [["compras", "Por compras"], ["dinero", "Por dinero"]], "p") + '<select class="gr-sel" aria-label="Sucursal"><option value="">Las dos sucursales</option></select><button class="gr-b" data-x="pausa">' + (quieto ? "Mover" : "Pausar") + "</button>"; barra = ac;
    C.meta().then(function (M) { var s = ac.querySelector("select"); M.sucs.forEach(function (x) { var o = document.createElement("option"); o.value = o.textContent = x; o.selected = x === suc; s.appendChild(o); }); }).catch(function () { });
    ac.querySelector("select").addEventListener("change", function () { suc = this.value; (L || []).forEach(function (c) { c.el = null; }); sel = primero(); modo = ""; pintar(); });
    ac.addEventListener("click", function (ev) {
      var b = ev.target.closest("button"); if (!b) return; if (b.dataset.x) { quieto = !quieto; b.textContent = quieto ? "Mover" : "Pausar"; if (!quieto && svg) raf = requestAnimationFrame(cuadro); return; }
      if (b.dataset.v) { if (vista === b.dataset.v) return; vista = b.dataset.v; } else por = b.dataset.p; ac.querySelectorAll(".seg button").forEach(function (x) { x.setAttribute("aria-pressed", String((x.dataset.v || x.dataset.p) === (x.dataset.v ? vista : por))); }); if (!L || !L.length) return;
      if (b.dataset.v) { if (vista === "mapa") mapa(); else ranking(); } else if (vista === "mapa") { hogares(); if (quieto) asienta(); } else ranking();
    });
    m.addEventListener("click", function (ev) {
      var q0 = ev.target.closest("[data-ci]"); if (q0) { cita = cita === q0.dataset.ci ? "" : q0.dataset.ci; caja.querySelectorAll("[data-ci]").forEach(function (x) { x.setAttribute("aria-pressed", String(x.dataset.ci === cita)); }); return vista === "mapa" ? viste() : ranking(); }
      var t = ev.target.closest("[data-ti]"), a = ev.target.closest("[data-a]"), r = ev.target.closest(".ra,.bu"); if (t) { var i = +t.dataset.ti; on[i] = on[i] ? 0 : 1; t.setAttribute("aria-pressed", String(!!on[i])); return vista === "mapa" ? viste() : ranking(); }
      if (a) { if (a.dataset.a === "otra") return cargar(); modo = a.dataset.a === "no" ? "" : a.dataset.a; ficha(); var q = caja.querySelector(".le-f form [name]"); if (q) q.focus(); return; }
      if (r && !r.dataset.mov) elegir(r.dataset.id); if (r) delete r.dataset.mov;
    });
    m.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && modo) { modo = ""; ficha(); } var g = ev.target.closest && ev.target.closest(".bu"); if (g && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); elegir(g.dataset.id, 1); } });
    m.addEventListener("input", function (ev) { if (ev.target.id !== "le-q") return; busca = ev.target.value; if (vista === "mapa") viste(); else ranking(); }); m.addEventListener("submit", guardar);
    m.addEventListener("pointerdown", function (ev) { var g = ev.target.closest(".bu"); if (!g || quieto) return; arr = L.find(function (x) { return x.id === g.dataset.id; }); arr.mov = 0; }); m.addEventListener("pointermove", raton); m.addEventListener("pointerleave", function () { arr = null; });
    m.addEventListener("pointerup", function () { if (!arr) return; if (arr.mov > 5) arr.el.G.dataset.mov = 1; arr.vx = arr.vy = 0; arr = null; });
    if (L) pintar(); cargar(!!L); clearInterval(reloj); reloj = setInterval(function () { if (!document.hidden && !ocupado && !modo) cargar(true); }, 30000);
  }, salir: function () { clearInterval(reloj); cancelAnimationFrame(raf); if (ro) ro.disconnect(); viva++; caja = svg = arr = null; } };
  var st = document.createElement("style"); st.textContent = [
    ".gr-main.le{display:flex;flex-direction:column;gap:16px;padding:18px 24px}.gr-main.le .gr-tiles{grid-template-columns:repeat(auto-fit,minmax(170px,1fr));flex:none}.gr-main.le .gr-tile{padding:11px 16px}.le-g{flex:1;min-height:440px;display:grid;grid-template-columns:1fr 340px;gap:16px}.le-m{display:flex;flex-direction:column;overflow:hidden;min-width:0;min-height:0}.le-b{display:flex;justify-content:space-between;gap:10px;padding:11px 14px;flex-wrap:wrap;border-bottom:1px solid #F8ECEA}.le-c{display:flex;gap:7px;flex-wrap:wrap}#le-q{width:170px;min-height:34px;padding:5px 11px}",
    ".chi{display:inline-flex;align-items:center;gap:7px;border:1px solid #EBD5D2;border-radius:99px;background:#fff;color:#3A2A30;padding:5px 12px;font-size:13px!important;cursor:pointer;min-height:34px}.chi i{width:10px;height:10px;border-radius:50%}.chi[aria-pressed=false]{opacity:.45;text-decoration:line-through}.seg{display:inline-flex;border:1px solid #DDAEAF;border-radius:8px;overflow:hidden}.seg button{border:0;background:#fff;color:#7A143F;padding:8px 12px;font-weight:600!important;cursor:pointer;min-height:36px}.seg button+button{border-left:1px solid #DDAEAF}.seg button[aria-pressed=true]{background:#5B1233;color:#fff}",
    ".le-v{flex:1;min-height:0;position:relative}.le-v.mapa{overflow:hidden;background:#fff}.le-v>svg{position:absolute;left:0;top:0;width:100%;height:calc(100% - 38px);touch-action:pan-y}.le-v ellipse{stroke-width:1.2;transition:rx .8s,ry .8s}.le-v .an0{fill:#EAF4EE;stroke:#B9D9C8}.le-v .an1{fill:#FCF5E0;stroke:#EBD59A}.le-v .an2{fill:#FBEEE3;stroke:#EBC7A9}.le-v .an3{fill:#FBEFEE;stroke:#EDCBCA}",
    ".bu{cursor:pointer;outline:none;transition:opacity .3s}.bu .cu{transition:fill .9s;stroke:#fff;stroke-width:1.5}.bu .pi{stroke:rgba(91,18,51,.13);stroke-width:1}.bu .pi.leal{stroke:#B5215F;stroke-width:1.8}.bu:hover .cu{filter:brightness(1.08)}.bu.se .cu{stroke:#5B1233;stroke-width:4}.bu:focus-visible .cu{stroke:#5B1233;stroke-width:4}.bu.of{opacity:.1;pointer-events:none}.bu text{font-family:Inter,system-ui,sans-serif}.bu .no{font-weight:600}.bu .no.fu{fill:#3A2A30!important;paint-order:stroke;stroke:rgba(255,255,255,.85);stroke-width:3px}.bu .di{font-weight:500}.bu .es{fill:#B5215F;stroke:#fff;stroke-width:2;animation:gres 1.3s infinite alternate ease-in-out}@keyframes gres{to{r:7.5px}}@media(prefers-reduced-motion:reduce){.bu .es{animation:none}}",
    ".le-tip{position:absolute;z-index:2;background:#3A1223;color:#fff;border-radius:9px;padding:8px 12px;font-size:12.5px;pointer-events:none;display:grid;width:max-content;max-width:230px}.le-tip[hidden]{display:none}.le-l{position:absolute;left:0;right:0;bottom:0;height:38px;padding:0 14px;align-items:center;border-top:1px solid #F8ECEA;background:#fff;display:flex;gap:0 14px;white-space:nowrap;overflow:hidden;font-size:12px;color:#6B5760;pointer-events:none}.le-l span,.pt span{display:inline-flex;align-items:center;gap:5px}.le-l i,.pt i{width:8px;height:8px;border-radius:50%}.le-l i.an{width:12px;height:12px;border:2px solid #B5215F;background:none}",
    ".le-v.rank{overflow:auto;padding:6px 8px}.ra{display:grid;grid-template-columns:30px minmax(120px,190px) 1fr 96px 170px;gap:12px;align-items:center;width:100%;border:0;background:#fff;border-radius:8px;padding:8px 10px;text-align:left;cursor:pointer;color:#3A2A30}.ra:hover{background:#FDF5F3}.ra.se{background:#FBECEE;box-shadow:inset 3px 0 #B5215F}.ra em{font-style:normal;color:#6F5B64;text-align:right}.ra .nn{font-weight:600}.ra small{font-weight:600;color:#97194E;background:#F3DEDD;border-radius:99px;padding:1px 8px;margin-left:4px}.ba{height:14px;background:#F8ECEA;border-radius:4px;overflow:hidden}.ba i{display:block;height:100%;background:#B5215F;border-radius:4px;transition:width .8s cubic-bezier(.2,.8,.2,1)}.va{text-align:right;font-variant-numeric:tabular-nums}.cd i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:7px}.cd b{font-size:12px;color:#A12F2F;margin-left:4px}",
    ".le-f{padding:18px;overflow:auto;display:flex;flex-direction:column;gap:13px;min-height:0}.le-f>*{flex:none}.pl{display:flex;gap:6px;margin-top:7px;flex-wrap:wrap}.gr-chip.ma{background:#B5215F;color:#fff}.dd{display:flex;gap:14px;align-items:center;border:1px solid #F0DDD8;border-radius:12px;padding:10px 16px}.dd>b{font:700 38px/1 Inter,system-ui,sans-serif;letter-spacing:-.03em;min-width:48px;text-align:center}.dd strong,.dd span{display:block}.dd span{color:#6F5B64;font-size:13px}.le-f .ver{margin:0!important}.le-f textarea{resize:vertical;line-height:1.5}.ej{color:#6F5B64;font-size:12.5px}",
    ".st{display:grid;grid-template-columns:1fr 1fr;gap:11px 14px}.st span{display:block;color:#6F5B64;font-size:12.5px}.st b{font-size:17px;color:#5B1233}.pb{display:flex;gap:2px;height:9px}.pb i{border-radius:3px}.pt{display:flex;gap:12px;flex-wrap:wrap;font-size:12.5px;margin-top:-5px}.co{list-style:none;margin:-4px 0 0;padding:0}.co li{display:grid;grid-template-columns:10px 1fr auto;gap:10px;align-items:center;padding:7px 0;border-top:1px solid #F8ECEA}.co i{width:9px;height:9px;border-radius:50%}.co small{display:block;color:#6F5B64;font-size:12px}.co b{font-weight:600}",
    ".le-c .sep{width:1px;align-self:stretch;background:#EBD5D2;margin:4px 3px}.chi.ci[aria-pressed=false]{opacity:1;text-decoration:none}.chi.ci[aria-pressed=true]{background:#5B1233;border-color:#5B1233;color:#fff}.ic{width:15px;height:15px;flex:none;fill:none;stroke:#7A143F;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.chi.ci[aria-pressed=true] .ic{stroke:#fff}.bu .ag circle{fill:#fff;stroke:#5B1233;stroke-width:1.4}.bu .ag path{fill:none;stroke:#5B1233;stroke-width:1.5;stroke-linejoin:round;stroke-linecap:round}.pc{display:flex;gap:10px;align-items:center;margin:0!important;border:1px solid #E3C9C7;background:#FDF5F3;border-radius:10px;padding:9px 13px;font-size:13px;color:#6F5B64}.pc strong{display:block;color:#3A2A30;font-size:14px}.pc .ic{width:22px;height:22px}.pc.no{background:#fff}.rc{margin-left:6px;vertical-align:-3px;display:inline-block}",
    "@media(max-width:1000px){.le-g{grid-template-columns:1fr;flex:none}.le-v.mapa{height:460px;flex:none}.ra{grid-template-columns:24px 1fr 84px;gap:4px 10px}.ra .ba{grid-column:2/-1;grid-row:2}.ra .cd{grid-column:2/-1}}"
  ].join("\n"); (document.head || document.documentElement).appendChild(st);
})();

/* Como funciona: cada automatizacion paso a paso, con los mensajes reales que tiene y por que existe. Lee el estado de la cuenta. */
(function () {
  "use strict";
  var C = window.__clinica; if (!C || !C.paginas || C.paginas.como) return; var e = C.esc, caja = null, tab = 0, sel = null, vivo = null, reloj = [], vuelta = 0;
  /* lo que no es una automatizacion de la cuenta pero la clinica tambien necesita entender */
  var EXTRA = [
    { id: "T1", g: "Cobros", n: "Depósito por transferencia", cuando: "La paciente aparta su cita.", porque: "El depósito guarda el horario. La paciente transfiere y manda la foto del comprobante por el mismo WhatsApp.", pag: "whatsapp", s: [
      ["msg", "La paciente recibe la instrucción", "Para confirmarla, el depósito es de RD$500. Transfiere a la cuenta de la clínica en Popular, Banreservas o BHD y mándame la foto del comprobante."],
      ["p", "Manda la foto del comprobante", "La conversación sigue en WhatsApp. No tiene que entrar a ninguna página."],
      ["p", "La IA revisa la foto", "Lee el monto, el banco, la referencia, la fecha y a nombre de quién está. Busca señales de que la imagen fue editada y si ya se usó en otro pago."],
      ["p", "Queda en Depósitos por verificar", "Con lo que encontró la IA. Lo que no cuadra sale marcado."], ["p", "Recepción lo confirma", "La cita pasa a confirmada y la paciente recibe el mensaje y su consentimiento."]] },
    { id: "T2", g: "Cobros", n: "Verificar un depósito en el panel", cuando: "Llega la foto de un comprobante.", porque: "Queda escrito quién confirmó cada depósito y a qué hora.", pag: "pagos", s: [
      ["p", "Pagos muestra lo que leyó la IA", "Monto, banco, referencia, a nombre de quién y fecha, con lo que encontró al revisar la imagen."], ["p", "La persona entra a la cuenta del banco y busca el depósito", "Para confirmar tiene que marcar que revisó la cuenta."],
      ["si", "¿El dinero está?", [["Sí", "", [["p", "Confirmar", "La cita queda confirmada y la paciente recibe el mensaje."]]]], "No", [["p", "Rechazar, con el motivo", "La cita no se confirma."], ["msg", "La paciente se entera", "No pude confirmar tu depósito con ese comprobante. Revisa tu transferencia y mándame el comprobante otra vez."]]]] },
    { id: "T3", g: "Cobros", n: "Comprobantes editados o repetidos", cuando: "Llega una foto editada, hecha con inteligencia artificial o que ya se usó.", porque: "Una foto se puede inventar. Por eso la IA la revisa y una persona confirma.", pag: "pagos", s: [
      ["p", "La IA busca señales de edición", "Letras o números que no son iguales al resto, partes borrosas o datos que no cuadran entre sí."], ["p", "Se busca la referencia en los pagos anteriores", "Si ya pagó otra cita, el panel dice en cuál se usó."],
      ["p", "Revisa a nombre de quién está", "Si la transferencia es de otra persona, lo avisa para que recepción pregunte."], ["p", "Una persona decide", "Nada se confirma ni se rechaza solo. La paciente puede tener razón."]] },
    { id: "F1", g: "Cobros", n: "F1 · Factura electrónica", t: 1, cuando: "Un pago queda confirmado: el depósito o el tratamiento.", porque: "La paciente recibe su factura sin que nadie la haga a mano, y cada una queda guardada con su pago.", pag: "pagos", s: [
      ["p", "Toma los datos del pago", "El nombre, el concepto, el monto, la forma de pago y la sucursal ya están en el sistema. Nadie los vuelve a escribir."],
      ["si", "¿La ficha tiene RNC?", [["Sí", "", [["p", "Factura para empresa (E31)", "Antes de emitirla revisa que el RNC esté bien escrito."]]]], "No", [["p", "Factura de consumo (E32)", "Sale a nombre de la paciente. Desde RD$250,000 lleva también su cédula."]]],
      ["p", "La factura se firma y se envía a la DGII", "La DGII responde en segundos y la factura queda con su número (e-NCF) y su código QR."],
      ["si", "¿La DGII la aceptó?", [["Sí", "", [["p", "Queda guardada en Pagos", "El número, el estado y el PDF están en el mismo pago."], ["msg", "La paciente la recibe", "Paola, aquí tienes la factura electrónica de tu depósito por RD$500: factura.pdf"]]]], "No", [["tarea", "Revisar la factura de {{contact.name}}", "La tarea explica qué falta: un RNC mal escrito, la cédula o el motivo de la DGII."]]],
      ["p", "Un mismo pago nunca se factura dos veces", "Si el aviso llega repetido, el sistema ve que ese pago ya tiene número y no hace otra."]] },
    { id: "L1", g: "Clientes leales", n: "Quién es un cliente leal", cuando: "Una paciente llega a 5 compras en 12 meses.", porque: "La clínica ve de un vistazo a quién cuidar primero.", pag: "leales", s: [
      ["p", "Cada pago suma una compra", "Se guarda la fecha, el servicio y el monto en la ficha de la paciente."], ["p", "El tamaño del círculo es lo que compra", "Se puede ver por cantidad de compras o por dinero. Los puntos alrededor son sus compras."], ["p", "A las 5 compras aparece como cliente leal", "Lleva un aro magenta en el mapa y la marca Leal en la lista."]] },
    { id: "L2", g: "Clientes leales", n: "Cuánto tiempo lleva sin que le hablen", cuando: "Pasan los días y nadie del equipo le escribe, la llama ni la atiende.", porque: "Una clienta que compra mucho y lleva dos meses sin un mensaje es la primera que se puede perder.", pag: "leales", s: [
      ["p", "El color dice cuántos días han pasado", "Verde es esta semana, amarillo de 8 a 14 días, naranja de 15 a 30 y rojo más de 30."], ["p", "Mientras más lejos del centro, más tiempo sin contacto", "El círculo se mueve solo cuando pasan los días."], ["p", "Solo cuentan las personas", "Un mensaje automático no pone a nadie en verde."],
      ["p", "Si la paciente escribió y nadie contestó, sale una marca", "También aparece la palabra Espera en la lista."], ["p", "Escribirle desde ahí mismo", "El mensaje ya viene sugerido con su último servicio. Al guardar, el círculo vuelve al centro."]] }
  ];
  var GRUPOS = [["Recepción", "Recepción"], ["Citas y depósito", "Citas y depósito"], ["Cobros", "Cobros"], ["Después de la cita", "Después de la cita"], ["Clientes leales", "Clientes leales"], ["Campañas", "Campañas"], ["Anuncios", "Anuncios"]];
  var IC = { msg: '<path d="M3 16l1.2-3.4A6.6 6.6 0 1 1 7 15.4z"/>', w: '<circle cx="10" cy="10" r="6.5"/><path d="M10 6.5V10l2.4 1.6"/>', tarea: '<path d="M4 10.5l4 4 8-9"/>', mover: '<path d="M3 10h13M11 5l5 5-5 5"/>', tag: '<path d="M3 9V4a1 1 0 0 1 1-1h5l8 8-6 6z"/><circle cx="6.8" cy="6.8" r="1"/>', salir: '<rect x="5" y="5" width="10" height="10" rx="1.5"/>', p: '<circle cx="10" cy="10" r="3"/>', si: '<path d="M10 3v5M10 8L5 13v4M10 8l5 5v4"/>', meta: '<path d="M3 13V9l10-5v14L3 13zM16 8.5a3 3 0 0 1 0 5"/>' };
  function ico(k) { return '<span class="ic ' + k + '"><svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (IC[k] || IC.p) + "</svg></span>"; }
  /* los datos de la ficha se muestran con una paciente de ejemplo */
  function ej(t) {
    var V = { "contact.first_name": "Paola", "contact.name": "Paola Medrano", "contact.sesiones_restantes": "3", "appointment.start_time": (function () { var d = new Date(Date.now() + 2 * 864e5), f = ["12-25", "01-01"]; while (!d.getDay() || f.indexOf(("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2)) >= 0) d = new Date(+d + 864e5); return d.toLocaleDateString("es-DO", { weekday: "long", day: "numeric", month: "long" }) + ", 10:00 am"; })(), "appointment.only_start_time": "10:00 am", "custom_values.depsito_de_la_cita": "500", "custom_values.enlace_de_resea": "example.com/resena" };
    return String(t || "").replace(/\{\{([^}]+)\}\}/g, function (a, k) { return V[k.trim()] || "…"; });
  }
  function todos() { return (C.FLUJOS || []).concat(EXTRA); }
  function corto(f) { return f.n.replace(/^[A-Z]\d+ · /, ""); }
  function est(f) { if (!f.t) return ""; if (!vivo) return ""; var x = vivo[f.n]; return x ? x.status : ""; }
  function chip(f) { var s = est(f); return s === "published" ? '<span class="gr-chip ok">Encendida</span>' : s ? '<span class="gr-chip g">Apagada</span>' : ""; }

  function paso(x) {
    var k = x[0], h;
    if (k === "si") return '<li class="pa si">' + ico("si") + "<div><b>" + e(ej(x[1])) + '</b></div></li><li class="ra2">' + x[2].map(function (b) { return rama(b[0], b[2]); }).join("") + rama(x[3], x[4]) + "</li>";
    if (k === "wa" || k === "msg") h = "<b>" + e(x[1]) + '</b><div class="glo"><p>' + e(ej(x[2])).replace(/https:\/\/api\.leadconnectorhq\.com\/widget\/form\/([A-Za-z0-9]+)\S*/g, '<a href="https://api.leadconnectorhq.com/widget/form/$1" target="_blank" rel="noopener">abrir el formulario</a>') + "</p></div>", k = "msg";
    else if (k === "nota") h = "<b>" + e(x[1]) + "</b><small>" + e(ej(x[2])) + "</small>";
    else if (k === "campo") h = "<b>" + e(x[1]) + "</b><small>" + e(x[2]) + " en la ficha: " + e(x[3]) + "</small>", k = "tag";
    else if (k === "w" || k === "antes" || k === "hasta") return '<li class="pa es">' + ico("w") + "<div><b>" + e(x[1]) + "</b></div></li>";
    else if (k === "mover" || k === "camp") h = "<b>" + e(x[1]) + "</b><small>Pasa a la etapa " + e(x[2]) + "</small>", k = "mover";
    else if (k === "tarea") h = "<b>Tarea para recepción: " + e(ej(x[1])) + "</b><small>" + e(ej(x[2])) + "</small>";
    else if (k === "p") h = "<b>" + e(x[1]) + "</b><small>" + e(x[2]) + "</small>";
    else { h = "<b>" + e(x[1]) + "</b>"; if (k === "untag" || k === "fecha") k = "tag"; }
    return '<li class="pa">' + ico(k) + "<div>" + h + "</div></li>";
  }
  function rama(n, l) { return '<div class="rm"><span class="gr-chip pa">' + e(n) + '</span><ol class="co-li">' + ((l || []).map(paso).join("") || '<li class="pa">' + ico("salir") + "<div><b>Termina aquí</b></div></li>") + "</ol></div>"; }

  function lista() {
    var l = todos().filter(function (f) { return f.g === GRUPOS[tab][0]; });
    caja.querySelector(".co-l").innerHTML = l.map(function (f) { return '<button data-f="' + f.id + '" aria-pressed="' + (f.id === sel) + '"><b>' + e(corto(f)) + "</b><span>" + e(f.cuando) + "</span>" + chip(f) + "</button>"; }).join("");
    caja.querySelectorAll(".co-t button").forEach(function (b, i) { b.setAttribute("aria-selected", String(i === tab)); });
  }
  function para() { vuelta++; reloj.forEach(clearTimeout); reloj = []; }
  function detalle(anima) {
    para(); var f = todos().find(function (x) { return x.id === sel; }), d = caja.querySelector(".co-d"), P = { pagos: "Abrir Pagos", whatsapp: "Probarlo en WhatsApp", leales: "Abrir Clientes leales" };
    d.innerHTML = '<div class="co-c"><div><h2>' + e(corto(f)) + "</h2>" + chip(f) + '</div><div class="bt"><button class="gr-b p" data-c="ver">Ver paso a paso</button>' + (f.pag ? '<button class="gr-b" data-c="pag" data-k="' + f.pag + '">' + P[f.pag] + "</button>" : vivo && vivo[f.n] ? '<button class="gr-b" data-c="abre">Abrir la automatización</button>' : "") + "</div></div>" +
      '<div class="co-cu"><div><span>Empieza cuando</span><p>' + e(f.cuando) + '</p></div><div><span>Para qué sirve</span><p>' + e(f.porque) + '</p></div></div><ol class="co-li raiz">' + f.s.map(paso).join("") + "</ol>";
    d.scrollTop = 0; d.querySelectorAll(".rm").forEach(function (x) { if (x.getBoundingClientRect().width < 200) x.parentNode.classList.add("una"); }); if (anima && !matchMedia("(prefers-reduced-motion: reduce)").matches) d.querySelectorAll(".pa").forEach(function (x, i) { x.style.animation = "coin .35s " + Math.min(i * .05, .9) + "s both"; });
  }
  async function reproduce() {
    para(); var yo = vuelta, d = caja.querySelector(".co-d"), l = [].slice.call(d.querySelectorAll(".pa")), b = d.querySelector('[data-c="ver"]'), quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    b.textContent = "Detener"; b.dataset.c = "alto"; l.forEach(function (x) { x.style.animation = "none"; x.classList.add("no"); });
    for (var i = 0; i < l.length; i++) {
      if (yo !== vuelta || !document.contains(d)) return; l.forEach(function (x) { x.classList.remove("ah"); }); l[i].classList.remove("no"); l[i].classList.add("ah");
      var r = l[i].getBoundingClientRect(), q = d.getBoundingClientRect(); if (r.bottom > q.bottom - 30 || r.top < q.top) d.scrollBy({ top: r.top - q.top - q.height * .45, behavior: quieto ? "auto" : "smooth" });
      await C.sleep(l[i].querySelector(".glo") ? 2000 : l[i].classList.contains("gr-chip") ? 500 : l[i].classList.contains("es") ? 900 : 1300);
    }
    if (yo === vuelta) alto();
  }
  function alto() { para(); var d = caja && caja.querySelector(".co-d"); if (!d) return; d.querySelectorAll(".pa").forEach(function (x) { x.classList.remove("no", "ah"); }); var b = d.querySelector('[data-c="alto"]'); if (b) { b.dataset.c = "ver"; b.textContent = "Ver paso a paso"; } }
  function elige(id) { sel = id; lista(); detalle(true); }

  C.paginas.como = { menu: "Cómo funciona", titulo: "Cómo funciona", sub: "Qué hace el sistema solo, qué mensajes manda y cuándo le toca a una persona.", salir: function () { para(); caja = null; }, pintar: function (m, ac, arg) {
    ac.innerHTML = '<span class="gr-chip ojo">Demostración</span>'; caja = m;
    if (arg) { var f = todos().find(function (x) { return x.id === arg; }); if (f) { sel = f.id; tab = GRUPOS.findIndex(function (g) { return g[0] === f.g; }); } }
    m.innerHTML = '<div class="cf"><div class="co-t" role="tablist">' + GRUPOS.map(function (g, i) { return '<button role="tab" data-t="' + i + '">' + e(g[1]) + "</button>"; }).join("") + '</div><div class="co-g"><div class="co-l"></div><div class="co-d gr-card" tabindex="0"></div></div><p class="co-n">En esta cuenta de demostración cada mensaje queda como una nota en la ficha de la paciente. En la clínica salen por WhatsApp.</p></div>';
    if (!sel) sel = todos().find(function (x) { return x.g === GRUPOS[tab][0]; }).id; lista(); detalle(true);
    m.onclick = function (ev) {
      var b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.t) { tab = +b.dataset.t; elige(todos().find(function (x) { return x.g === GRUPOS[tab][0]; }).id); }
      else if (b.dataset.f) { elige(b.dataset.f); if (innerWidth < 900) caja.querySelector(".co-d").scrollIntoView({ behavior: "smooth" }); }
      else if (b.dataset.c === "ver") reproduce(); else if (b.dataset.c === "alto") alto(); else if (b.dataset.c === "pag") C.abrir(b.dataset.k);
      else if (b.dataset.c === "abre") { var f = todos().find(function (x) { return x.id === sel; }); C.ir("/automation/workflow/" + vivo[f.n].id); }
    };
    if (!vivo) C.api("GET", "/workflows/?locationId=" + C.loc()).then(function (r) { vivo = {}; (r.workflows || []).forEach(function (w) { vivo[w.name] = w; }); if (caja === m) { lista(); detalle(false); } }).catch(function () { });
  } };

  var st = document.createElement("style"); st.textContent = [
    ".cf{display:flex;flex-direction:column;gap:14px;height:100%;min-height:540px}.co-t{display:flex;gap:6px;flex-wrap:wrap}.co-t button{border:1px solid #EBD0CD;background:#fff;color:#5B1233;border-radius:99px;padding:7px 15px;font-weight:600!important;cursor:pointer;min-height:38px}.co-t button:hover{background:#FBECEE}.co-t button[aria-selected=true]{background:#5B1233;border-color:#5B1233;color:#fff}",
    ".co-g{flex:1;display:grid;grid-template-columns:330px 1fr;gap:16px;min-height:0}.co-l{overflow:auto;display:flex;flex-direction:column;gap:8px;padding:2px}.co-l button{text-align:left;background:#fff;border:1px solid #F0DDD8;border-radius:12px;padding:12px 14px;cursor:pointer;color:#3A2A30;display:block;width:100%;flex:none}.co-l button:hover{border-color:#DDAEAF}.co-l button[aria-pressed=true]{border-color:#B5215F;box-shadow:0 0 0 1px #B5215F}.co-l b{display:block;font-weight:600}.co-l button>span:not(.gr-chip){display:block;font-size:13px;color:#6F5B64;margin:2px 0 7px}",
    ".co-d{overflow:auto;padding:20px 24px 30px}.co-c{display:flex;justify-content:space-between;gap:14px;align-items:center;flex-wrap:wrap}.co-c>div:first-child{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.co-c .bt{display:flex;gap:8px;flex-wrap:wrap}.co-cu{display:grid;grid-template-columns:1fr 1fr;gap:14px 22px;background:#FDF5F3;border-radius:10px;padding:13px 16px;margin:14px 0 20px}.co-cu span{font-size:12px;font-weight:600;color:#97194E}",
    ".co-li{list-style:none;margin:0;padding:0}.co-li>li{position:relative}.co-li>.pa{display:flex;gap:12px;padding-bottom:16px}.co-li>.pa:not(:last-child):before{content:'';position:absolute;left:16px;top:34px;bottom:0;width:2px;background:#F0DDD8}.pa b{display:block;font-weight:600;line-height:1.4}.pa small{display:block;font-size:13px;color:#6F5B64}.pa>div{min-width:0;padding-top:6px}",
    ".pa .ic{flex:none;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#F3DEDD;color:#7A143F;transition:transform .25s,background .25s}.ic.msg{background:#DDF0E6!important;color:#1F6043!important}.ic.w{background:#F2ECEA!important;color:#6B5760!important}.ic.tarea{background:#FDF0D9!important;color:#7A5210!important}.ic.si{background:#5B1233!important;color:#fff!important}.pa.es b{color:#6B5760;font-weight:500}",
    ".glo{background:#F6E9E6;border-radius:4px 14px 14px 14px;padding:9px 13px;margin-top:7px;max-width:520px;width:fit-content}.ra2{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;padding:0 0 18px 46px}.rm{border:1px solid #F0DDD8;border-radius:12px;padding:12px 14px 0;min-width:0;overflow:hidden}.rm>.gr-chip{margin-bottom:11px}.cf .glo p,.cf .pa b,.cf .pa small{overflow-wrap:anywhere}.rm .ra2{padding-left:0}.ra2.una{grid-template-columns:1fr}",
    "#gr-app .pa{transition:opacity .3s,transform .3s}#gr-app .pa.no{opacity:.12;transform:translateY(6px)}#gr-app .pa.ah .ic{transform:scale(1.16);box-shadow:0 0 0 5px rgba(181,33,95,.16)}@keyframes coin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}.co-n{font-size:13px;color:#6F5B64}",
    "@media(max-width:1100px){.co-g{grid-template-columns:270px 1fr}}@media(max-width:900px){.cf{height:auto}.co-g{grid-template-columns:1fr}.co-l,.co-d{overflow:visible}.co-cu{grid-template-columns:1fr}.ra2{padding-left:0}}"
  ].join("\n"); (document.head || document.documentElement).appendChild(st);
})();

/* Paciente nueva (clases gpn-*: ".fi" es de la libreria de banderas de GHL y le pone 19 px de ancho): la ficha de la clinica dentro de la cuenta. Recepcion la llena con la paciente o le manda el enlace para que la llene desde su telefono. */
(function () {
  "use strict";
  var C = window.__clinica; if (!C || !C.paginas || C.paginas.ficha) return; var e = C.esc, NOMBRE = "Ficha de paciente nueva", url = null, caja = null;
  async function enlace() {
    if (url) return url;
    var r = await C.api("GET", "/forms/?skip=0&limit=100&locationId=" + C.loc() + "&type=form&productType=form"), f = (r.forms || []).find(function (x) { return x.name === NOMBRE; });
    if (!f) throw new Error("No encontré la ficha de paciente nueva en esta cuenta.");
    return (url = "https://api.leadconnectorhq.com/widget/form/" + f._id);
  }
  async function recientes(box) {
    try {
      var r = await C.api("POST", "/contacts/search", { locationId: C.loc(), pageLimit: 50, page: 1, filters: [{ field: "tags", operator: "contains", value: "ficha completa" }] });
      var l = (r.contacts || []).sort(function (a, b) { return new Date(b.dateUpdated || b.dateAdded) - new Date(a.dateUpdated || a.dateAdded); }).slice(0, 8);
      box.innerHTML = l.length ? '<ul class="gpn-l">' + l.map(function (c) {
        var n = [c.firstNameRaw || c.firstName, c.lastNameRaw || c.lastName].filter(Boolean).join(" ") || c.contactName || "Sin nombre";   /* la búsqueda trae el nombre en minúscula; el original viene en *Raw */
        return '<li><a href="#" data-gr-ir="/contacts/detail/' + e(c.id) + '">' + e(n) + "</a><span>" + e(C.sello(new Date(c.dateUpdated || c.dateAdded)).slice(0, 10)) + "</span></li>";
      }).join("") + "</ul>" : '<p class="gpn-v">Todavía no hay fichas nuevas.</p>';
    } catch (x) { box.innerHTML = '<p class="gpn-v">No pude leer las fichas recientes. ' + e(x.message) + "</p>"; }
  }
  C.paginas.ficha = { menu: "Paciente nueva", titulo: "Paciente nueva", sub: "Llena la ficha aquí con la paciente, o mándale el enlace para que la llene desde su teléfono.", salir: function () { caja = null; }, pintar: function (m, ac) {
    caja = m; ac.innerHTML = '<button class="gr-b" data-a="copiar">Copiar enlace para WhatsApp</button><button class="gr-b p" data-a="nueva">Ficha en blanco</button>';
    m.innerHTML = '<div class="gpn"><div class="gr-card gpn-f"><div class="gr-vacio">Cargando la ficha…</div></div><aside><div class="gr-card gpn-c"><h2>Cómo se usa</h2><ol>' +
      "<li><b>Si la paciente está en recepción</b>, llénala aquí con ella o pásale la tablet.</li>" +
      "<li><b>Si todavía no ha venido</b>, copia el enlace y mándaselo por WhatsApp. La llena desde su teléfono.</li>" +
      "<li><b>Al guardar</b>, sus datos y su historial de salud quedan en su ficha, en Contactos, en la sección Ficha clínica. Si ya existía con ese teléfono, se actualiza la misma ficha.</li>" +
      '</ol></div><div class="gr-card gpn-c"><h2>Fichas recientes</h2><div class="gpn-r"><p class="gpn-v">Cargando…</p></div></div></aside></div>';
    enlace().then(function (u) { if (caja === m) m.querySelector(".gpn-f").innerHTML = '<iframe title="Ficha de paciente nueva" src="' + e(u) + '"></iframe>'; })
      .catch(function (x) { if (caja === m) m.querySelector(".gpn-f").innerHTML = '<div class="gr-err">' + e(x.message) + "</div>"; });
    recientes(m.querySelector(".gpn-r"));
    ac.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-a]"); if (!b) return;
      if (b.dataset.a === "nueva") { var f = m.querySelector("iframe"); if (f) f.src = f.src; recientes(m.querySelector(".gpn-r")); return; }
      enlace().then(function (u) { return navigator.clipboard.writeText(u); }).then(function () { C.avisar("Enlace copiado. Pégalo en el WhatsApp de la paciente."); })
        .catch(function () { C.avisar("No pude copiar. El enlace es " + (url || "el de la ficha de paciente nueva"), true); });
    });
  } };
  var st = document.createElement("style"); st.id = "gr-ficha-css"; st.textContent = [
    "#gr-app .gpn{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:18px;align-items:start}",
    "#gr-app .gpn-f{overflow:hidden;padding:0;min-height:420px}#gr-app .gpn-f iframe{display:block;width:100%;height:calc(100vh - 190px);min-height:520px;border:0;background:#fff}",
    "#gr-app .gpn-c{padding:18px 20px;margin-bottom:14px}#gr-app .gpn-c h2{margin-bottom:10px}#gr-app .gpn-c ol{margin:0;padding-left:20px;display:grid;gap:10px}#gr-app .gpn-c li b{color:#5B1233}",
    "#gr-app .gpn-l{list-style:none;margin:0;padding:0}#gr-app .gpn-l li{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid #F3DEDD}#gr-app .gpn-l li:last-child{border:0}",
    "#gr-app .gpn-l a{color:#97194E;font-weight:600;text-decoration:none}#gr-app .gpn-l a:hover{text-decoration:underline}#gr-app .gpn-l span{color:#6F5B64;font-size:13px}#gr-app .gpn-v{color:#6F5B64}",
    "@media(max-width:1000px){#gr-app .gpn{grid-template-columns:1fr}}"
  ].join("\n"); (document.head || document.documentElement).appendChild(st);
})();

(function(){var C=window.__clinica;if(C&&C.arranca&&!C._ya){C._ya=1;C.arranca();}})();
