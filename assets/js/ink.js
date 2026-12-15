// draw on the green band: the pointer leaves a pen line that dries away completely
const band = document.querySelector('.band');
const cv = band && band.querySelector('.ink_canvas');
if (cv && !matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer: fine)').matches) {
  const ctx = cv.getContext('2d');
  const LIFE = 1600; // ms from wet to gone
  const strokes = []; // segments with their birth time, redrawn each frame so nothing lingers
  let last = null;
  let raf = 0;
  const size = () => {
    const r = cv.getBoundingClientRect();
    const d = devicePixelRatio || 1;
    cv.width = Math.round(r.width * d);
    cv.height = Math.round(r.height * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = (now) => {
    while (strokes.length && now - strokes[0].t > LIFE) strokes.shift();
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = getComputedStyle(band).color;
    ctx.lineCap = 'round';
    for (const s of strokes) {
      ctx.globalAlpha = 0.55 * (1 - (now - s.t) / LIFE);
      ctx.lineWidth = s.w;
      ctx.beginPath();
      ctx.moveTo(s.x1, s.y1);
      ctx.lineTo(s.x2, s.y2);
      ctx.stroke();
    }
    // stop when dry: the canvas is fully cleared and no frame keeps running
    raf = strokes.length ? requestAnimationFrame(draw) : 0;
  };
  band.addEventListener('pointermove', (e) => {
    const r = cv.getBoundingClientRect();
    if (cv.width !== Math.round(r.width * (devicePixelRatio || 1))) size();
    const p = { x: e.clientX - r.left + (Math.random() - 0.5) * 1.2, y: e.clientY - r.top + (Math.random() - 0.5) * 1.2 };
    if (last) {
      // fast strokes run thin, slow ones pool, like a nib
      const v = Math.hypot(p.x - last.x, p.y - last.y);
      strokes.push({ x1: last.x, y1: last.y, x2: p.x, y2: p.y, w: Math.max(1.2, 4 - v / 12), t: performance.now() });
      if (!raf) raf = requestAnimationFrame(draw);
    }
    last = p;
  });
  band.addEventListener('pointerleave', () => {
    last = null;
  });
}
