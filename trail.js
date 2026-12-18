// Sparkle trail that follows the mouse. The ✨ button turns it off or on, and the browser remembers it.
(() => {
  const btn = document.getElementById("trail");
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) { btn.remove(); return; }   // phones and tablets have no mouse
  let on = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  try { const v = localStorage.getItem("critters.trail"); if (v) on = v === "1"; } catch { /* private mode */ }

  const cv = document.createElement("canvas"), X = cv.getContext("2d");
  cv.className = "trail"; cv.setAttribute("aria-hidden", "true"); document.body.append(cv);
  const MAX = 420, GOLD = ["#fff6d0", "#ffe08a", "#ffc24a", "#f0a040"], COOL = ["#ffffff", "#cfe0ff", "#b79cff"];
  // the twinkle shapes, as pixels around the middle: dot, small plus, four-pointed star
  const DOT = [[0, 0]], PLUS = [...DOT, [1, 0], [-1, 0], [0, 1], [0, -1]], STAR = [...PLUS, [2, 0], [-2, 0], [0, 2], [0, -2]];
  const SHAPES = [DOT, PLUS, STAR], GLOW = [11, 17, 25], pick = a => a[Math.floor(Math.random() * a.length)];
  // every colour and shape is drawn once, together with its glow, and then reused
  const art = {}, sprite = (col, big) => art[col + big] ||= (() => {
    const c = document.createElement("canvas"), g = c.getContext("2d"), R = GLOW[big], Z = 3;
    c.width = c.height = R * 2 * Z; g.scale(Z, Z); g.translate(R, R);
    const f = g.createRadialGradient(0, 0, 0, 0, 0, R);
    for (const [at, a] of [[0, "b0"], [.18, "70"], [.4, "2c"], [.7, "0c"], [1, "00"]]) f.addColorStop(at, col + a);
    g.fillStyle = f; g.fillRect(-R, -R, R * 2, R * 2);
    g.fillStyle = col; for (const [x, y] of SHAPES[big]) g.fillRect(x * 2 - 1, y * 2 - 1, 2, 2);
    g.fillStyle = "#fff"; g.fillRect(-1, -1, 2, 2);
    return c;
  })();
  let bits = [], mouse = null, head = null, raf = 0, last = 0, carry = 0;

  const size = () => { const d = devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; X.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener("resize", size); size();

  function spark(x, y, vx, vy) {
    const r = Math.random(), big = r < .12 ? 2 : r < .45 ? 1 : 0, a = Math.random() * 6.28, kick = Math.random() * 45;
    bits.push({ x: x + (Math.random() - .5) * 8, y: y + (Math.random() - .5) * 8, vx: vx * (.15 + Math.random() * .25) + Math.cos(a) * kick, vy: vy * (.15 + Math.random() * .25) + Math.sin(a) * kick - 20,
      fall: 150 + big * 45 + Math.random() * 90, sway: 10 + Math.random() * 26, age: 0, life: .5 + Math.random() * .6, big, col: pick(Math.random() < .75 ? GOLD : COOL), tw: Math.random() * 6.28 });
    if (bits.length > MAX) bits.shift();
  }
  function frame(now) {
    const real = Math.max(0, now - last) / 1000, dt = Math.min(.05, real); last = now;
    // a point glides after the mouse and drops a sparkle every few pixels of its way
    const k = 1 - Math.exp(-dt * 14), ox = head.x, oy = head.y;
    head.x += (mouse.x - ox) * k; head.y += (mouse.y - oy) * k;
    const dx = head.x - ox, dy = head.y - oy, len = Math.hypot(dx, dy), v = dt ? Math.min(1, 900 / (len / dt || 1)) / dt : 0;   // mouse speed, capped
    for (carry += len; carry >= 8; carry -= 8) { const t = Math.random(); spark(ox + dx * t, oy + dy * t, dx * v, dy * v); }
    X.clearRect(0, 0, innerWidth, innerHeight);
    X.globalCompositeOperation = "lighter";   // glows add up where sparkles are close together
    bits = bits.filter(b => (b.age += real) < b.life && b.y < innerHeight + 30);
    const air = Math.exp(-dt * 1.7);
    for (const b of bits) {
      b.vx *= air; b.vy = b.vy * air + b.fall * dt;   // air slows them, gravity pulls them down
      b.x += (b.vx + Math.sin(b.age * 4 + b.tw) * b.sway) * dt; b.y += b.vy * dt;
      const p = b.age / b.life, fade = Math.min(1, b.age * 12) * (1 - p * p * p), R = GLOW[b.big] * (1 - p * .45);
      X.globalAlpha = fade * (.78 + .22 * Math.sin(b.age * 11 + b.tw));
      X.drawImage(sprite(b.col, b.big), b.x - R, b.y - R, R * 2, R * 2);
    }
    X.globalAlpha = 1; X.globalCompositeOperation = "source-over";
    raf = bits.length || len > .05 ? requestAnimationFrame(frame) : 0;   // sleeps while nothing moves
  }
  addEventListener("pointermove", e => {
    if (!on || e.pointerType !== "mouse") return;
    mouse = { x: e.clientX, y: e.clientY };
    if (!raf) { head = head || { ...mouse }; last = performance.now(); raf = requestAnimationFrame(frame); }
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => { if (!raf) head = null; });   // coming back elsewhere starts a fresh trail

  const show = () => { btn.setAttribute("aria-pressed", on); };
  btn.onclick = () => {
    on = !on; show();
    try { localStorage.setItem("critters.trail", on ? "1" : "0"); } catch { /* ignore */ }
    if (!on) { cancelAnimationFrame(raf); raf = 0; bits = []; head = null; X.clearRect(0, 0, innerWidth, innerHeight); }
  };
  show();
})();
