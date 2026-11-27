(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  var $ = function (s, r) {
      return (r || document).querySelector(s);
    },
    $$ = function (s, r) {
      return Array.prototype.slice.call((r || document).querySelectorAll(s));
    };
  var clamp = function (v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  };
  var smoothstep = function (p, e0, e1) {
    var t = clamp((p - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  };
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      return (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
    };
  }
  var R = rng(11);

  /* ---------- split headlines ---------- */
  function mk(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  $$("[data-split]").forEach(function (el) {
    var text = el.textContent.trim();
    el.textContent = "";
    el.appendChild(mk("span", "sr", text));
    var vis = mk("span");
    vis.setAttribute("aria-hidden", "true");
    var words = text.split(" ");
    words.forEach(function (w, i) {
      var s = mk("span", "w", w);
      s.style.setProperty(
        "--th",
        ((i / words.length) * 0.5 + R() * 0.04).toFixed(3),
      );
      vis.appendChild(s);
      if (i < words.length - 1) vis.appendChild(document.createTextNode(" "));
    });
    el.appendChild(vis);
  });
  $$("[data-blur]").forEach(function (el) {
    var text = el.textContent.trim();
    el.textContent = "";
    el.appendChild(mk("span", "sr", text));
    var wrap = mk("span", "blurwrap");
    wrap.setAttribute("aria-hidden", "true");
    wrap.appendChild(mk("span", "soft", text));
    wrap.appendChild(mk("span", "sharp", text));
    el.appendChild(wrap);
  });

  /* ---------- reveal on view ---------- */
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  $$(".reveal,.slicewrap").forEach(function (e) {
    io.observe(e);
  });

  /* ---------- pause everything on hidden tab ---------- */
  document.addEventListener("visibilitychange", function () {
    document.body.classList.toggle("paused", document.hidden);
  });

  /* ---------- hero ---------- */
  var hero = $(".hero"),
    stage = $(".stage"),
    video = $("#hero-video"),
    poster = $(".poster");
  var bands = $$(".band").map(function (el, i) {
    return {
      el: el,
      a: +el.dataset.a,
      b: +el.dataset.b,
      op: -1,
      k: -1,
      i: i,
      first: i === 0,
      last: i === 3,
    };
  });
  var cue = $(".cue");
  var heroOnScreen = true;
  new IntersectionObserver(
    function (es) {
      heroOnScreen = es[0].isIntersecting;
      if (heroOnScreen && scrubOn) onScroll();
      flourRun();
    },
    { threshold: 0 },
  ).observe(hero);

  function heroProgress() {
    var r = hero.getBoundingClientRect(),
      range = hero.offsetHeight - innerHeight;
    return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
  }

  var loadK = 0,
    loadStart = 0,
    loadRaf = null;
  function loadTick(now) {
    if (!loadStart) loadStart = now;
    var t = clamp((now - loadStart) / 1300, 0, 1);
    loadK = 1 - Math.pow(1 - t, 3);
    updateCaptions(shown);
    if (t < 1) loadRaf = requestAnimationFrame(loadTick);
    else loadRaf = null;
  }

  function updateCaptions(p) {
    bands.forEach(function (b) {
      var f = Math.min(0.02, (b.b - b.a) / 3);
      var inn = b.first ? 1 : smoothstep(p, b.a, b.a + f);
      var out = b.last ? 1 : 1 - smoothstep(p, b.b - f, b.b);
      var op = inn * out;
      var ramp = Math.min(0.025, (b.b - b.a) * 0.35);
      var k = clamp((p - b.a) / ramp, 0, 1);
      if (b.first) k = Math.max(k, loadK);
      if (
        Math.abs(op - b.op) > 0.004 ||
        (op === 0 && b.op !== 0) ||
        (op === 1 && b.op !== 1)
      ) {
        b.op = op;
        b.el.style.opacity = op.toFixed(3);
        b.el.style.visibility = op < 0.01 ? "hidden" : "visible";
        b.el.style.pointerEvents = op > 0.5 ? "auto" : "none";
      }
      if (
        Math.abs(k - b.k) > 0.008 ||
        (k === 0 && b.k !== 0) ||
        (k === 1 && b.k !== 1)
      ) {
        b.k = k;
        b.el.style.setProperty("--k", k.toFixed(3));
      }
    });
    var sc = p > 0.015;
    if (sc !== stage.classList.contains("scrolled"))
      stage.classList.toggle("scrolled", sc);
  }

  /* seeks */
  var target = 0,
    shown = 0,
    rafId = null,
    lastTick = 0,
    seekBusy = false,
    pendingTime = null;
  function requestSeek(t) {
    if (!video.duration || !isFinite(video.duration)) return;
    t = clamp(t, 0, video.duration - 0.001);
    if (seekBusy) {
      pendingTime = t;
      return;
    }
    seekBusy = true;
    video.currentTime = t;
  }
  video.addEventListener("seeked", function () {
    seekBusy = false;
    if (pendingTime !== null) {
      var t = pendingTime;
      pendingTime = null;
      requestSeek(t);
    }
  });
  video.addEventListener("error", function () {
    seekBusy = false;
    pendingTime = null;
    failVideo();
  });
  function tick(now) {
    var dt = Math.min(100, now - (lastTick || now));
    lastTick = now;
    var k = 0.16;
    shown += (target - shown) * (1 - Math.pow(1 - k, dt / 16.667));
    if (Math.abs(target - shown) < 0.0005) {
      shown = target;
      rafId = null;
      lastTick = 0;
    } else {
      rafId = requestAnimationFrame(tick);
    }
    requestSeek(shown * video.duration);
    updateCaptions(shown);
  }
  function onScroll() {
    target = heroProgress();
    if (rafId === null && heroOnScreen) rafId = requestAnimationFrame(tick);
  }

  /* blob video */
  var started = false,
    inited = false;
  function failVideo() {
    stage.classList.add("video-failed");
  }
  async function loadHeroBlob() {
    if (location.protocol === "file:") throw new Error("file");
    var ctrl = new AbortController(),
      wd = setTimeout(function () {
        ctrl.abort();
      }, 25000);
    var res = await fetch("assets/hero-scrub.mp4", {
      priority: "low",
      signal: ctrl.signal,
    });
    if (!res.ok) throw new Error("video");
    var reader = res.body.getReader(),
      chunks = [];
    for (;;) {
      var r = await reader.read();
      if (r.done) break;
      clearTimeout(wd);
      wd = setTimeout(function () {
        ctrl.abort();
      }, 25000);
      chunks.push(r.value);
    }
    clearTimeout(wd);
    video.addEventListener("error", function () {
      if (video.dataset.direct) {
        failVideo();
        return;
      }
      video.dataset.direct = "1";
      video.src = "assets/hero-scrub.mp4";
      video.load();
    });
    video.src = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
    video.load();
    video.addEventListener(
      "canplay",
      function () {
        requestSeek(heroProgress() * video.duration);
        stage.classList.add("video-ready");
      },
      { once: true },
    );
  }
  function startBlob() {
    if (started) return;
    started = true;
    loadHeroBlob().catch(function () {
      video.addEventListener(
        "canplay",
        function () {
          requestSeek(heroProgress() * video.duration);
          stage.classList.add("video-ready");
        },
        { once: true },
      );
      video.addEventListener("error", failVideo, { once: true });
      video.src = "assets/hero-scrub.mp4";
      video.load();
    });
  }
  function initHeroOnce() {
    if (inited) return;
    inited = true;
    poster.style.backgroundImage = "url('assets/hero-poster.jpg')";
    var img = new Image();
    img.onload = startBlob;
    img.onerror = startBlob;
    img.src = "assets/hero-poster.jpg";
    setTimeout(startBlob, 4000);
  }

  var GATES = [
    "(max-width: 720px)",
    "(orientation: portrait) and (max-width: 1024px)",
    "(orientation: portrait) and (pointer: coarse)",
    "(orientation: landscape) and (pointer: coarse) and (max-height: 560px)",
    "(prefers-reduced-motion: reduce)",
  ];
  var scrubOn = false;
  function unpin() {
    bands.forEach(function (b) {
      b.op = -1;
      b.k = -1;
    });
  }
  function enableScrub() {
    if (scrubOn) return;
    scrubOn = true;
    initHeroOnce();
    addEventListener("scroll", onScroll, { passive: true });
    unpin();
    target = shown = heroProgress();
    updateCaptions(shown);
    if (!loadRaf && loadK < 1 && !loadStart)
      loadRaf = requestAnimationFrame(loadTick);
    onScroll();
    flourRun();
  }
  function disableScrub() {
    if (!scrubOn) return;
    scrubOn = false;
    removeEventListener("scroll", onScroll);
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    bands.forEach(function (b) {
      b.el.style.opacity = "";
      b.el.style.visibility = "";
      b.el.style.pointerEvents = "";
      b.el.style.removeProperty("--k");
    });
    flourRun();
  }
  function applyHeroMode() {
    if (
      GATES.some(function (q) {
        return matchMedia(q).matches;
      })
    )
      disableScrub();
    else enableScrub();
  }
  var MQLS = GATES.map(function (q) {
    return matchMedia(q);
  });
  MQLS.forEach(function (m) {
    m.addEventListener("change", function () {
      applyHeroMode();
      reduceChanged();
    });
  });
  applyHeroMode();

  /* ---------- effect 1: flour drifting in the hero ---------- */
  var cv = $("#flour"),
    cx = cv.getContext("2d"),
    parts = [],
    fRaf = null,
    fLast = 0,
    cw = 0,
    ch = 0,
    dpr = 1;
  function fSize() {
    dpr = Math.min(1.5, devicePixelRatio || 1);
    cw = cv.clientWidth;
    ch = cv.clientHeight;
    cv.width = Math.round(cw * dpr);
    cv.height = Math.round(ch * dpr);
  }
  var FR = rng(5);
  for (var i = 0; i < 46; i++)
    parts.push({
      x: FR(),
      y: FR(),
      r: 0.6 + FR() * 1.6,
      vy: 0.012 + FR() * 0.03,
      vx: (FR() - 0.5) * 0.012,
      a: 0.12 + FR() * 0.28,
      ph: FR() * 6.28,
    });
  function fTick(now) {
    var dt = Math.min(64, now - (fLast || now)) / 1000;
    fLast = now;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, cw, ch);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.y += p.vy * dt * 8;
      p.x += (p.vx + Math.sin(now / 2600 + p.ph) * 0.006) * dt * 8;
      if (p.y > 1.02) {
        p.y = -0.02;
        p.x = FR();
      }
      if (p.x < -0.02) p.x = 1.02;
      if (p.x > 1.02) p.x = -0.02;
      cx.globalAlpha = p.a;
      cx.fillStyle = "#f3ece0";
      cx.beginPath();
      cx.arc(p.x * cw, p.y * ch, p.r, 0, 6.283);
      cx.fill();
    }
    fRaf = requestAnimationFrame(fTick);
  }
  function flourRun() {
    var want = scrubOn && heroOnScreen && !document.hidden;
    if (want && fRaf === null) {
      fSize();
      fLast = 0;
      fRaf = requestAnimationFrame(fTick);
    } else if (!want && fRaf !== null) {
      cancelAnimationFrame(fRaf);
      fRaf = null;
    }
  }
  addEventListener("resize", function () {
    if (fRaf !== null) fSize();
  });
  document.addEventListener("visibilitychange", flourRun);

  /* ---------- effect 2: pizza-cutter trail drawn by scroll ---------- */
  var below = $(".below"),
    trail = $("#trail"),
    tDone = $("#trail .done"),
    tDot = $("#trail circle"),
    tLen = 1,
    tLast = -1,
    tH = 0;
  function trailSize() {
    tH = below.offsetHeight;
    trail.setAttribute("viewBox", "0 0 24 " + tH);
    trail.querySelectorAll("path").forEach(function (p) {
      p.setAttribute("d", "M12 0V" + tH);
    });
    tLen = tH;
    tDone.style.strokeDasharray = tLen;
    tLast = -1;
    trailUpdate();
  }
  var navEl = $(".nav"),
    navSolid = false;
  function navUpdate() {
    var s = scrollY > hero.offsetHeight - innerHeight * 1.02;
    if (s !== navSolid) {
      navSolid = s;
      navEl.classList.toggle("solid", s);
    }
  }
  addEventListener("scroll", navUpdate, { passive: true });
  navUpdate();
  function trailUpdate() {
    var r = below.getBoundingClientRect();
    var prog = clamp((innerHeight * 0.55 - r.top) / r.height, 0, 1);
    if (Math.abs(prog - tLast) < 0.002) return;
    tLast = prog;
    tDone.style.strokeDashoffset = (tLen * (1 - prog)).toFixed(1);
    tDot.setAttribute("cy", (tH * prog).toFixed(1));
  }
  trailSize();
  addEventListener("resize", trailSize);
  addEventListener("scroll", trailUpdate, { passive: true });
  window.addEventListener("load", trailSize);

  /* ---------- effect 3: press and hold to bake ---------- */
  var bakeWrap = $("#bakeWrap"),
    btn = $("#bake"),
    ringFg = $("#bake .fg"),
    lab = $("#bakeLabel"),
    stat = $("#bakeStatus");
  var holding = false,
    bake = 0,
    baked = false,
    bRaf = null,
    bLast = 0,
    bShown = -1;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function setBake(v) {
    if (Math.abs(v - bShown) < 0.008 && v !== 0 && v !== 1) return;
    bShown = v;
    bakeWrap.style.setProperty("--bake", v.toFixed(3));
    ringFg.style.setProperty("--ld", (1 - v).toFixed(3));
  }
  function complete() {
    baked = true;
    bake = 1;
    setBake(1);
    bakeWrap.classList.add("baked");
    lab.textContent = "Hotovo. Dobrú chuť!";
    stat.textContent = "Pizza je upečená. Informácie sú odomknuté.";
    btn.classList.remove("on");
  }
  function bTick(now) {
    var dt = Math.min(64, now - (bLast || now));
    bLast = now;
    if (!baked) {
      bake = clamp(bake + (holding ? dt / 2400 : -dt / 1700), 0, 1);
      setBake(bake);
      if (bake >= 1) {
        complete();
      }
    }
    if (!baked && (holding || bake > 0)) bRaf = requestAnimationFrame(bTick);
    else {
      bRaf = null;
      bLast = 0;
    }
  }
  function bStart() {
    if (baked) return;
    holding = true;
    btn.classList.add("on");
    if (bRaf === null) bRaf = requestAnimationFrame(bTick);
  }
  function bStop() {
    holding = false;
    btn.classList.remove("on");
  }
  btn.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    bStart();
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach(function (t) {
    btn.addEventListener(t, bStop);
  });
  btn.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });
  btn.addEventListener("keydown", function (e) {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      bStart();
    }
  });
  btn.addEventListener("keyup", function (e) {
    if (e.key === " " || e.key === "Enter") bStop();
  });
  btn.addEventListener("blur", bStop);
  function reduceChanged() {
    if (reduce.matches) {
      complete();
      btn.hidden = true;
    }
  }
  if (reduce.matches) reduceChanged();
})();
