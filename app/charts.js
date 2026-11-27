// NusaStat charts — small canvas chart helpers, no library.
// Every chart is drawn from the data in data.js, with axes, labels and values.

const PALETTE = ["#0c4a42", "#c98a12", "#2563a8", "#1e7a4c", "#7a4a9e", "#b3372e", "#4a7a8c", "#8c6d1f", "#5b8c5a", "#96425a"];
const GRID = "#e3e9e6";
const AXIS = "#8a9a95";

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 640;
  canvas.width = Math.round(widthCss * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = heightCss + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  return { ctx, width: widthCss, height: heightCss };
}

function niceMax(value) {
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const n = value / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function drawAxes(ctx, x0, y0, x1, y1, yTicks, yFormat) {
  ctx.strokeStyle = GRID;
  ctx.fillStyle = AXIS;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 1;
  for (const tick of yTicks) {
    const y = y0 - (tick / yTicks[yTicks.length - 1]) * (y0 - y1);
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    ctx.fillText(yFormat(tick), x0 - 8, y);
  }
  ctx.strokeStyle = "#c3cec9";
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y0);
  ctx.stroke();
}

// Vertical bar chart with value labels. labels: string[], values: number[].
export function drawBarChart(canvas, labels, values, options) {
  const { height = 260, format = (v) => String(v), color = PALETTE[0], title = "" } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const padL = 52, padR = 10, padT = title ? 26 : 10, padB = 28;
  const plotW = width - padL - padR;
  const plotH = h - padT - padB;
  const max = niceMax(Math.max(...values) * 1.08);
  const yTicks = [0, max / 2, max];
  if (title) {
    ctx.fillStyle = "#14201e";
    ctx.font = "600 13px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(title, padL, 4);
    ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  }
  drawAxes(ctx, padL, padT + plotH, width - padR, padT, yTicks, format);
  const slot = plotW / values.length;
  const barW = Math.min(46, slot * 0.62);
  values.forEach((value, i) => {
    const barH = (value / max) * plotH;
    const x = padL + slot * i + (slot - barW) / 2;
    const y = padT + plotH - barH;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, barW, barH);
    ctx.fillStyle = "#14201e";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(format(value), x + barW / 2, y - 4);
    ctx.fillStyle = AXIS;
    ctx.textBaseline = "top";
    ctx.fillText(labels[i], x + barW / 2, padT + plotH + 6);
  });
}

// Line chart with points. values may be negative; zero line is drawn.
export function drawLineChart(canvas, labels, values, options) {
  const { height = 260, format = (v) => String(v), color = PALETTE[1], title = "" } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const padL = 52, padR = 14, padT = title ? 26 : 10, padB = 28;
  const plotW = width - padL - padR;
  const plotH = h - padT - padB;
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = (max - min) || 1;
  const top = niceMax(max * 1.05);
  const bottom = min < 0 ? -niceMax(Math.abs(min) * 1.05) : 0;
  const range = top - bottom;
  const yFor = (v) => padT + plotH - ((v - bottom) / range) * plotH;
  const xFor = (i) => padL + (i / (values.length - 1)) * plotW;
  const ticks = [bottom, (top + bottom) / 2, top];
  if (title) {
    ctx.fillStyle = "#14201e";
    ctx.font = "600 13px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(title, padL, 4);
    ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  }
  drawAxes(ctx, padL, padT + plotH, width - padR, padT, ticks, format);
  if (min < 0) {
    ctx.strokeStyle = "#c3cec9";
    ctx.beginPath();
    ctx.moveTo(padL, yFor(0));
    ctx.lineTo(width - padR, yFor(0));
    ctx.stroke();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(xFor(i), yFor(v));
    else ctx.lineTo(xFor(i), yFor(v));
  });
  ctx.stroke();
  values.forEach((v, i) => {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(xFor(i), yFor(v), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#14201e";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.fillText(format(v), xFor(i), yFor(v) - 8);
  });
  ctx.fillStyle = AXIS;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  labels.forEach((label, i) => ctx.fillText(label, xFor(i), padT + plotH + 6));
}

// Donut chart with a legend list. items: [{label, value}].
export function drawDonutChart(canvas, items, options) {
  const { height = 260, title = "" } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const cx = 110;
  const cy = h / 2;
  const radius = Math.min(92, h / 2 - 14);
  const inner = radius * 0.58;
  const total = items.reduce((sum, item) => sum + item.value, 0);
  let angle = -Math.PI / 2;
  if (title) {
    ctx.fillStyle = "#14201e";
    ctx.font = "600 13px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(title, 8, 4);
  }
  items.forEach((item, i) => {
    const sweep = (item.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, angle, angle + sweep);
    ctx.closePath();
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.fillStyle = "#ffffff";
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#14201e";
  ctx.font = "800 15px 'Segoe UI', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("100%", cx, cy - 8);
  ctx.font = "12px 'Segoe UI', system-ui, sans-serif";
  ctx.fillStyle = AXIS;
  ctx.fillText("of GDP", cx, cy + 10);
  // Legend to the right of the donut.
  const lx = cx + radius + 22;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  const rowH = Math.min(24, (h - 20) / items.length);
  items.forEach((item, i) => {
    const y = 14 + rowH * i + rowH / 2;
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(lx, y - 6, 12, 12);
    ctx.fillStyle = "#14201e";
    ctx.fillText(item.label + " — " + item.value.toFixed(1) + "%", lx + 18, y);
  });
}

// Horizontal bars for age structure. items: [{label, value}].
export function drawHorizontalBars(canvas, items, options) {
  const { height = 240, format = (v) => v.toFixed(1) + "%", title = "" } = options || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const padL = 110, padR = 56, padT = title ? 26 : 8, padB = 8;
  const plotW = width - padL - padR;
  const max = niceMax(Math.max(...items.map((item) => item.value)) * 1.1);
  const rowH = (h - padT - padB) / items.length;
  if (title) {
    ctx.fillStyle = "#14201e";
    ctx.font = "600 13px 'Segoe UI', system-ui, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(title, padL, 4);
  }
  items.forEach((item, i) => {
    const y = padT + rowH * i + rowH * 0.18;
    const barH = rowH * 0.6;
    const barW = (item.value / max) * plotW;
    ctx.fillStyle = "#14201e";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillText(item.label, padL - 10, y + barH / 2);
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fillRect(padL, y, barW, barH);
    ctx.fillStyle = "#14201e";
    ctx.textAlign = "left";
    ctx.fillText(format(item.value), padL + barW + 8, y + barH / 2);
  });
}
