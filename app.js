/* Solo storefront — vanilla JS, no dependencies, no build step.
   Every word and price comes from data.js. Nothing here is copy. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var L = CONFIG.defaultLang === "en" ? "en" : "ar";
  try { var sv = localStorage.getItem("solo.lang"); if (sv === "ar" || sv === "en") L = sv; } catch (e) {}

  function t(key, vars) {
    var row = COPY[key];
    var s = row ? (row[L] || row.en || "") : key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function tx(o) { return o ? (o[L] || o.en || "") : ""; }
  function money(n) { return Number(n).toLocaleString("en-US"); }
  function cur() { return L === "ar" ? "ج.م" : "EGP"; }

  var byId = function (id) { return PRODUCTS.filter(function (p) { return p.id === id; })[0]; };
  var catName = function (id) {
    var c = CATEGORIES.filter(function (x) { return x.id === id; })[0];
    return c ? tx(c.name) : "";
  };
  function priceOf(p, variantId) {
    if (!p.variants) return p.price;
    var v = p.variants.filter(function (x) { return x.id === variantId; })[0] || p.variants[0];
    return v.price;
  }
  function variantLabel(p, variantId) {
    if (!p.variants) return "";
    var v = p.variants.filter(function (x) { return x.id === variantId; })[0];
    return v ? tx(v.label) : "";
  }
  function imgHTML(p, cls, eager) {
    return '<img class="' + (cls || "") + '" src="' + CONFIG.photoDir + p.img + '.jpg?v=' + CONFIG.assetVersion +
      '" alt="' + tx(p.name) + '" loading="' + (eager ? "eager" : "lazy") + '" decoding="async"' +
      ' onerror="this.classList.add(\'is-broken\');this.removeAttribute(\'src\')">';
  }

  /* ---------------- language ---------------- */
  function applyLang() {
    document.documentElement.lang = L;
    document.documentElement.dir = L === "ar" ? "rtl" : "ltr";
    document.title = t("meta.title");
    var md = $('meta[name="description"]'); if (md) md.setAttribute("content", t("meta.desc"));
    $$("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    $("#langLabel").textContent = t("nav.switch");
    $("#langBtn").setAttribute("aria-label", t("nav.switchLabel"));
    $("#barNote").textContent = t("bar.note");
    $("#stampText").textContent = "SOLO · LUXOR · CAT SUPPLIES · ".repeat(2);
  }

  function setLang(next) {
    L = next;
    try { localStorage.setItem("solo.lang", L); } catch (e) {}
    applyLang();
    renderTicker(); renderChips(); renderBest(); renderGrid(); renderBoxes(); renderFooter(); paintCount();
    cartStep = "items";
    if (!$("#drawer").hidden) renderCart();
    closeSheet();
    toast(t("lang.changed"));
  }

  /* ---------------- ticker ---------------- */
  function renderTicker() {
    var items = ["ticker.1", "ticker.2", "ticker.3", "ticker.4", "ticker.5"].map(function (k) { return t(k); });
    var html = items.concat(items).map(function (s) { return '<span class="ticker-item">' + s + "</span>"; }).join("");
    $("#tickerTrack").innerHTML = html;
  }

  /* ---------------- cards ---------------- */
  function cardHTML(p, rank, eager) {
    return '<article class="card reveal">' +
      '<button class="card-main" type="button" data-open="' + p.id + '" aria-label="' + tx(p.name) + '">' +
        '<div class="thumb">' + (rank ? '<span class="rank">' + rank + "</span>" : "") + imgHTML(p, "", eager) + "</div>" +
        '<div class="card-body"><h3>' + tx(p.name) + "</h3><p class=\"card-meta\">" + tx(p.spec) + "</p></div>" +
      "</button>" +
      '<div class="card-foot">' +
        '<span class="price"><span>' + money(p.price) + "</span><small>" + cur() + "</small></span>" +
        '<button class="add" type="button" data-add="' + p.id + '" aria-label="' + t("sheet.add") + ": " + tx(p.name) + '">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus"/></svg></button>' +
      "</div></article>";
  }

  function renderBest() {
    var best = PRODUCTS.filter(function (p) { return p.best; }).sort(function (a, b) { return a.best - b.best; });
    $("#bestRail").innerHTML = best.map(function (p) { return cardHTML(p, p.best, false); }).join("");
    reveals($("#bestRail"));
  }

  /* ---------------- filters + grid ---------------- */
  var filterCat = "all";

  function renderChips() {
    var html = '<button class="chip" type="button" data-cat="all" aria-pressed="' + (filterCat === "all") + '">' +
      t("shop.all") + "</button>";
    html += CATEGORIES.map(function (c) {
      return '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="' + (filterCat === c.id) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + c.icon + '"/></svg>' + tx(c.name) + "</button>";
    }).join("");
    $("#catChips").innerHTML = html;
  }

  function renderGrid() {
    var list = PRODUCTS.filter(function (p) { return filterCat === "all" || p.cat === filterCat; });
    $("#grid").innerHTML = list.map(function (p) { return cardHTML(p, 0, false); }).join("");
    $("#shopCount").textContent = t("shop.count", { n: list.length });
    $("#empty").hidden = list.length > 0;
    reveals($("#grid"));
  }

  /* ---------------- boxes ---------------- */
  function boxSum(box) {
    return box.items.reduce(function (n, id) { var p = byId(id); return n + (p ? p.price : 0); }, 0);
  }
  function renderBoxes() {
    $("#boxGrid").innerHTML = BOXES.map(function (b) {
      var items = b.items.map(byId).filter(Boolean);
      var sum = boxSum(b);
      var price = Math.round((sum * (1 - b.discount)) / 5) * 5;
      return '<article class="box-card reveal">' +
        '<div class="box-strip">' + items.map(function (p) { return imgHTML(p, "", false); }).join("") + "</div>" +
        '<div class="box-body"><h3>' + tx(b.name) + "</h3><p>" + tx(b.blurb) + "</p>" +
          '<p class="box-in">' + t("boxes.in") + ": " + items.map(function (p) { return tx(p.name); }).join(" · ") + "</p></div>" +
        '<div class="box-foot">' +
          '<span class="box-price"><span class="price"><span>' + money(price) + "</span><small>" + cur() + "</small></span>" +
          '<span class="was">' + money(sum) + " " + cur() + "</span></span>" +
          '<button class="box-add" type="button" data-box="' + b.id + '">' + t("boxes.add") +
            '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" style="fill:none;stroke:currentColor;stroke-width:2"><use href="#i-plus"/></svg>' +
          "</button>" +
        "</div></article>";
    }).join("");
    reveals($("#boxGrid"));
  }

  /* ---------------- footer ---------------- */
  function renderFooter() {
    var rows = [];
    var num = String(CONFIG.whatsapp || "").replace(/[^0-9]/g, "");
    if (num) rows.push('<li>' + t("foot.wa") + ': <a href="https://wa.me/' + num + '" target="_blank" rel="noopener">+' + num + "</a></li>");
    if (CONFIG.phone) rows.push("<li>" + t("foot.phone") + ": " + CONFIG.phone + "</li>");
    if (CONFIG.instagram) rows.push('<li>' + t("foot.ig") + ': <a href="https://instagram.com/' + CONFIG.instagram + '" target="_blank" rel="noopener">@' + CONFIG.instagram + "</a></li>");
    if (!rows.length) rows.push('<li class="pending">' + t("foot.pending") + "</li>");
    $("#footContact").innerHTML = rows.join("");
  }

  /* ---------------- product sheet ---------------- */
  var sheetProduct = null, sheetVariant = null, sheetQty = 1;

  function openSheet(id) {
    var p = byId(id); if (!p) return;
    sheetProduct = p;
    sheetVariant = p.variants ? p.variants[0].id : null;
    sheetQty = 1;
    paintSheet();
    $("#sheet").hidden = false;
    $("#scrim").hidden = false;
    document.body.classList.add("locked");
    requestAnimationFrame(function () { $("#sheet").classList.add("open"); });
  }

  function paintSheet() {
    var p = sheetProduct; if (!p) return;
    var variants = p.variants ? '<div class="variants">' + p.variants.map(function (v) {
      return '<button class="variant" type="button" data-variant="' + v.id + '" aria-pressed="' + (v.id === sheetVariant) + '">' +
        tx(v.label) + "</button>";
    }).join("") + "</div>" : "";
    $("#sheetBody").innerHTML =
      '<div class="sheet-img">' + imgHTML(p, "", true) + "</div>" +
      '<div class="sheet-info">' +
        '<p class="sheet-cat">' + catName(p.cat) + "</p>" +
        '<h2 id="sheetTitle">' + tx(p.name) + "</h2>" +
        '<p class="sheet-blurb">' + tx(p.blurb) + "</p>" +
        '<p class="sheet-spec">' + tx(p.spec) + "</p>" +
        variants +
        '<div class="sheet-buy">' +
          '<span class="price"><span id="sheetPrice">' + money(priceOf(p, sheetVariant)) + "</span><small>" + cur() + "</small></span>" +
          '<div class="stepper" aria-label="' + t("sheet.qty") + '">' +
            '<button type="button" data-step="-1" aria-label="-"><svg viewBox="0 0 24 24"><use href="#i-minus"/></svg></button>' +
            '<span id="sheetQty">' + sheetQty + "</span>" +
            '<button type="button" data-step="1" aria-label="+"><svg viewBox="0 0 24 24"><use href="#i-plus"/></svg></button>' +
          "</div>" +
        "</div>" +
        '<button class="btn block" type="button" id="sheetAdd">' + t("sheet.add") + "</button>" +
        '<p class="sheet-hint">' + t("sheet.hint") + "</p>" +
      "</div>";
  }

  function closeSheet() {
    $("#sheet").classList.remove("open");
    $("#scrim").hidden = $("#drawer").hidden;
    if ($("#drawer").hidden) document.body.classList.remove("locked");
    setTimeout(function () { if (!$("#sheet").classList.contains("open")) $("#sheet").hidden = true; }, 380);
    sheetProduct = null;
  }

  /* ---------------- cart ---------------- */
  var CART_KEY = "solo.cart.v1";
  var cart = (function () {
    try { var raw = localStorage.getItem(CART_KEY); var v = raw ? JSON.parse(raw) : []; return Array.isArray(v) ? v : []; }
    catch (e) { return []; }
  })();
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {} }

  function addToCart(id, variantId, qty, fromEl) {
    var p = byId(id); if (!p) return;
    var v = p.variants ? (variantId || p.variants[0].id) : null;
    var hit = cart.filter(function (l) { return l.id === id && l.v === v; })[0];
    if (hit) hit.q += qty; else cart.push({ id: id, v: v, q: qty });
    saveCart(); paintCount(); bump();
    if (fromEl && !reduce) flyToCart(fromEl);
    toast(t("sheet.added") + " · " + tx(p.name));
    if (!$("#drawer").hidden) renderCart();
  }

  function setQty(i, q) {
    if (q <= 0) cart.splice(i, 1); else cart[i].q = q;
    saveCart(); paintCount(); renderCart();
  }

  function count() { return cart.reduce(function (n, l) { return n + l.q; }, 0); }
  function subtotal() { return cart.reduce(function (n, l) { var p = byId(l.id); return n + (p ? priceOf(p, l.v) * l.q : 0); }, 0); }
  function paintCount() { $("#cartCount").textContent = count(); }
  function bump() {
    var c = $("#cartCount");
    if (reduce) return;
    c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump");
  }

  var cartStep = "items", cartArea = "in";

  function deliveryFee() {
    if (!cart.length) return 0;
    if (cartArea === "in" && subtotal() >= CONFIG.delivery.freeOver) return 0;
    return cartArea === "in" ? CONFIG.delivery.inside : CONFIG.delivery.outside;
  }

  function openCart() {
    $("#drawer").hidden = false;
    $("#scrim").hidden = false;
    document.body.classList.add("locked");
    $("#cartBtn").setAttribute("aria-expanded", "true");
    renderCart();
    requestAnimationFrame(function () { $("#drawer").classList.add("open"); });
  }
  function closeCart() {
    $("#drawer").classList.remove("open");
    $("#cartBtn").setAttribute("aria-expanded", "false");
    if ($("#sheet").hidden) { $("#scrim").hidden = true; document.body.classList.remove("locked"); }
    setTimeout(function () { if (!$("#drawer").classList.contains("open")) $("#drawer").hidden = true; }, 380);
  }

  function progressHTML() {
    if (cartArea !== "in") return "";
    var sub = subtotal(), free = CONFIG.delivery.freeOver;
    var done = sub >= free;
    var left = Math.max(0, free - sub);
    var pct = Math.min(100, Math.round((sub / free) * 100));
    return '<div class="progress' + (done ? " done" : "") + '">' +
      "<p><svg viewBox=\"0 0 24 24\"><use href=\"#i-check\"/></svg>" +
        (done ? t("cart.freeDone") : t("cart.freeLeft", { n: money(left) })) + "</p>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
    "</div>";
  }

  function totalsHTML() {
    var sub = subtotal(), fee = deliveryFee();
    return '<div class="totals">' +
      '<div class="row"><span>' + count() + " " + t(count() === 1 ? "cart.item" : "cart.items") + "</span><span>" + money(sub) + " " + cur() + "</span></div>" +
      '<div class="row"><span>' + t("cart.delivery") + "</span><span>" + (fee === 0 ? t("cart.freeDone") : money(fee) + " " + cur()) + "</span></div>" +
      '<div class="row grand"><span>' + t("cart.total") + "</span><span>" + money(sub + fee) + " " + cur() + "</span></div>" +
    "</div>";
  }

  function renderCart() {
    var body = $("#drawerBody"), foot = $("#drawerFoot");
    if (!cart.length) {
      body.innerHTML = '<div class="cart-empty"><p>' + t("cart.empty") + "</p>" +
        '<button class="btn ghost" type="button" data-close="1">' + t("cart.emptyCta") + "</button></div>";
      foot.innerHTML = "";
      return;
    }
    body.innerHTML = cart.map(function (l, i) {
      var p = byId(l.id); if (!p) return "";
      var v = variantLabel(p, l.v);
      return '<div class="line">' + imgHTML(p, "", false) +
        "<div><h4>" + tx(p.name) + "</h4>" + (v ? '<p class="meta">' + v + "</p>" : "") +
          '<div class="qty"><button type="button" data-q="-1" data-i="' + i + '" aria-label="-"><svg viewBox="0 0 24 24"><use href="#i-minus"/></svg></button>' +
          "<span>" + l.q + "</span>" +
          '<button type="button" data-q="1" data-i="' + i + '" aria-label="+"><svg viewBox="0 0 24 24"><use href="#i-plus"/></svg></button></div></div>' +
        '<div class="line-right"><span class="price"><span>' + money(priceOf(p, l.v) * l.q) + "</span><small>" + cur() + "</small></span>" +
          '<button class="rm" type="button" data-rm="' + i + '">' + t("cart.remove") + "</button></div>" +
      "</div>";
    }).join("");

    if (cartStep === "items") {
      foot.innerHTML = progressHTML() + totalsHTML() +
        '<button class="btn block" type="button" data-step="form">' + t("cart.checkout") + "</button>" +
        '<p class="order-note">' + t("cart.note") + "</p>";
      return;
    }
    if (cartStep === "done") return;

    var hasWa = String(CONFIG.whatsapp || "").replace(/[^0-9]/g, "").length > 0;

    foot.innerHTML = progressHTML() + totalsHTML() +
      '<form class="form" id="co" novalidate>' +
        '<div class="form-grid">' +
          '<div class="field"><label for="f-name">' + t("co.name") + '</label><input id="f-name" name="name" autocomplete="name" required></div>' +
          '<div class="field"><label for="f-phone">' + t("co.phone") + '</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required></div>' +
        "</div>" +
        '<div class="field"><label for="f-area">' + t("co.area") + "</label>" +
          '<select id="f-area" name="area">' +
            '<option value="in"' + (cartArea === "in" ? " selected" : "") + ">" + t("co.areaIn") + " · " + money(CONFIG.delivery.inside) + " " + cur() + "</option>" +
            '<option value="out"' + (cartArea === "out" ? " selected" : "") + ">" + t("co.areaOut") + " · " + money(CONFIG.delivery.outside) + " " + cur() + "</option>" +
          "</select></div>" +
        '<div class="field"><label for="f-addr">' + t("co.address") + '</label><input id="f-addr" name="address" autocomplete="street-address" placeholder="' + t("co.addressPh") + '" required></div>' +
        '<div class="field"><label for="f-note">' + t("co.note") + '</label><input id="f-note" name="note" placeholder="' + t("co.notePh") + '"></div>' +
        '<p class="hint" id="coErr" hidden></p>' +
        (hasWa
          ? '<button class="btn wa block" type="button" id="waBtn">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>' + t("co.send") + "</button>" +
            '<button class="btn ghost block" type="button" id="copyBtn">' + t("co.copy") + "</button>"
          : '<p class="order-note" id="noWa">' + t("co.noNumber") + "</p>" +
            '<button class="btn block" type="button" id="copyBtn">' + t("co.copyCta") + "</button>") +
        '<p class="order-note"><button class="rm" type="button" data-step="items">' + t("cart.back") + "</button></p>" +
      "</form>";

    $("#f-area").addEventListener("change", function () { cartArea = this.value; renderCart(); });
  }

  function readForm() {
    var f = $("#co"); if (!f) return null;
    var v = {
      name: f.name.value.trim(), phone: f.phone.value.trim(),
      area: f.area.value, address: f.address.value.trim(), note: f.note.value.trim()
    };
    var err = "";
    if (v.name.length < 2) err = t("co.errName");
    else if (v.phone.replace(/[^0-9]/g, "").length < 8) err = t("co.errPhone");
    else if (v.address.length < 6) err = t("co.errAddress");
    var box = $("#coErr");
    if (err) { box.textContent = err; box.hidden = false; return null; }
    box.hidden = true;
    cartArea = v.area;
    v.sub = subtotal();
    v.fee = deliveryFee();
    v.total = v.sub + v.fee;
    return v;
  }

  function orderText(v) {
    var lines = [t("cart.title") + " — " + CONFIG.brand + " · " + t("footer.where"), ""];
    cart.forEach(function (l, i) {
      var p = byId(l.id); if (!p) return;
      var vl = variantLabel(p, l.v);
      lines.push((i + 1) + ". " + tx(p.name) + (vl ? " (" + vl + ")" : "") + " × " + l.q + " — " + money(priceOf(p, l.v) * l.q) + " " + cur());
    });
    lines.push("");
    lines.push(t("cart.subtotal") + ": " + money(v.sub) + " " + cur());
    lines.push(t("cart.delivery") + ": " + (v.fee === 0 ? t("cart.freeDone") : money(v.fee) + " " + cur()));
    lines.push(t("cart.total") + ": " + money(v.total) + " " + cur());
    lines.push("");
    lines.push(t("co.name") + ": " + v.name);
    lines.push(t("co.phone") + ": " + v.phone);
    lines.push(t("co.area") + ": " + (v.area === "in" ? t("co.areaIn") : t("co.areaOut")));
    lines.push(t("co.address") + ": " + v.address);
    if (v.note) lines.push(t("co.note") + ": " + v.note);
    return lines.join("\n");
  }

  function finishOrder(v) {
    var ref = "S-" + Date.now().toString(36).toUpperCase().slice(-5);
    cart = []; saveCart(); paintCount();
    cartStep = "items";
    $("#drawerBody").innerHTML =
      '<div class="cart-empty">' +
        '<span class="badge-ok"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg>' + t("co.doneTitle") + "</span>" +
        '<p style="font-family:var(--display);font-size:20px;color:var(--ink);font-weight:600">' + ref + "</p>" +
        "<p>" + t("co.doneBody") + "</p>" +
        '<p class="order-note">' + t("co.totalLine", { n: money(v.total) }) + " · " + t("co.doneNote") + "</p>" +
      "</div>";
    $("#drawerFoot").innerHTML = '<button class="btn block" type="button" data-close="1">' + t("cart.emptyCta") + "</button>";
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast(t("co.copied")); }, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      toast(t("co.copied"));
    }
  }

  /* ---------------- fly to cart ---------------- */
  function flyToCart(fromEl) {
    var thumb = fromEl.closest(".card") ? $(".thumb img", fromEl.closest(".card")) : $("#sheet .sheet-img img");
    var src = thumb && thumb.src;
    var start = (thumb || fromEl).getBoundingClientRect();
    var end = $("#cartBtn").getBoundingClientRect();
    if (!src) return;
    var clone = document.createElement("img");
    clone.src = src; clone.className = "fly";
    clone.style.left = start.left + "px"; clone.style.top = start.top + "px";
    clone.style.width = start.width + "px"; clone.style.height = start.height + "px";
    document.body.appendChild(clone);
    var dx = (end.left + end.width / 2) - (start.left + start.width / 2);
    var dy = (end.top + end.height / 2) - (start.top + start.height / 2);
    requestAnimationFrame(function () {
      clone.style.transform = "translate(" + dx + "px," + dy + "px) scale(.16) rotate(8deg)";
      clone.style.opacity = "0.15";
    });
    setTimeout(function () { clone.remove(); }, 760);
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg; el.hidden = false;
    requestAnimationFrame(function () { el.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
      setTimeout(function () { el.hidden = true; }, 300);
    }, 2200);
  }

  /* ---------------- reveal ---------------- */
  function reveals(root) {
    var items = $$(".reveal", root || document);
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
    items.forEach(function (el, i) { el.style.animationDelay = ((i % 4) * 55) + "ms"; io.observe(el); });
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    var tgt = e.target.closest("[data-open],[data-add],[data-box],[data-cat],[data-q],[data-rm],[data-step],[data-variant],#sheetAdd,#cartBtn,#drawerClose,#sheetClose,#scrim,#clearFilters,#langBtn,#waBtn,#copyBtn,[data-close]");
    if (!tgt) return;

    if (tgt.id === "scrim") { closeSheet(); closeCart(); return; }
    if (tgt.id === "drawerClose" || tgt.hasAttribute("data-close")) {
      if (tgt.hasAttribute("data-close") && tgt.closest("#drawer")) { closeCart(); $("#shop").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); return; }
      closeCart(); return;
    }
    if (tgt.id === "sheetClose") { closeSheet(); return; }
    if (tgt.id === "cartBtn") { openCart(); return; }
    if (tgt.id === "langBtn") { setLang(L === "ar" ? "en" : "ar"); return; }
    if (tgt.id === "clearFilters") { filterCat = "all"; renderChips(); renderGrid(); return; }

    if (tgt.dataset.open) { openSheet(tgt.dataset.open); return; }

    if (tgt.dataset.add) {
      var p = byId(tgt.dataset.add);
      if (p && p.variants && p.variants.length > 1) { openSheet(p.id); return; }
      addToCart(tgt.dataset.add, null, 1, tgt);
      return;
    }

    if (tgt.dataset.box) {
      var box = BOXES.filter(function (b) { return b.id === tgt.dataset.box; })[0];
      if (box) { box.items.forEach(function (id) { addToCart(id, null, 1, null); }); openCart(); }
      return;
    }

    if (tgt.dataset.cat) { filterCat = tgt.dataset.cat; renderChips(); renderGrid(); return; }

    if (tgt.dataset.variant) {
      sheetVariant = tgt.dataset.variant;
      $$(".variant", $("#sheetBody")).forEach(function (b) { b.setAttribute("aria-pressed", String(b === tgt)); });
      $("#sheetPrice").textContent = money(priceOf(sheetProduct, sheetVariant));
      return;
    }

    if (tgt.dataset.step && tgt.closest("#sheet")) {
      sheetQty = Math.max(1, Math.min(20, sheetQty + Number(tgt.dataset.step)));
      $("#sheetQty").textContent = sheetQty;
      return;
    }

    if (tgt.id === "sheetAdd" && sheetProduct) {
      addToCart(sheetProduct.id, sheetVariant, sheetQty, tgt);
      closeSheet();
      return;
    }

    if (tgt.dataset.q) {
      var i = Number(tgt.dataset.i);
      setQty(i, cart[i].q + Number(tgt.dataset.q));
      return;
    }
    if (tgt.dataset.rm) { setQty(Number(tgt.dataset.rm), 0); return; }

    if (tgt.dataset.step === "form") { cartStep = "form"; renderCart(); return; }
    if (tgt.dataset.step === "items") { cartStep = "items"; renderCart(); return; }

    if (tgt.id === "waBtn") {
      var v = readForm(); if (!v) return;
      var text = orderText(v);
      var num = String(CONFIG.whatsapp || "").replace(/[^0-9]/g, "");
      if (num) {
        window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(text), "_blank", "noopener");
        finishOrder(v);
      } else {
        copyText(text);
        toast(t("co.noNumber"));
      }
      return;
    }

    if (tgt.id === "copyBtn") {
      var w = readForm(); if (!w) return;
      copyText(orderText(w));
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeSheet(); closeCart(); }
  });

  /* ---------------- boot ---------------- */
  function boot() {
    $("#heroCount").textContent = PRODUCTS.length;
    applyLang();
    renderTicker(); renderChips(); renderBest(); renderGrid(); renderBoxes(); renderFooter(); paintCount();
    reveals(document);
    if (location.hash === "#shop") return;
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
