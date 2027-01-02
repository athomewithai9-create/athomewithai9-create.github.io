/* ============================================================
   REPO FINDS — rendering + interactions
   You should not need to edit this file. Edit content.js.
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var B = SITE.brand || {};
  var CARDS = Array.isArray(SITE.cards) ? SITE.cards : [];
  var reduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var live = [], grid, search, clearBtn, emptyEl, countEl, sticky;

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function marked(s) {
    return esc(s).replace(/\*\*([^*]+)\*\*/g, "<mark>$1</mark>");
  }
  function plain(s) {
    return String(s == null ? "" : s).replace(/\*\*/g, "").replace(/<[^>]*>/g, "");
  }
  function keyOf(s) {
    return String(s || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  /* Free visitor counter (Abacus, no signup, no personal data).
     Counts page views + guide opens per keyword. Fails silently. */
  var COUNT_NS = "athomewithai9-create.github.io";
  function countHit(key, cb) {
    try {
      fetch("https://abacus.jasoncameron.dev/hit/" + COUNT_NS + "/" + encodeURIComponent(key),
        { mode: "cors", cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (cb && d && typeof d.value === "number") cb(d.value); })
        .catch(function () {});
    } catch (e) {}
  }
  /* Counting chalu hai (stats hum backend par dekhte hain),
     lekin visitor count public website par NAHI dikhaya jata. */
  function countPageView() {
    try {
      if (sessionStorage.getItem("rf_counted_view") === "1") return;
      sessionStorage.setItem("rf_counted_view", "1");
    } catch (e) {}
    countHit("page-views");
  }
  function countUp(el, target, suffix) {
    if (!el) return;
    if (reduced || target <= 0) { el.textContent = target.toLocaleString("en-IN") + suffix; return; }
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / 1100);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-IN") + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  /* Binaries are stored as base64 text (*.b64) so the whole site can be
     updated as UTF-8 files. They are decoded back to the exact original
     bytes in the browser; visible UI and behaviour stay the same. */
  var MIME = {
    pdf: "application/pdf", zip: "application/zip",
    jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png",
    gif: "image/gif", webp: "image/webp"
  };
  var b64Cache = {};
  function isB64(url) {
    try { return /\.b64$/i.test(new URL(url, location.href).pathname); }
    catch (e) { return /\.b64(?:[?#]|$)/i.test(String(url || "")); }
  }
  function originalName(url) {
    var path = "";
    try { path = decodeURIComponent(new URL(url, location.href).pathname); }
    catch (e) { path = String(url || "").split(/[?#]/)[0]; }
    return path.split("/").pop().replace(/\.b64$/i, "");
  }
  function mimeFor(url) {
    var ext = (originalName(url).split(".").pop() || "").toLowerCase();
    return MIME[ext] || "application/octet-stream";
  }
  function fetchB64Blob(url) {
    var key = new URL(url, location.href).href;
    if (!b64Cache[key]) {
      b64Cache[key] = fetch(key).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.text();
      }).then(function (text) {
        var clean = text.replace(/\s+/g, "");
        var binary = atob(clean);
        var bytes = new Uint8Array(binary.length);
        for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        var type = mimeFor(key);
        if (bytes[0] === 0xff && bytes[1] === 0xd8) type = "image/jpeg";
        else if (bytes[0] === 0x89 && bytes[1] === 0x50) type = "image/png";
        else if (bytes[0] === 0x25 && bytes[1] === 0x50) type = "application/pdf";
        else if (bytes[0] === 0x50 && bytes[1] === 0x4b) type = "application/zip";
        return new Blob([bytes], { type: type });
      });
    }
    return b64Cache[key];
  }
  function downloadB64(url) {
    return fetchB64Blob(url).then(function (blob) {
      var objectUrl = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = objectUrl;
      a.download = originalName(url);
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(objectUrl); }, 60000);
      return true;
    });
  }
  function hydrateB64Images(root) {
    var scope = root || document;
    [].slice.call(scope.querySelectorAll('img[src$=".b64"]')).forEach(function (img) {
      var src = img.getAttribute("src");
      fetchB64Blob(src).then(function (blob) {
        img.src = URL.createObjectURL(blob);
      }).catch(function () {});
    });
  }

  var ICONS = {
    instagram: '<path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>',
    youtube: '<path fill="currentColor" d="M23 12s0-3.9-.5-5.8a3 3 0 0 0-2.1-2.1C18.5 3.5 12 3.5 12 3.5s-6.5 0-8.4.5A3 3 0 0 0 1.5 6.2C1 8.1 1 12 1 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 8.4.5 8.4.5s6.5 0 8.4-.5a3 3 0 0 0 2.1-2.1C23 15.9 23 12 23 12zM9.5 15.6V8.4L15.8 12z"/>',
    telegram: '<path fill="currentColor" d="M21.9 4.3 18.7 20c-.2 1-.8 1.3-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.4-5.5 10-9c.4-.4-.1-.6-.6-.3L7.1 13.3 1.8 11.7c-1-.3-1-1 .2-1.5l18.7-7.2c.9-.3 1.6.2 1.2 1.3z"/>',
    x: '<path fill="currentColor" d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.2 22H3l7.3-8.4L2 2h6.3l4.4 5.9L18.9 2zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20z"/>',
    globe: '<path fill="none" stroke="currentColor" stroke-width="2" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20"/>',
    mail: '<path fill="none" stroke="currentColor" stroke-width="2" d="M3 5h18v14H3zM3 6l9 7 9-7"/>'
  };

  function applyBrand() {
    document.documentElement.setAttribute("data-theme", SITE.theme || "warm");

    if (B.name) {
      document.title = B.name + " · Free guides";
      var d = document.querySelector('meta[name="description"]');
      if (d) d.content = "Free PDF guides, simple Hinglish. " + plain(B.lead);
      var ot = document.querySelector('meta[property="og:title"]');
      if (ot) ot.content = B.name + " · Free guides";
      var od = document.querySelector('meta[property="og:description"]');
      if (od) od.content = "Free PDF guides, simple Hinglish.";
    }
    if (B.handle) {
      var h = $("handle");
      h.textContent = B.handle;
      if (B.verified) {
        h.insertAdjacentHTML("beforeend", '<svg class="tick" viewBox="0 0 24 24" aria-label="verified"><path d="M12 1.5l2.6 1.9 3.2-.2 1 3.1 2.7 1.8-1 3.1 1 3.1-2.7 1.8-1 3.1-3.2-.2L12 22.5l-2.6-1.9-3.2.2-1-3.1-2.7-1.8 1-3.1-1-3.1 2.7-1.8 1-3.1 3.2.2z"/><path class="ck" d="M7.6 12.3l3 3 5.8-6"/></svg>');
      }
    }
    var line1 = String(B.line1 || "");
    var line2 = marked(B.line2 || "");
    $("headline").innerHTML = esc(line1) + (line2 ? " " + line2 : "");
    if (B.lead) $("lead").innerHTML = B.lead;
    if (B.tip) $("tip").innerHTML = B.tip;
    if (B.footLine) document.querySelector(".foot p").textContent = B.footLine;
    if (B.searchPlaceholder) $("q").placeholder = B.searchPlaceholder;
    if (B.emptyText) emptyEl.textContent = B.emptyText;

    if (Array.isArray(B.steps) && B.steps.length) {
      $("steps").innerHTML = B.steps.map(function (s, i) {
        return "<li><b>" + (i + 1) + "</b>" + esc(s) + "</li>";
      }).join("");
    }

    var ico = ICONS[B.platform] || ICONS.globe;
    [["hero-follow", B.followLabel], ["sticky-follow", "Follow"]].forEach(function (pair) {
      var a = $(pair[0]);
      if (!a) return;
      if (B.followUrl) a.href = B.followUrl;
      if (pair[0] === "hero-follow") {
        a.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ico + "</svg><span>" + esc(pair[1] || "Follow") + "</span>";
      }
    });
    var st = document.querySelector(".sticky-t b");
    if (st && B.handle) st.textContent = B.handle;
    var sts = document.querySelector(".sticky-t small");
    if (sts && B.footLine) sts.textContent = plain(B.footLine);

    var G = B.gate || {};
    if (G.title) $("gate-title").textContent = G.title;
    if (G.text) $("gate-text").innerHTML = G.text;
    if (G.followLabel) $("gate-follow").querySelector("span").textContent = G.followLabel;
  }

  function arrow() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  }
  function linkIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>';
  }

  function cardHTML(c) {
    var buttons = [];
    if (c.file) {
      buttons.push('<a class="btn primary" data-file href="' + esc(c.file) + '" target="_blank" rel="noopener"><span>' + esc(c.fileLabel || "Open guide") + "</span>" + arrow() + "</a>");
    }
    if (c.link) {
      var local = /^(files\/|\.\/|\/)/.test(c.link) || /\.zip(?:\.b64)?$/i.test(c.link);
      buttons.push('<a class="btn ' + (c.file ? "ghost" : "primary") + '" data-file href="' + esc(c.link) + '"' + (local ? " download" : ' target="_blank" rel="noopener"') + "><span>" + esc(c.linkLabel || "Visit link") + "</span>" + arrow() + "</a>");
    }
    if (!buttons.length) {
      buttons.push('<span class="size">Link add karo — content.js me file ya link bharo.</span>');
    }
    var meta = [];
    if (c.pages) meta.push("<span>" + esc(c.pages) + "</span>");
    if (c.device) meta.push("<span>" + esc(c.device) + "</span>");

    return '<article class="card reveal" id="card-' + esc(c.id) + '" data-id="' + esc(c.id) + '"' +
      (c.color ? ' style="--tile:' + esc(c.color) + '"' : "") + ">" +
      '<button class="copy" type="button" aria-label="Copy link">' + linkIcon() + "<span>" + esc(B.copiedLabel || "Copied!") + "</span></button>" +
      '<span class="badge"' + (c.badge ? "" : " hidden") + "><i></i>" + esc(c.badge || "") + "</span>" +
      '<div class="head"><span class="tile" aria-hidden="true"><img src="' + esc(c.logo || "assets/avatar.jpg.b64") + '" width="74" height="74" loading="lazy" alt=""></span>' +
      '<div><span class="chip">Keyword</span><h2 class="keyword">' + esc(c.keyword) + "</h2></div></div>" +
      "<h3>" + esc(c.title) + "</h3>" +
      '<p class="desc">' + marked(c.desc) + "</p>" +
      (meta.length ? '<div class="meta">' + meta.join("") + "</div>" : "") +
      '<div class="actions">' + buttons.join("") + "</div>" +
      (c.fileSize ? '<p class="size">' + esc(c.fileSize) + "</p>" : "") +
      "</article>";
  }

  function renderCards() {
    var now = Date.now();
    live = CARDS.filter(function (c) {
      return !c.showFrom || Date.parse(c.showFrom) <= now;
    });
    grid.innerHTML = live.map(cardHTML).join("");
    hydrateB64Images(grid);
    live.forEach(function (c) {
      var node = $("card-" + c.id);
      c.node = node;
      c.term = (c.keyword + " " + c.title + " " + plain(c.desc)).toLowerCase();
      if (!node) return;
      var btn = node.querySelector(".copy");
      btn.addEventListener("click", function () { copyLink(c, btn); });
      [].slice.call(node.querySelectorAll("[data-file]")).forEach(function (f) {
        f.addEventListener("click", function (ev) {
          ev.preventDefault();
          openGate(f.href, f);
        });
      });
    });
  }

  function renderStats() {
    var count = live.filter(function (c) { return !!c.file; }).length;
    var items = ['<li><b data-countup="' + count + '">0</b> ' + esc(B.resultWord ? B.resultWord + "s" : "guides") + "</li>"];
    (SITE.extras || []).forEach(function (x) {
      items.push("<li><b>" + esc(x.value) + "</b> " + esc(x.label) + "</li>");
    });
    $("stats").innerHTML = items.join("");
    var cu = document.querySelector("[data-countup]");
    if (cu) countUp(cu, parseInt(cu.getAttribute("data-countup"), 10) || 0, "");
  }

  function copyLink(c, btn) {
    var base = location.href.split("#")[0];
    var url = base + "#" + c.id;
    function ok() {
      btn.classList.add("ok");
      setTimeout(function () { btn.classList.remove("ok"); }, 1600);
    }
    function fallback() {
      if (navigator.share) { navigator.share({ url: url }).catch(function () {}); return; }
      window.prompt(B.copyLabel || "Copy link:", url);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(ok, fallback);
    } else {
      var ta = document.createElement("textarea");
      ta.value = url; ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? ok() : fallback(); } catch (e) { fallback(); }
      document.body.removeChild(ta);
    }
  }

  function filter(q) {
    var v = q.trim().toLowerCase();
    var shown = 0;
    live.forEach(function (c) {
      var match = !v || c.term.indexOf(v) > -1;
      c.node.hidden = !match;
      if (match) shown++;
    });
    var word = B.resultWord || "guide";
    countEl.textContent = v ? shown + " " + word + (shown === 1 ? "" : "s") + " · '" + q.trim() + "'" : "";
    emptyEl.hidden = shown > 0;
    clearBtn.hidden = !v;
  }

  function deepLink() {
    var h = "";
    try { h = decodeURIComponent((location.hash || "").slice(1)); }
    catch (e) { h = (location.hash || "").slice(1); }
    if (!h) {
      var m = /[?&]card=([^&#]+)/i.exec(location.search);
      if (m) { try { h = decodeURIComponent(m[1]); } catch (e) { h = m[1]; } }
    }
    var id = keyOf(h);
    if (!id) return;
    var target = live.filter(function (c) { return c.id === id; })[0];
    if (!target || !target.node) return;

    if (search.value) { search.value = ""; filter(""); }
    live.forEach(function (c) { if (c.node) c.node.classList.add("in"); });

    setTimeout(function () {
      target.node.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      target.node.classList.remove("flash");
      void target.node.offsetWidth;
      target.node.classList.add("flash");
      setTimeout(function () { target.node.classList.remove("flash"); }, 2400);
    }, reduced ? 0 : 90);
  }

  function setupReveal() {
    var els = [].slice.call(document.querySelectorAll(".steps li, .card, .tip, .foot, .section-label, .find, .marquee"));
    if (reduced || !("IntersectionObserver" in window) || location.hash) {
      els.forEach(function (e) { e.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.transitionDelay = (k++ * 70) + "ms";
          e.target.classList.add("in");
          io.unobserve(e.target);
          setTimeout(function () { e.target.style.transitionDelay = ""; }, 800 + k * 70);
        }
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }

  function setupTilt() {
    if (reduced || !window.matchMedia || !matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    live.forEach(function (c) {
      var node = c.node; if (!node) return;
      node.addEventListener("pointermove", function (e) {
        var r = node.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5;
        var y = (e.clientY - r.top) / r.height - .5;
        node.style.transform = "perspective(900px) rotateX(" + (-y * 5).toFixed(2) + "deg) rotateY(" + (x * 6).toFixed(2) + "deg) translateY(-7px)";
      });
      node.addEventListener("pointerleave", function () { node.style.transform = ""; });
    });
  }

  function setupSticky() {
    sticky = $("sticky");
    var heroFollow = $("hero-follow");
    if (!sticky || !heroFollow || !("IntersectionObserver" in window)) {
      if (sticky) sticky.classList.remove("off");
      return;
    }
    new IntersectionObserver(function (e) {
      sticky.classList.toggle("off", e[0].isIntersecting || e[0].boundingClientRect.top > 0);
    }).observe(heroFollow);
  }

  function setupKeys() {
    document.addEventListener("keydown", function (e) {
      var tag = (e.target.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;
      if (e.key === "/" && !typing) { e.preventDefault(); search.focus(); }
      if (e.key === "Escape" && document.activeElement === search) {
        search.value = ""; filter(""); search.blur();
      }
    });
    clearBtn.addEventListener("click", function () { search.value = ""; filter(""); search.focus(); });
  }

  var currentFile = "", lastFocus = null, currentKeyword = "";

  function pop(url) {
    var w = window.open(url, "_blank");
    if (w) { try { w.opener = null; } catch (e) {} }
    return w;
  }
  function gateKey(url) { return "rf_gate_passed:" + url; }
  function gatePassed(url) {
    try { return sessionStorage.getItem(gateKey(url)) === "1"; } catch (e) { return false; }
  }
  function markGatePassed(url) {
    try { sessionStorage.setItem(gateKey(url), "1"); } catch (e) {}
  }
  function isZip(url) { return /\.zip(?:\.b64)?$/i.test(String(url || "")); }
  function relativeFile(url) {
    var path = "";
    try { path = decodeURIComponent(new URL(url, location.href).pathname); }
    catch (e) { path = String(url || "").split(/[?#]/)[0]; }
    var i = path.indexOf("files/");
    return i > -1 ? path.slice(i) : path.replace(/^\/+/, "");
  }
  function viewerUrl(url) {
    return "viewer.html?file=" + encodeURIComponent(relativeFile(url)) +
      "&name=" + encodeURIComponent(originalName(url));
  }

  /* PDFs open on viewer.html in THIS tab. Navigating to a real page (not a
     blob URL) is what survives the trip to Instagram and back on phones:
     returning lands on the viewer with the PDF, never on the gate.
     ZIPs download and the user stays on this page, gate closed. */
  function goToFile(url) {
    if (currentKeyword) countHit("pdf-" + currentKeyword);
    if (isZip(url)) {
      if (isB64(url)) downloadB64(url).catch(function () { location.href = url; });
      else location.href = url;
      return;
    }
    if (isB64(url)) { location.href = viewerUrl(url); return; }
    location.href = url;
  }

  function openGate(url, trigger) {
    currentFile = url;
    lastFocus = trigger || null;
    currentKeyword = "";
    try {
      var card = trigger && trigger.closest ? trigger.closest(".card") : null;
      var kw = card ? card.querySelector(".keyword") : null;
      if (kw) currentKeyword = keyOf(kw.textContent);
    } catch (e) {}
    if (gatePassed(url)) { goToFile(url); return; }  // follow already clicked once
    var link = $("gate-link"), note = $("gate-note"), g = $("gate");
    if (link) link.href = isB64(url) && !isZip(url) ? viewerUrl(url) : url;
    if (note) note.hidden = true;
    g.hidden = false;
    document.body.style.overflow = "hidden";
    setTimeout(function () { $("gate-follow").focus(); }, 40);
  }

  function closeGate() {
    $("gate").hidden = true;
    document.body.style.overflow = "";
  }

  function setupGate() {
    var g = $("gate");
    $("gate-x").addEventListener("click", function () {
      closeGate();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    var gateLink = $("gate-link");
    if (gateLink) gateLink.addEventListener("click", function (e) {
      e.preventDefault();
      var file = currentFile;
      markGatePassed(file);
      closeGate();
      goToFile(file);
    });
    g.addEventListener("click", function (e) { if (e.target === g) closeGate(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !g.hidden) closeGate();
    });
    $("gate-follow").addEventListener("click", function () {
      var file = currentFile;
      markGatePassed(file);          // one tap is enough, follow or not
      closeGate();                   // gate band, turant — wapas aane par nahi milega
      pop(B.followUrl || "#");       // Instagram naye tab/app mein
      goToFile(file);                // PDF isi page par viewer mein khul jata hai
    });
    // Back/forward cache se page wapas aaye to gate kabhi khula na mile.
    window.addEventListener("pageshow", function () { closeGate(); });
  }

  function setDate() {
    var dt = $("date-tag");
    if (dt) dt.textContent = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }
  function init() {
    grid = $("guides"); search = $("q"); clearBtn = $("clear");
    emptyEl = $("empty"); countEl = $("count");

    // fallback: if the Instagram popup was blocked, open the PDF on return
    try {
      var pending = sessionStorage.getItem("rf_open_file");
      if (pending) {
        sessionStorage.removeItem("rf_open_file");
        currentFile = pending;
        goToFile(pending);
        return;
      }
    } catch (e) {}

    applyBrand();
    countPageView();
    hydrateB64Images(document);
    setDate();
    setupGate();
    renderCards();
    renderStats();
    setupReveal();
    setupTilt();
    setupSticky();
    setupKeys();

    search.addEventListener("input", function () { filter(search.value); });
    window.addEventListener("hashchange", deepLink);
    window.addEventListener("popstate", deepLink);
    window.addEventListener("pageshow", function (e) { if (e.persisted) deepLink(); });
    deepLink();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

/* V5 cinematic motion layer — features untouched */
(function(){
"use strict";
var reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches;
var mobile=window.innerWidth<640;
function ready(fn){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",fn):fn();}
ready(function(){
  /* intro */
  var intro=document.getElementById("intro");
  if(intro){ if(reduced){intro.remove();}
    else setTimeout(function(){intro.classList.add("done");setTimeout(function(){intro.remove();},650);},950); }
  if(reduced) return;
  /* scroll progress + parallax */
  var bar=document.getElementById("scroll-progress");
  var cover=document.querySelector(".cover"),avatar=document.querySelector(".avatar-wrap"),
      orbit=document.querySelector(".logo-orbit"),g1=document.querySelector(".g1"),g2=document.querySelector(".g2"),
      heroCopy=document.querySelector(".hero-copy"),marquee=document.querySelector(".marquee"),
      dots=document.querySelector(".dots"),nav=document.querySelector(".topnav"),lastY=0;
  var ticking=false;
  function onScroll(){
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){
      var y=window.scrollY||0,h=document.documentElement.scrollHeight-innerHeight;
      if(bar)bar.style.transform="scaleX("+(h>0?Math.min(1,y/h):0)+")";
      var vel=Math.max(-1,Math.min(1,(y-lastY)/60));lastY=y;
      if(bar)bar.style.height=(4+Math.abs(vel)*5)+"px";
      if(nav)nav.style.boxShadow=y>40?"0 18px 40px -18px rgba(23,17,12,.85)":"";
      if(dots)dots.style.translate="0 "+(y*.18%26)+"px";
      if(y<1100){
        var hp=Math.min(1,y/700);
        if(cover){cover.style.translate="0 "+(y*(mobile?.06:.16))+"px";cover.style.rotate=((mobile?1.2:2.5)-hp*(mobile?2:4.5))+"deg";}
        if(avatar)avatar.style.translate="0 "+(y*-.07)+"px";
        if(orbit)orbit.style.translate="0 "+(y*.26)+"px";
        if(g1)g1.style.translate="0 "+(y*.1)+"px";
        if(g2)g2.style.translate="0 "+(y*-.08)+"px";
        if(heroCopy){heroCopy.style.translate="0 "+(y*-.09)+"px";heroCopy.style.opacity=String(1-hp*.55);}
        if(marquee&&!mobile)marquee.style.translate=(y*-.12)+"px 0";
      }
      ticking=false;
    });
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  /* particles */
  var cv=document.getElementById("particles");
  if(cv&&!mobile&&cv.getContext){
    var ctx=null;try{ctx=cv.getContext("2d");}catch(e){} if(!ctx){cv.remove();} else { var W,H,parts=[],N=innerWidth<600?26:46;
    function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;}
    size();addEventListener("resize",size);
    for(var i=0;i<N;i++)parts.push({x:Math.random(),y:Math.random(),r:.8+Math.random()*2.2,
      s:.12+Math.random()*.35,ph:Math.random()*6.28,drift:(Math.random()-.5)*.12});
    (function loop(t){
      if(!document.hidden){
        ctx.clearRect(0,0,W,H);
        parts.forEach(function(p){
          p.y-=p.s/H*2;p.x+=Math.sin(t/1600+p.ph)*.00035+p.drift/H;
          if(p.y<-.02){p.y=1.02;p.x=Math.random();}
          var tw=.35+.65*Math.abs(Math.sin(t/900+p.ph));
          ctx.beginPath();ctx.arc(p.x*W,p.y*H,p.r,0,6.29);
          ctx.fillStyle="rgba(226,110,50,"+(.28*tw)+")";ctx.fill();
        });
      }
      requestAnimationFrame(loop);
    })(0);
  } }
  /* cursor glow + sparkle trail (desktop) / halka touch glow+ripple (mobile)
     Performance: particle cap, spawn throttle, DPR cap, rAF sirf jab zaroorat ho.
     Saare listener passive hain — scroll/tap kabhi block nahi hota. */
  var glow=document.getElementById("cursor-glow");
  var trailCv=document.getElementById("cursor-trail");
  var tctx=null;
  if(trailCv&&trailCv.getContext){try{tctx=trailCv.getContext("2d");}catch(e){tctx=null;}}
  var COLORS=["226,84,42","242,169,59","255,214,150","185,58,22"];
  var MAXP=mobile?42:110;
  var parts=[],ripples=[];
  var gx=-999,gy=-999,tx=-999,ty=-999,hasPos=false;
  var glowAlpha=0,glowScale=1,targetScale=1,lastActive=0;
  var lastSpawnX=-999,lastSpawnY=-999,lastSpawnT=0,rafId=0,lastFrameT=0;
  function sizeTrail(){
    if(!tctx)return;
    var dpr=Math.min(window.devicePixelRatio||1,mobile?1.25:1.5);
    trailCv.width=Math.round(innerWidth*dpr);
    trailCv.height=Math.round(innerHeight*dpr);
    tctx.setTransform(dpr,0,0,dpr,0,0);
  }
  sizeTrail();
  var resizeDeb=null;
  addEventListener("resize",function(){
    clearTimeout(resizeDeb);resizeDeb=setTimeout(sizeTrail,150);
  },{passive:true});
  function spawn(x,y,count,power,touch){
    if(!tctx)return;
    for(var i=0;i<count;i++){
      var a=Math.random()*6.283,sp=(touch?.25:.4)+Math.random()*power;
      parts.push({
        x:x+(Math.random()-.5)*10,y:y+(Math.random()-.5)*10,
        vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-.45,
        r:(touch?1.3:1.7)+Math.random()*(touch?2.2:3.4),
        life:0,max:(touch?420:540)+Math.random()*480,
        color:COLORS[(Math.random()*COLORS.length)|0],
        star:Math.random()<.4,rot:Math.random()*6.283,vr:(Math.random()-.5)*.14
      });
    }
    if(parts.length>MAXP)parts.splice(0,parts.length-MAXP);
  }
  function ripple(x,y,touch){
    if(!tctx)return;
    ripples.push({x:x,y:y,r:touch?8:12,life:0,max:touch?520:640,touch:!!touch});
    if(ripples.length>8)ripples.splice(0,ripples.length-8);
  }
  function ensureLoop(){if(!rafId)rafId=requestAnimationFrame(frame);}
  function frame(t){
    rafId=0;
    var dt=Math.min(50,lastFrameT?t-lastFrameT:16.7);lastFrameT=t;
    var step=dt/16.7;
    /* glow smooth follow (lerp) + idle fade */
    if(hasPos){
      var k=1-Math.pow(.76,step);
      gx+=(tx-gx)*k;gy+=(ty-gy)*k;
      targetScale+=(1-targetScale)*.06*step;
      glowScale+=(targetScale-glowScale)*k;
      var want=(t-lastActive<1000)?.95:0;
      glowAlpha+=(want-glowAlpha)*(1-Math.pow(.88,step));
      if(glow){
        glow.style.opacity=glowAlpha.toFixed(3);
        glow.style.transform="translate3d("+gx.toFixed(1)+"px,"+gy.toFixed(1)+"px,0) translate(-50%,-50%) scale("+glowScale.toFixed(3)+")";
      }
    }
    if(tctx){
      tctx.clearRect(0,0,innerWidth,innerHeight);
      var i,p,pr,al;
      for(i=ripples.length-1;i>=0;i--){
        p=ripples[i];p.life+=dt;p.r+=(p.touch?2.4:3.2)*step;
        pr=p.life/p.max;
        if(pr>=1){ripples.splice(i,1);continue;}
        al=(1-pr)*.75;
        tctx.beginPath();tctx.arc(p.x,p.y,p.r,0,6.283);
        tctx.strokeStyle="rgba(226,84,42,"+al.toFixed(3)+")";
        tctx.lineWidth=Math.max(1,3.2*(1-pr));tctx.stroke();
        tctx.beginPath();tctx.arc(p.x,p.y,p.r*.62,0,6.283);
        tctx.strokeStyle="rgba(242,169,59,"+(al*.8).toFixed(3)+")";
        tctx.lineWidth=Math.max(1,2*(1-pr));tctx.stroke();
      }
      for(i=parts.length-1;i>=0;i--){
        p=parts[i];p.life+=dt;pr=p.life/p.max;
        if(pr>=1){parts.splice(i,1);continue;}
        p.x+=p.vx*step;p.y+=p.vy*step;
        p.vx*=Math.pow(.985,step);p.vy=p.vy*Math.pow(.985,step)-.012*step;
        p.rot+=p.vr*step;
        al=(1-pr)*(pr<.15?pr/.15:1);
        tctx.beginPath();tctx.arc(p.x,p.y,p.r*2.3,0,6.283);
        tctx.fillStyle="rgba("+p.color+","+(al*.16).toFixed(3)+")";tctx.fill();
        if(p.star){
          var R=p.r*2.4,r2=p.r*.62;
          tctx.save();tctx.translate(p.x,p.y);tctx.rotate(p.rot);
          tctx.beginPath();
          tctx.moveTo(0,-R);tctx.quadraticCurveTo(r2,-r2,R,0);
          tctx.quadraticCurveTo(r2,r2,0,R);tctx.quadraticCurveTo(-r2,r2,-R,0);
          tctx.quadraticCurveTo(-r2,-r2,0,-R);tctx.closePath();
          tctx.fillStyle="rgba("+p.color+","+al.toFixed(3)+")";tctx.fill();
          tctx.restore();
        }else{
          tctx.beginPath();tctx.arc(p.x,p.y,p.r,0,6.283);
          tctx.fillStyle="rgba("+p.color+","+al.toFixed(3)+")";tctx.fill();
        }
      }
    }
    var moving=hasPos&&(Math.abs(tx-gx)>1||Math.abs(ty-gy)>1);
    if(parts.length||ripples.length||glowAlpha>.012||moving)ensureLoop();
    else{lastFrameT=0;if(glow)glow.style.opacity="0";}
  }
  function setTarget(x,y,strong){
    tx=x;ty=y;
    if(!hasPos){gx=x;gy=y;hasPos=true;}
    lastActive=performance.now();
    targetScale=strong?1.24:1.1;
    ensureLoop();
  }
  addEventListener("pointermove",function(e){
    if(e.isPrimary===false)return;
    var now=performance.now();
    var dx=e.clientX-lastSpawnX,dy=e.clientY-lastSpawnY;
    var dist=Math.sqrt(dx*dx+dy*dy);
    if(e.pointerType==="touch"){
      /* mobile: finger ke saath halka glow + kabhi-kabhi sparkle */
      setTarget(e.clientX,e.clientY,false);
      if(dist>30&&now-lastSpawnT>48){
        spawn(e.clientX,e.clientY,2,.7,true);
        lastSpawnX=e.clientX;lastSpawnY=e.clientY;lastSpawnT=now;
      }
      return;
    }
    setTarget(e.clientX,e.clientY,false);
    if(dist>12&&now-lastSpawnT>16){
      spawn(e.clientX,e.clientY,Math.min(5,2+(dist/26|0)),1.15,false);
      lastSpawnX=e.clientX;lastSpawnY=e.clientY;lastSpawnT=now;
    }
    if(fine){
      var nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;
      if(orbit&&scrollY<700)orbit.style.transform="translate("+(nx*16)+"px,"+(ny*10)+"px)";
      if(avatar&&scrollY<700)avatar.style.transform="translate("+(nx*-8)+"px,"+(ny*-5)+"px)";
    }
  },{passive:true});
  addEventListener("pointerdown",function(e){
    if(e.isPrimary===false)return;
    var touch=e.pointerType==="touch";
    setTarget(e.clientX,e.clientY,true);
    ripple(e.clientX,e.clientY,touch);
    spawn(e.clientX,e.clientY,touch?7:16,touch?1.1:2.1,touch);
    lastSpawnX=e.clientX;lastSpawnY=e.clientY;lastSpawnT=performance.now();
  },{passive:true});
  function endTouch(e){
    if(e.pointerType!=="touch")return;
    lastActive=performance.now()-620; /* finger uthte hi glow halka fade */
    ensureLoop();
  }
  addEventListener("pointerup",endTouch,{passive:true});
  addEventListener("pointercancel",endTouch,{passive:true});
  document.addEventListener("mouseleave",function(){lastActive=0;ensureLoop();});
  /* magnetic buttons + ripple (delegated, cards included) */
  document.addEventListener("pointermove",function(e){
    if(!fine)return;
    var b=e.target.closest?e.target.closest(".btn"):null;
    document.querySelectorAll(".btn").forEach(function(x){if(x!==b)x.style.transform="";});
    if(!b)return;
    var r=b.getBoundingClientRect();
    b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.14)+"px,"+((e.clientY-r.top-r.height/2)*.22-2)+"px) scale(1.02)";
  },{passive:true});
  document.addEventListener("click",function(e){
    var b=e.target.closest?e.target.closest(".btn"):null;if(!b)return;
    var r=b.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.1;
    var rip=document.createElement("span");rip.className="ripple";
    rip.style.cssText="width:"+s+"px;height:"+s+"px;left:"+(e.clientX-r.left)+"px;top:"+(e.clientY-r.top)+"px";
    b.appendChild(rip);setTimeout(function(){rip.remove();},700);
  });
  /* card shine follow + search filter pop */
  function decorate(){
    document.querySelectorAll(".card").forEach(function(card){
      if(card.dataset.motion)return;card.dataset.motion="1";
      var sh=document.createElement("i");sh.className="shine";card.appendChild(sh);
      card.addEventListener("pointermove",function(e){
        var r=card.getBoundingClientRect();
        card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
        card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
      },{passive:true});
    });
  }
  decorate();
  var grid=document.getElementById("guides");
  if(grid)new MutationObserver(decorate).observe(grid,{childList:true});
  var q=document.getElementById("q"),count=document.getElementById("count"),deb=null;
  if(q)q.addEventListener("input",function(){
    clearTimeout(deb);
    deb=setTimeout(function(){
      var k=0;
      document.querySelectorAll(".card:not([hidden])").forEach(function(c){
        c.classList.remove("filter-pop");void c.offsetWidth;
        c.style.animationDelay=(k++*45)+"ms";c.classList.add("filter-pop");
      });
      if(count){count.classList.remove("pulse");void count.offsetWidth;count.classList.add("pulse");}
    },60);
  });
});
})();
