// Shared brush primitives. Everything in the world is drawn locally on canvas.
export function polygon(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}

export function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}

export function line(ctx, points, color, width = 1) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
}

export function box(ctx, x, y, w, h, fill, radius = 0, stroke) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, radius);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
}

export function gradient(ctx, x, y, x2, y2, stops) {
  const g = ctx.createLinearGradient(x, y, x2, y2);
  stops.forEach(([at, color]) => g.addColorStop(at, color));
  return g;
}

export function glow(ctx, x, y, radius, color) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color); g.addColorStop(1, 'transparent');
  ellipse(ctx, x, y, radius, radius, g);
}

export function lettering(ctx, text, x, y, size = 20, color = '#fff0ce', face = 'sans-serif', weight = 'normal') {
  ctx.font = `${weight} ${size}px ${face}`; ctx.fillStyle = color; ctx.fillText(text, x, y);
}

export function seededRandom(seed = 41) {
  return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
}

let grain;
export function paintGrain(ctx) {
  if (!grain) {
    grain = document.createElement('canvas'); grain.width = 1280; grain.height = 720;
    const brush = grain.getContext('2d'); const random = seededRandom(93);
    for (let i = 0; i < 28000; i++) {
      brush.fillStyle = random() > 0.5 ? 'rgba(255,234,197,0.055)' : 'rgba(3,8,26,0.075)';
      brush.fillRect(random() * 1280, random() * 720, 1 + random() * 2, 1);
    }
  }
  ctx.drawImage(grain, 0, 0);
}
