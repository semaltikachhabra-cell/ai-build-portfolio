(function () {
  const { owner, tagline, projects } = window.PORTFOLIO;
  const list = [...projects].sort((a, b) => b.date.localeCompare(a.date));
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (d) => new Date(d + "T00:00:00").toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const lerpAng = (a, b, t) => a + (((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * t;
  const DPR = Math.min(devicePixelRatio || 1, 2);

  /* ================= the universe: where each planet sits and what it looks like ================= */
  const POS = [[380, 60], [-420, 170], [1500, -700], [2500, 350], [1700, 1500], [300, 2000], [-1100, 1500], [-2200, 600], [-2500, -700], [-1200, -1500], [300, -1700]];
  const SIZE = [200, 220, 150, 190, 170, 150, 210, 180, 200, 170, 190]; // sphere diameter, px
  const SPEC = [
    { type: 0, c: ["#04183a", "#0e5a8e", "#2c5f2e", "#8c7a55"], atm: "#6bb8ff", sea: .5, clouds: .85, city: .7, seed: 1.3, spin: .05, accent: "#7cc4ff" },
    { type: 2, c: ["#4a0f06", "#b3321a", "#e8643c", "#f6efe8"], atm: "#ff8a5e", seed: 4.1, spin: .04, accent: "#ff8a5e" },
    { type: 1, c: ["#1b2a4a", "#5f78a8", "#c9a67a", "#efdcbc"], atm: "#a9c0ff", ring: { in: 1.35, out: 2.25, tilt: 1.25, rot: .35, c1: "#e6d2ac", c2: "#9d8d72" }, seed: 7.7, spin: .06, accent: "#f0d9a8" },
    { type: 2, c: ["#9fc9de", "#d3ecf8", "#f7fcff", "#6aa8cc"], atm: "#c4e8ff", seed: 2.2, spin: .035, accent: "#bfe6ff" },
    { type: 4, c: ["#0d0605", "#2b1510", "#ff5a14", "#ffd27a"], atm: "#ff5a2a", seed: 9.2, spin: .03, accent: "#ff7a3d" },
    { type: 1, c: ["#241545", "#6a4aa8", "#c7a4e6", "#f3e3fa"], atm: "#b79cff", ring: { in: 1.4, out: 2.3, tilt: 1.15, rot: -.4, c1: "#d4c1ec", c2: "#8f7bb3" }, seed: 3.9, spin: .05, accent: "#cdb6ff" },
    { type: 0, c: ["#031a30", "#0f6a7a", "#2f6a2c", "#9a8a58"], atm: "#7fd4ff", sea: .42, clouds: .7, city: .35, seed: 11.4, spin: .045, accent: "#8fe0c0" },
    { type: 2, c: ["#6b3e18", "#c88a3f", "#f0c47c", "#fff0cf"], atm: "#ffcf8a", seed: 5.5, spin: .04, accent: "#ffcf8a" },
    { type: 1, c: ["#08235e", "#2a5fd0", "#7fb6ff", "#d8ebff"], atm: "#6fa8ff", seed: 13.1, spin: .07, accent: "#8fb8ff" },
    { type: 2, c: ["#1a0d36", "#58309c", "#d28cff", "#f3ddff"], atm: "#c590ff", seed: 8.6, spin: .04, accent: "#d6a6ff" },
    { type: 0, c: ["#03142e", "#0c4f86", "#38602b", "#7d7050"], atm: "#5fb0ff", sea: .55, clouds: .9, city: 1, seed: 6.2, spin: .05, accent: "#6bc0ff" }
  ];
  const specFor = (i) => {
    const s = SPEC[i % SPEC.length];
    const o = { ...s, c: s.c.map(hex), atm: hex(s.atm) };
    if (s.ring) o.ring = { ...s.ring, c1: hex(s.ring.c1), c2: hex(s.ring.c2) };
    o.sphereR = s.ring ? 0.36 : 0.8;
    if (i >= SPEC.length) o.seed += i * 1.7;
    return o;
  };
  const posFor = (i) => {
    if (i < POS.length) return POS[i];
    const a = i * 2.4, r = 2300 + (i - POS.length) * 450;
    return [Math.cos(a) * r, Math.sin(a) * r];
  };

  /* ================= intro text ================= */
  $("#owner").textContent = owner;
  $("#tagline").textContent = tagline;
  const toolSet = new Set(list.flatMap((p) => p.tools || []));
  $("#stats").innerHTML = [[list.length, "planets"], [list.filter((p) => p.status === "shipped").length, "shipped"], [toolSet.size, "tools"]]
    .map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join("");

  /* ================= planets (DOM shell + shader-rendered canvas) ================= */
  const gl = window.SpaceGL && window.SpaceGL.createPlanets();
  const bgGL = window.SpaceGL && window.SpaceGL.createBackground($("#bg"));
  const worldEl = $("#world");
  const nodes = list.map((p, i) => {
    const spec = specFor(i), [wx, wy] = posFor(i), D = SIZE[i % SIZE.length];
    const box = Math.round(D / spec.sphereR);
    const btn = document.createElement("button");
    btn.className = "planet";
    btn.style.cssText = `width:${D}px;height:${D}px;--acc:${SPEC[i % SPEC.length].accent}`;
    btn.setAttribute("aria-label", `${p.title}: fly to this planet`);
    const cv = document.createElement("canvas");
    cv.width = cv.height = Math.min(Math.round(box * DPR), 640);
    cv.style.cssText = `width:${box}px;height:${box}px;left:${(D - box) / 2}px;top:${(D - box) / 2}px`;
    btn.appendChild(cv);
    btn.insertAdjacentHTML("beforeend", `<span class="sign"><b>${esc(p.planet || p.title)}</b><i></i></span>`);
    worldEl.appendChild(btn);
    const ctx2 = cv.getContext("2d");
    if (!gl) { // fallback: flat shaded disc
      const g = ctx2.createRadialGradient(cv.width * .42, cv.height * .4, 4, cv.width / 2, cv.height / 2, cv.width * spec.sphereR);
      g.addColorStop(0, "#" + spec.c[2].map((v) => ("0" + Math.round(v * 255).toString(16)).slice(-2)).join(""));
      g.addColorStop(1, "#05060f");
      ctx2.fillStyle = g; ctx2.beginPath(); ctx2.arc(cv.width / 2, cv.height / 2, cv.width * spec.sphereR / 2 * 1.25, 0, 7); ctx2.fill();
    }
    return { btn, cv, ctx2, spec, wx, wy, D, R: D / 2, box, vis: false, accent: SPEC[i % SPEC.length].accent, ph: i };
  });

  /* ================= state ================= */
  let W = innerWidth, H = innerHeight, Z = 1;
  const S = { x: 0, y: 0 }, V = { x: 0, y: 0 }, C = { x: 0, y: 0 };
  let ang = -Math.PI / 2, flame = 0.5, mode = "free", target = -1, current = -1;
  const keys = new Set();
  const drag = { on: false, x: 0, y: 0, t0: 0, moved: 0, thrust: false };
  const parts = [];
  const statusEl = $("#status");
  const setStatus = (t) => (statusEl.textContent = t);
  const name = (i) => (list[i].planet || list[i].title).toLowerCase();
  const lp = (i) => { const n = nodes[i], a = -0.9; return { x: n.wx + Math.cos(a) * (n.R + 9), y: n.wy + Math.sin(a) * (n.R + 9), a }; };
  const toScreen = (x, y) => ({ x: (x - C.x) * Z + W / 2, y: (y - C.y) * Z + H / 2 });
  const mobile = () => W <= 820;
  const camLanded = (i) => {
    const n = nodes[i];
    return mobile() ? { x: n.wx, y: n.wy + 0.27 * H / Z } : { x: n.wx + 0.2 * W / Z, y: n.wy - 0.02 * H / Z };
  };

  /* ================= canvases ================= */
  const bgc = $("#bg"), sc = $("#stars"), sx = sc.getContext("2d"), fc = $("#fx"), fx = fc.getContext("2d"), radar = $("#radar"), rx = radar.getContext("2d");
  let stars = [];
  function resize() {
    W = innerWidth; H = innerHeight;
    Z = clamp(Math.min(W / 1000, H / 650), 0.55, 1.15);
    const bs = bgGL ? 0.55 : 0.3;
    bgc.width = Math.round(W * bs); bgc.height = Math.round(H * bs);
    sc.width = fc.width = Math.round(W * DPR); sc.height = fc.height = Math.round(H * DPR);
    const n = Math.round((W * H) / 2100);
    stars = Array.from({ length: n }, () => {
      const l = Math.random() < 0.55 ? 0 : Math.random() < 0.6 ? 1 : Math.random() < 0.75 ? 2 : 3;
      return { x: Math.random(), y: Math.random(), l, f: [0.03, 0.08, 0.18, 0.36][l], r: [0.55, 0.8, 1.1, 1.5][l] * (Math.random() < 0.04 ? 1.9 : 1), ph: rand(0, 6.28), sp: rand(0.5, 2.4), h: Math.random() < 0.18 ? 28 : Math.random() < 0.5 ? 210 : 235, s: Math.random() < 0.05 };
    });
  }
  addEventListener("resize", resize);
  resize();
  C.x = 0; C.y = -0.1 * H / Z;

  /* ================= panel ================= */
  const panel = $("#panel");
  const sec = (l, t, d) => (t ? `<div class="sec" style="--d:${d}"><h3>${l}</h3><p>${esc(t)}</p></div>` : "");
  function fillPanel(i) {
    const p = list[i], n = nodes[i];
    panel.style.setProperty("--acc", n.accent);
    const links = (p.links || []).map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
    panel.innerHTML =
      `<div class="p-top" style="--d:0"><span>planet <b>${esc(p.planet || p.title)}</b> · ${String(i + 1).padStart(2, "0")}/${String(list.length).padStart(2, "0")}</span><button class="p-close" aria-label="Take off">×</button></div>
       <h2 style="--d:1">${esc(p.title)}</h2>
       <p class="brief" style="--d:2">${esc(p.brief)}</p>
       <div class="p-top" style="--d:2;margin-bottom:16px"><span>${esc(p.status)} · ${esc(p.type)} · ${fmt(p.date)}</span></div>
       ${sec("The mission", p.problem, 3)}${sec("What I built", p.summary, 4)}${(p.extras || []).map((x) => sec(x.label, x.text, 5)).join("")}${sec("AI's part", p.howAIHelped, 5)}${sec("Log entry", p.learned, 6)}
       <div class="tools" style="--d:7">${(p.tools || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
       ${links ? `<div class="links" style="--d:8">${links}</div>` : ""}
       <p class="p-foot" style="--d:9">esc or × to take off</p>`;
    panel.scrollTop = 0;
  }

  /* ================= flight control ================= */
  function flyTo(i) {
    if (current >= 0) closePanel();
    closeMenu();
    mode = "auto"; target = i;
    $("#intro").dataset.gone = "1";
    setStatus("flying to " + name(i));
  }
  function land(i) {
    mode = "landed"; current = i; target = -1;
    V.x = V.y = 0;
    nodes[i].btn.classList.add("active");
    setStatus("landed on " + name(i));
    fillPanel(i);
    const cl = camLanded(i);
    const n = nodes[i];
    const px = (n.wx - cl.x) * Z + W / 2, py = (n.wy - cl.y) * Z + H / 2;
    panel.setAttribute("aria-hidden", "false");
    panel.classList.remove("open");
    requestAnimationFrame(() => {
      const r = panel.getBoundingClientRect();
      panel.style.setProperty("--ox", px - r.left + "px");
      panel.style.setProperty("--oy", py - r.top + "px");
      requestAnimationFrame(() => panel.classList.add("open"));
    });
    burst(lp(i).x, lp(i).y, 28);
  }
  function closePanel() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    if (current >= 0) nodes[current].btn.classList.remove("active");
  }
  function takeOff() {
    if (mode !== "landed") return;
    closePanel();
    burst(S.x, S.y, 20);
    current = -1; mode = "free";
    setStatus("cruising");
  }
  function burst(x, y, n) {
    if (reduce) return;
    for (let k = 0; k < n; k++) parts.push({ x, y, vx: rand(-90, 90), vy: rand(-90, 90), life: 1, r: rand(2, 5), w: 1.2 });
  }
  nodes.forEach((n, i) => n.btn.addEventListener("click", () => {
    if (drag.moved > 8) return;
    if (current === i && mode === "landed") takeOff(); else flyTo(i);
  }));
  panel.addEventListener("click", (e) => { if (e.target.closest(".p-close")) takeOff(); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeMenu(); takeOff(); }
    const k = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k)) {
      if (e.target.closest && e.target.closest("button, a")) { if (k.startsWith("arrow") === false) return; }
      keys.add(k); breakAuto(); e.preventDefault();
    }
  });
  addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  function breakAuto() {
    if (mode === "landed") takeOff();
    else if (mode === "auto") { mode = "free"; target = -1; setStatus("cruising"); }
  }

  /* pointer: hold + drag to fly */
  const isUI = (t) => t.closest && t.closest("#panel, #dest, #navBtn, .planet, #radar");
  addEventListener("pointerdown", (e) => {
    if (isUI(e.target)) { drag.moved = 0; return; }
    drag.on = true; drag.x = e.clientX; drag.y = e.clientY; drag.t0 = performance.now(); drag.moved = 0; drag.thrust = false;
  });
  addEventListener("pointermove", (e) => {
    if (!drag.on) return;
    drag.moved += Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y);
    drag.x = e.clientX; drag.y = e.clientY;
    if (!drag.thrust && (drag.moved > 8 || performance.now() - drag.t0 > 140)) { drag.thrust = true; breakAuto(); }
  });
  const endDrag = () => { drag.on = false; drag.thrust = false; };
  addEventListener("pointerup", endDrag); addEventListener("pointercancel", endDrag);
  addEventListener("pointerdown", (e) => { if (isUI(e.target)) drag.moved = 0; }, true);
  addEventListener("wheel", (e) => {
    if (e.target.closest && e.target.closest("#panel, #dest")) return;
    e.preventDefault();
    breakAuto();
    V.x = clamp(V.x + e.deltaX * 1.1, -1100, 1100);
    V.y = clamp(V.y + e.deltaY * 1.1, -1100, 1100);
  }, { passive: false });

  /* destinations menu */
  const dest = $("#dest"), navBtn = $("#navBtn");
  dest.innerHTML = list.map((p, i) => `<li><button data-i="${i}">${esc(p.planet || p.title)}<span></span></button></li>`).join("");
  const distLabels = [...dest.querySelectorAll("button span")];
  function closeMenu() { dest.hidden = true; navBtn.setAttribute("aria-expanded", "false"); }
  navBtn.addEventListener("click", () => { dest.hidden = !dest.hidden; navBtn.setAttribute("aria-expanded", String(!dest.hidden)); });
  dest.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) flyTo(+b.dataset.i); });

  /* radar: click a dot to fly there */
  const RR = 3300;
  radar.addEventListener("click", (e) => {
    const r = radar.getBoundingClientRect(), k = r.width / 2;
    const mx = e.clientX - r.left - k, my = e.clientY - r.top - k;
    let best = -1, bd = 14;
    nodes.forEach((n, i) => { const d = Math.hypot((n.wx - S.x) / RR * k - mx, (n.wy - S.y) / RR * k - my); if (d < bd) { bd = d; best = i; } });
    if (best >= 0) flyTo(best);
  });

  /* ================= main loop ================= */
  let last = performance.now(), t0 = last, frameN = 0, hudT = 0, introDone = false;
  const rocket = $("#rocket"), tele = $("#telemetry"), introEl = $("#intro");
  const PLANETS_PER_FRAME = 3;

  function frame(now) {
    const dt = clamp((now - last) / 1000, 0, 0.05); last = now; frameN++;
    const t = Math.max((now - t0) / 1000, 0);

    /* ---- input -> thrust ---- */
    let Tx = 0, Ty = 0;
    if (keys.size) {
      Tx = (keys.has("arrowright") || keys.has("d") ? 1 : 0) - (keys.has("arrowleft") || keys.has("a") ? 1 : 0);
      Ty = (keys.has("arrowdown") || keys.has("s") ? 1 : 0) - (keys.has("arrowup") || keys.has("w") ? 1 : 0);
      const m = Math.hypot(Tx, Ty) || 1; Tx /= m; Ty /= m;
    } else if (drag.on && drag.thrust) {
      const sp = toScreen(S.x, S.y);
      const dx = drag.x - sp.x, dy = drag.y - sp.y, l = Math.hypot(dx, dy);
      if (l > 14) { const k = Math.min(l / (0.3 * Math.min(W, H)), 1); Tx = (dx / l) * k; Ty = (dy / l) * k; }
    }

    /* ---- ship ---- */
    if (mode === "free") {
      V.x += Tx * 1800 * dt; V.y += Ty * 1800 * dt;
      const dr = Math.exp(-2 * dt); V.x *= dr; V.y *= dr;
      const sp = Math.hypot(V.x, V.y); if (sp > 1100) { V.x *= 1100 / sp; V.y *= 1100 / sp; }
      S.x += V.x * dt; S.y += V.y * dt;
      for (const a of ["x", "y"]) { if (Math.abs(S[a]) > 4300) V[a] -= Math.sign(S[a]) * 2200 * dt; }
    } else if (mode === "auto") {
      const p = lp(target), dx = p.x - S.x, dy = p.y - S.y, d = Math.hypot(dx, dy);
      if (reduce || d < 12) { S.x = p.x; S.y = p.y; land(target); }
      else {
        const want = Math.min(1500, d * 3 + 70), k = 1 - Math.exp(-dt * 3.2);
        V.x += ((dx / d) * want - V.x) * k; V.y += ((dy / d) * want - V.y) * k;
        S.x += V.x * dt; S.y += V.y * dt;
      }
    } else if (mode === "landed") {
      const p = lp(current); S.x = p.x; S.y = p.y;
    }
    const speed = Math.hypot(V.x, V.y);
    if (mode === "landed") ang = lerpAng(ang, lp(current).a, 1 - Math.exp(-dt * 6));
    else if (speed > 30) ang = lerpAng(ang, Math.atan2(V.y, V.x), 1 - Math.exp(-dt * 8));
    else if (Tx || Ty) ang = lerpAng(ang, Math.atan2(Ty, Tx), 1 - Math.exp(-dt * 6));
    const wantFlame = mode === "landed" ? 0.05 : 0.4 + Math.min(speed / 420, 1.5) + (Tx || Ty ? 0.35 : 0);
    flame += (wantFlame - flame) * (1 - Math.exp(-dt * 10));

    /* ---- camera ---- */
    let ctx_ = mode === "landed" ? camLanded(current) : { x: S.x + V.x * 0.12, y: S.y + V.y * 0.12 - 0.1 * H / Z };
    const ck = 1 - Math.exp(-dt * (mode === "landed" ? 3 : 5));
    C.x += (ctx_.x - C.x) * ck; C.y += (ctx_.y - C.y) * ck;

    /* ---- background ---- */
    if (bgGL) bgGL.render(C.x, C.y, t);

    /* ---- stars (parallax layers, twinkle, warp streaks) ---- */
    sx.clearRect(0, 0, sc.width, sc.height);
    const warp = reduce ? 0 : Math.min(speed, 1200);
    for (const s of stars) {
      const px = (((s.x * W - C.x * s.f * Z) % W) + W) % W, py = (((s.y * H - C.y * s.f * Z) % H) + H) % H;
      const a = clamp((0.5 + 0.5 * Math.sin(t * s.sp + s.ph)) * (0.4 + s.l * 0.2) + 0.25, 0, 1);
      const col = `hsla(${s.h},80%,${82 + s.l * 3}%,${reduce ? 0.85 : a})`;
      sx.fillStyle = col; sx.strokeStyle = col;
      if (warp > 220 && s.l > 0) {
        sx.lineWidth = s.r * DPR;
        const k = (warp / 1200) * s.f * 0.22 * Z;
        sx.beginPath(); sx.moveTo(px * DPR, py * DPR); sx.lineTo((px + V.x * k) * DPR, (py + V.y * k) * DPR); sx.stroke();
      } else {
        sx.beginPath(); sx.arc(px * DPR, py * DPR, s.r * DPR, 0, 6.283); sx.fill();
        if (s.s) { // diffraction spikes on a few bright stars
          sx.lineWidth = 0.6 * DPR; sx.globalAlpha = a * 0.7;
          sx.beginPath(); sx.moveTo((px - 7) * DPR, py * DPR); sx.lineTo((px + 7) * DPR, py * DPR); sx.moveTo(px * DPR, (py - 7) * DPR); sx.lineTo(px * DPR, (py + 7) * DPR); sx.stroke();
          sx.globalAlpha = 1;
        }
      }
    }

    /* ---- planets ---- */
    let drawn = 0;
    nodes.forEach((n, i) => {
      const p = toScreen(n.wx, n.wy), rad = n.box * Z * 0.5 + 60;
      const vis = p.x > -rad && p.x < W + rad && p.y > -rad - 60 && p.y < H + rad;
      if (vis !== n.vis) { n.vis = vis; n.btn.style.visibility = vis ? "visible" : "hidden"; }
      if (!vis) return;
      n.btn.style.transform = `translate3d(${p.x - n.R}px,${p.y - n.R}px,0) scale(${Z})`;
      if (gl && (frameN + i) % 2 === 0 && drawn < PLANETS_PER_FRAME + 2) { gl.draw(n.spec, n.cv.width, t, n.ctx2); drawn++; }
    });

    /* ---- rocket ---- */
    const rs = toScreen(S.x, S.y);
    rocket.style.transform = `translate(${rs.x}px,${rs.y}px) rotate(${ang + Math.PI / 2}rad)`;
    rocket.style.setProperty("--f", flame.toFixed(2));

    /* ---- exhaust ---- */
    fx.clearRect(0, 0, fc.width, fc.height);
    if (!reduce && mode !== "landed" && (speed > 40 || Tx || Ty)) {
      const bx = S.x - Math.cos(ang) * 24, by = S.y - Math.sin(ang) * 24;
      for (let k = 0; k < 3; k++) parts.push({ x: bx + rand(-2, 2), y: by + rand(-2, 2), vx: -Math.cos(ang) * rand(30, 110) + V.x * 0.08 + rand(-14, 14), vy: -Math.sin(ang) * rand(30, 110) + V.y * 0.08 + rand(-14, 14), life: 1, r: rand(2.2, 4.4), w: 0 });
    }
    fx.globalCompositeOperation = "lighter";
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i];
      q.x += q.vx * dt; q.y += q.vy * dt; q.life -= dt * (q.w ? 1.1 : 1.5);
      if (q.life <= 0) { parts.splice(i, 1); continue; }
      const s2 = toScreen(q.x, q.y);
      const hot = q.life > 0.62;
      const g = fx.createRadialGradient(s2.x * DPR, s2.y * DPR, 0, s2.x * DPR, s2.y * DPR, q.r * 2.6 * q.life * DPR + 0.1);
      g.addColorStop(0, hot ? `rgba(210,235,255,${q.life * 0.8})` : `rgba(255,170,70,${q.life * 0.7})`);
      g.addColorStop(1, "rgba(255,120,40,0)");
      fx.fillStyle = g;
      fx.beginPath(); fx.arc(s2.x * DPR, s2.y * DPR, q.r * 2.6 * q.life * DPR + 0.1, 0, 6.283); fx.fill();
    }
    fx.globalCompositeOperation = "source-over";

    /* ---- intro fades as you leave the start ---- */
    const away = Math.hypot(S.x, S.y);
    introEl.style.opacity = clamp(1 - away / 380, 0, 1);

    /* ---- HUD + radar (10 fps) ---- */
    hudT += dt;
    if (hudT > 0.1) {
      hudT = 0;
      let near = 0, nd = 1e9;
      nodes.forEach((n, i) => { const d = Math.hypot(n.wx - S.x, n.wy - S.y); if (d < nd) { nd = d; near = i; } });
      tele.textContent = `X ${String(Math.round(S.x)).padStart(5, " ")}   Y ${String(Math.round(S.y)).padStart(5, " ")}\nVEL ${String(Math.round(speed)).padStart(4, " ")}   NEAREST ${name(near)} · ${(nd / 100).toFixed(1)} Mkm`;
      if (!dest.hidden) nodes.forEach((n, i) => (distLabels[i].textContent = (Math.hypot(n.wx - S.x, n.wy - S.y) / 100).toFixed(1) + " Mkm"));
      drawRadar(near);
    }
    requestAnimationFrame(frame);
  }

  function drawRadar(near) {
    const k = radar.width / 2;
    rx.clearRect(0, 0, radar.width, radar.height);
    rx.strokeStyle = "rgba(160,185,255,.16)"; rx.lineWidth = 1;
    [0.33, 0.66, 1].forEach((f) => { rx.beginPath(); rx.arc(k, k, (k - 3) * f, 0, 6.283); rx.stroke(); });
    rx.beginPath(); rx.moveTo(k, 3); rx.lineTo(k, radar.height - 3); rx.moveTo(3, k); rx.lineTo(radar.width - 3, k); rx.stroke();
    nodes.forEach((n, i) => {
      const dx = (n.wx - S.x) / RR * (k - 3), dy = (n.wy - S.y) / RR * (k - 3);
      const d = Math.hypot(dx, dy), s = d > k - 6 ? (k - 6) / d : 1;
      rx.fillStyle = n.accent; rx.globalAlpha = d > k - 6 ? 0.35 : 1;
      rx.beginPath(); rx.arc(k + dx * s, k + dy * s, i === near ? 4 : 3, 0, 6.283); rx.fill();
      if (i === current) { rx.strokeStyle = n.accent; rx.beginPath(); rx.arc(k + dx * s, k + dy * s, 7, 0, 6.283); rx.stroke(); }
    });
    rx.globalAlpha = 1;
    rx.save(); rx.translate(k, k); rx.rotate(ang + Math.PI / 2);
    rx.fillStyle = "#fff"; rx.beginPath(); rx.moveTo(0, -6); rx.lineTo(4, 5); rx.lineTo(-4, 5); rx.closePath(); rx.fill(); rx.restore();
  }

  /* deep link: index.html#franchise-compass opens that planet directly */
  const startIdx = list.findIndex((p) => p.id === decodeURIComponent(location.hash.slice(1)));
  if (startIdx >= 0) {
    const p0 = lp(startIdx), cl0 = camLanded(startIdx);
    S.x = p0.x; S.y = p0.y; ang = p0.a; C.x = cl0.x; C.y = cl0.y;
    $("#intro").style.display = "none";
    setTimeout(() => land(startIdx), 300);
  }

  requestAnimationFrame(frame);
})();
