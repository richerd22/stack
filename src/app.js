(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : !window.matchMedia("(prefers-color-scheme: light)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("stack-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["sy", "#systems"], ["ma", "#makers"], ["li", "#limits"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the stack: sweep a frequency, light the box that carries it, work out the wavelength; optional tone */
  var rig = $("rig");
  if (rig) {
    var sl = $("i-hz"), tone = $("tone"), ctx = null, osc = null, gain = null;
    var bands = [[100, "sub", "Subs"], [300, "low", "Bass"], [3000, "mid", "Mids"], [1e9, "hi", "Highs"]];
    var what = [[45, "The bottom of a pipe organ"], [80, "Kick drum, sub bass"], [160, "Bass guitar"], [300, "The body of a snare"], [1000, "The human voice"], [3000, "Where speech gets its edge"], [8000, "Cymbals, consonants"], [1e9, "Air and shimmer"]];
    var hz = function () { return 20 * Math.pow(1000, sl.value / 1000); };
    var level = function (f) { return f < 60 ? 0.2 : f < 150 ? 0.12 : f < 1000 ? 0.06 : 0.035; };
    function draw() {
      var f = hz(), m = 343 / f, b = bands.filter(function (x) { return f < x[0]; })[0], w = what.filter(function (x) { return f < x[0]; })[0];
      $("r-hz").textContent = f < 1000 ? Math.round(f) + " Hz" : (f / 1000).toFixed(f < 10000 ? 2 : 1) + " kHz";
      $("r-box").textContent = b[2]; $("r-what").textContent = w[1];
      $("r-wl").textContent = m >= 1 ? m.toFixed(1) + " m \u00b7 " + (m * 3.281).toFixed(1) + " ft" : (m * 100).toFixed(1) + " cm \u00b7 " + (m * 39.37).toFixed(1) + " in";
      all(".box", rig).forEach(function (el) { el.classList.toggle("on", el.dataset.b === b[1]); });
      rig.style.setProperty("--t", Math.max(0.06, Math.min(0.5, 12 / f)) + "s");
      if (osc) { osc.frequency.setTargetAtTime(f, ctx.currentTime, 0.02); gain.gain.setTargetAtTime(level(f), ctx.currentTime, 0.03); }
    }
    function stop() { if (osc) { try { gain.gain.setTargetAtTime(0, ctx.currentTime, 0.02); osc.stop(ctx.currentTime + 0.15); } catch (e) {} osc = null; } rig.classList.remove("play"); tone.setAttribute("aria-pressed", "false"); tone.textContent = "Hear it"; }
    sl.addEventListener("input", draw);
    tone.addEventListener("click", function () {
      if (osc) return stop();
      try {
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        if (ctx.state === "suspended") ctx.resume();
        osc = ctx.createOscillator(); gain = ctx.createGain(); gain.gain.value = 0;
        osc.type = "sine"; osc.connect(gain); gain.connect(ctx.destination); osc.start();
        rig.classList.add("play"); tone.setAttribute("aria-pressed", "true"); tone.textContent = "Stop"; draw();
      } catch (e) { tone.hidden = true; }
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });
    draw();
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
