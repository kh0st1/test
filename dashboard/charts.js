/*
 * charts.js — Gotong care-operations dashboard charts
 *
 * Plain ES module. Every export returns a STRING (SVG, or HTML where stated).
 * No DOM access, no libraries, no canvas, no Math.random — output is deterministic.
 *
 * SCOPING: colours resolve from CSS custom properties defined on `.viz-root`.
 * Insert the returned markup inside that subtree. Fallbacks are the light-theme
 * values, so a mis-scope degrades to readable rather than to black.
 *
 * MOTION: nothing animates. `opts.className` is the only hook; any transition
 * belongs in a rule the page can disable under `prefers-reduced-motion`.
 *
 * CSS hooks used from styles.css: .gw-meta .is-stale .num .muted .tableview
 * NOTE: styles.css sets `.chart-card svg { width:100%; height:auto }`. Fixed-size
 * SVGs therefore carry their size as an INLINE style (which wins) as well as
 * width/height attributes, or they would be stretched inside a chart card.
 * The class names .line/.area/.dot/.grid/.axis are deliberately avoided: styles.css
 * declares stroke-width on those and would overwrite the ring geometry.
 */

/* ---------- design tokens ---------- */
const C = {
  sec: 'var(--text-secondary, #666666)',
  s1:   'var(--series-1, #257de0)',
  band: 'var(--band, #cce3fd)',
  axis: 'var(--axis, #c2c2c2)',
  grid: 'var(--grid, #e7e7e7)',
  surf: 'var(--surface-1, #ffffff)',
  txt1: 'var(--text-primary, #191919)',
  txt2: 'var(--text-secondary, #666666)'
  // --st-good / --st-warning / --st-critical are deliberately NOT used here.
  // Battery level is magnitude, not alarm state; red and the word "Critical"
  // stay with the severity column so one red means one thing (#23, #24).
};

/* ---------- helpers ---------- */
function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function fmt(v, dp = 1) {
  return Number.isFinite(v) ? String(Number(v.toFixed(dp))) : '\u2014';
}
function cls(base, extra) { return esc(extra ? base + ' ' + extra : base); }
/** null/undefined/'' are absent, not zero — coercing them to 0 invents a reading. */
function toNum(v) { return v == null || v === '' ? NaN : Number(v); }
/** Keep index alignment so day numbers stay honest; a missing reading stays missing. */
function clean(series) {
  return (Array.isArray(series) ? series : [])
    .map((v, i) => ({ i, v: toNum(v) }))
    .filter(p => Number.isFinite(p.v));
}
function median(a) {
  if (!a.length) return NaN;
  const b = a.slice().sort((x, y) => x - y), m = b.length >> 1;
  return b.length % 2 ? b[m] : (b[m - 1] + b[m]) / 2;
}
function mkY(lo, hi, top, bottom) {
  const rng = (hi - lo) || 1;
  return v => bottom - ((v - lo) / rng) * (bottom - top);
}
/** Two or three round values inside [lo,hi], for hairline reference lines. */
function refLevels(lo, hi) {
  const raw = (hi - lo) / 2.5;
  if (!(raw > 0)) return [];
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 5, 10].map(m => m * mag).find(v => v >= raw) || 10 * mag;
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9 && out.length < 3; v += step) {
    out.push(Math.round(v * 1000) / 1000);
  }
  return out;
}
/** Contiguous runs, so a gap in the feed shows as a gap, not a straight line. */
function linePath(pts, X, Y) {
  const runs = []; let cur = [];
  for (const p of pts) {
    if (cur.length && p.i !== cur[cur.length - 1].i + 1) { runs.push(cur); cur = []; }
    cur.push(p);
  }
  if (cur.length) runs.push(cur);
  return runs.map(run => {
    const seg = run.map((p, k) => `${k ? 'L' : 'M'}${X(p.i).toFixed(2)},${Y(p.v).toFixed(2)}`).join('');
    // A lone reading needs a hair of length to render under a round cap.
    return run.length === 1 ? seg + `L${(X(run[0].i) + 0.01).toFixed(2)},${Y(run[0].v).toFixed(2)}` : seg;
  }).join('');
}
/**
 * A dot whose diameter is `dPx` DEVICE pixels whatever the viewBox scaling:
 * a hair-length round-capped stroke with non-scaling-stroke. Immune to the
 * horizontal stretch that would turn a <circle> into an ellipse.
 */
function pxDot(x, y, dPx, fill) {
  return `<path d="M${x.toFixed(2)},${y.toFixed(2)}L${(x + 0.01).toFixed(2)},${y.toFixed(2)}" fill="none"`
    + ` stroke="${fill}" stroke-width="${dPx}" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
}
/** Honest empty state — never an empty plot that reads as zero. */
function emptyBox(w, h, msg, extraClass) {
  return `<svg class="${cls('gw-chart gw-chart-empty', extraClass)}" viewBox="0 0 ${w} ${h}"`
    + ` style="width:100%;height:auto;display:block" role="img" aria-label="${esc(msg)}">`
    + `<text x="${(w / 2).toFixed(1)}" y="${(h / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11"`
    + ` font-family="system-ui, sans-serif" fill="${C.txt2}">${esc(msg)}</text></svg>`;
}

/* ================= 1. baselineSpark ================= */
/**
 * 28 days against this resident's own normal range.
 * Fixed 46px height via preserveAspectRatio="none"; this chart carries NO visible
 * text, so the only stretched things are axis-aligned rects (still correct),
 * non-scaling strokes (exact weights) and pxDot circles (exact diameters).
 * Hit circles stretch with the point spacing, so they never collide.
 */
export function baselineSpark(metric, opts = {}) {
  const m = metric || {};
  const W = 240, H = Number(opts.height) > 0 ? Number(opts.height) : 46, px = 4, py = 7;
  const name = m.name == null ? 'Metric' : String(m.name);
  const unit = m.unit == null ? '' : String(m.unit);
  const u = unit ? ' ' + unit : '';
  const pts = clean(m.series);
  if (!pts.length) return emptyBox(380, H, `${name}: no readings yet`, opts.className);

  const vals = pts.map(p => p.v);
  const med = Number.isFinite(Number(m.median)) ? Number(m.median) : median(vals);
  const madRaw = Number.isFinite(Number(m.mad)) ? Math.abs(Number(m.mad)) : median(vals.map(v => Math.abs(v - med)));
  const mad = Number.isFinite(madRaw) ? madRaw : 0;
  const half = 2 * mad;                       // never divided by — a 0 band is drawn as none
  const bLo = med - half, bHi = med + half;
  const cur = Number.isFinite(Number(m.current)) ? Number(m.current) : vals[vals.length - 1];

  const lo0 = Math.min.apply(null, vals.concat([bLo, cur]));
  const hi0 = Math.max.apply(null, vals.concat([bHi, cur]));
  const span = (hi0 - lo0) || Math.max(Math.abs(hi0), 1);
  const Y = mkY(lo0 - span * 0.14, hi0 + span * 0.14, py, H - py);
  const n = Math.max((Array.isArray(m.series) ? m.series.length : 0), 1);
  const X = i => n === 1 ? W / 2 : px + i * (W - 2 * px) / (n - 1);

  const last = pts[pts.length - 1];
  const where = half > 0 ? (cur > bHi ? 'above' : cur < bLo ? 'below' : 'inside') : 'inside';
  const worse = half > 0 && ((m.worseDirection === 'up' && where === 'above') ||
                             (m.worseDirection === 'down' && where === 'below'));
  const rangeWords = half > 0
    ? `${where === 'inside' ? 'inside' : where} the usual range of ${fmt(bLo)} to ${fmt(bHi)}${u}`
    : `against the usual value of ${fmt(med)}${u}, which has not varied`;
  const aria = `${esc(name)}: now ${fmt(cur)}${esc(u)}, ${esc(rangeWords)}`
    + (worse ? ', the direction that signals decline for this measure' : '')
    + `. Shown over the last ${n} days.`;

  const outside = v => half > 0 && (v > bHi || v < bLo);
  const hits = pts.map(p =>
    `<circle cx="${X(p.i).toFixed(2)}" cy="${Y(p.v).toFixed(2)}" r="3.5" fill="transparent">`
    + `<title>${esc(`Day ${p.i + 1}: ${fmt(p.v)}${u}${outside(p.v) ? ' \u00b7 outside usual range' : ''}`)}</title>`
    + `</circle>`).join('');

  return `<svg class="${cls('gw-chart gw-spark', opts.className)}" viewBox="0 0 ${W} ${H}"`
    + ` preserveAspectRatio="none" style="width:100%;height:${H}px;display:block;overflow:visible"`
    + ` role="img" aria-label="${aria}">`
    + (half > 0
        ? `<rect x="${px}" y="${Y(bHi).toFixed(2)}" width="${W - 2 * px}"`
          + ` height="${Math.max(0.6, Y(bLo) - Y(bHi)).toFixed(2)}" fill="${C.band}" opacity="0.6"/>`
        : '')
    + `<line x1="${px}" x2="${W - px}" y1="${Y(med).toFixed(2)}" y2="${Y(med).toFixed(2)}"`
    + ` stroke="${C.axis}" stroke-width="0.6" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/>`
    + `<path d="${linePath(pts, X, Y)}" fill="none" stroke="${C.s1}" stroke-width="2"`
    + ` stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`
    + pxDot(X(last.i), Y(last.v), 9, C.surf)   // 2px ring, so the dot leaves the line
    + pxDot(X(last.i), Y(last.v), 5, C.s1)
    + hits
    + `</svg>`;
}

/* ================= 2. declineIndexChart ================= */
/**
 * 90-day composite, higher = worse. Scales UNIFORMLY (viewBox 1100x96,
 * width:100%;height:auto): it carries visible text, and SVG text cannot opt out
 * of a non-uniform stretch — a nested <svg> does not escape an ancestor
 * transform either. ~96px tall across the layout's 836-1436px content range.
 *
 * The y domain follows the DATA with padding, not a fixed 0-100: a 21-point move
 * on a pinned 0-100 scale is ~16px of travel, lost in the line's own noise. Two
 * or three hairline reference lines carry the scale, and the endpoints are
 * printed on the chart face, so the picture says what the aria-label says.
 *
 * `opts.higherIsWorse` REVERSES THE AXIS — it does not transform the data. The
 * line then falls as the condition worsens, matching the page's arrow (down =
 * worse) and the triage sparkline. Scores, hover titles and the table view keep
 * reporting the real stored decline index, and the reference labels print in
 * reversed order (60 below 40), so the flip is visible rather than silent.
 * Direction is always worded as the CONDITION ("worsening" / "improving"),
 * never as the line or the number ("rising" / "falling"), so the words cannot
 * contradict either the geometry or the printed scores whichever way it runs.
 */
export function declineIndexChart(series, opts = {}) {
  const W = 1100, H = Number(opts.height) > 0 ? Number(opts.height) : 96;
  const px = 8, pyTop = 26, pyBot = 12;   // top band reserved for the two labels
  const pts = clean(series);
  const label = opts.label == null ? 'Decline index' : String(opts.label);
  if (!pts.length) return emptyBox(W, H, `${label}: no readings yet`, opts.className);

  const n = Math.max((Array.isArray(series) ? series.length : 0), 1);
  const recent = Math.min(Number(opts.recentDays) > 0 ? Number(opts.recentDays) : 30, n);
  const vals = pts.map(p => p.v);
  const lo0 = Math.min.apply(null, vals), hi0 = Math.max.apply(null, vals);
  const grow = ((hi0 - lo0) || 2) * 0.3;
  const dLo = Math.max(0, lo0 - grow), dHi = Math.min(100, Math.max(hi0 + grow, dLo + 1));
  const flip = !!opts.higherIsWorse;        // reverse the axis, never the data
  const Y = flip ? mkY(dHi, dLo, pyTop, H - pyBot) : mkY(dLo, dHi, pyTop, H - pyBot);
  const X = i => n === 1 ? W / 2 : px + i * (W - 2 * px) / (n - 1);
  const xCut = X(Math.max(n - recent, 0));

  const ninth = Math.max(1, Math.round(vals.length / 9));
  const head = median(vals.slice(0, ninth)), tail = median(vals.slice(-ninth));
  const rVals = pts.filter(p => p.i >= n - recent).map(p => p.v);
  const third = Math.max(1, Math.round(rVals.length / 3));
  // A higher decline index is a worse condition, whichever way the axis runs.
  const dir = (a, b) => !Number.isFinite(a) || !Number.isFinite(b) || Math.abs(b - a) < 3
    ? 'broadly steady' : (b > a ? 'worsening' : 'improving');
  const dir90 = dir(head, tail), dir30 = dir(median(rVals.slice(0, third)), median(rVals.slice(-third)));
  const aria = `${esc(label)} over ${n} days: ${dir90} overall,`
    + ` scored from about ${fmt(head, 0)} to ${fmt(tail, 0)} out of 100,`
    + ` where a higher score means more decline.`
    + ` Over the last ${recent} days it is ${dir30}.`
    + ` The line is drawn so that ${flip ? 'falling' : 'rising'} means worsening.`
    + ` Plotted between ${fmt(dLo, 0)} and ${fmt(dHi, 0)}.`;

  // Hairlines sit BEHIND the data; their labels sit ON TOP on a surface patch,
  // or the series line draws straight through the digits.
  const levels = refLevels(dLo, dHi);
  const refLines = levels.map(v =>
    `<line x1="${px}" x2="${W - px}" y1="${Y(v).toFixed(2)}" y2="${Y(v).toFixed(2)}"`
    + ` stroke="${C.grid}" stroke-width="0.6" vector-effect="non-scaling-stroke"/>`).join('');
  const refLabels = levels.map(v => {
    const y = Y(v), t = fmt(v, 0);
    return `<rect x="${px + 1}" y="${(y - 11).toFixed(2)}" width="${8 + t.length * 6}" height="11"`
      + ` fill="${C.surf}" opacity="0.9"/>`
      + `<text x="${px + 4}" y="${(y - 2.5).toFixed(2)}" font-size="9"`
      + ` font-family="system-ui, sans-serif" fill="${C.txt2}">${esc(t)}</text>`;
  }).join('');

  const step = Math.max(1, Math.round(Number(opts.hoverEvery) > 0 ? Number(opts.hoverEvery) : 5));
  const hits = pts.filter((p, k) => k % step === 0 || k === pts.length - 1).map(p =>
    `<circle cx="${X(p.i).toFixed(2)}" cy="${Y(p.v).toFixed(2)}" r="4" fill="transparent">`
    + `<title>${esc(`Day ${p.i + 1}: ${fmt(p.v, 0)} of 100`)}</title></circle>`).join('');

  return `<svg class="${cls('gw-chart gw-decline', opts.className)}" viewBox="0 0 ${W} ${H}"`
    + ` style="width:100%;height:auto;display:block" role="img" aria-label="${aria}">`
    + `<rect x="${xCut.toFixed(2)}" y="${pyTop}" width="${(W - px - xCut).toFixed(2)}"`
    + ` height="${H - pyTop - pyBot}" fill="${C.band}" opacity="0.4"/>`
    + refLines
    + `<line x1="${xCut.toFixed(2)}" x2="${xCut.toFixed(2)}" y1="${pyTop}" y2="${H - pyBot}"`
    + ` stroke="${C.axis}" stroke-width="0.6" vector-effect="non-scaling-stroke"/>`
    + `<text x="${px + 2}" y="17" font-size="11" font-family="system-ui, sans-serif">`
      + `<tspan fill="${C.txt1}" font-weight="600">${esc(`${fmt(head, 0)} \u2192 ${fmt(tail, 0)} of 100`)}</tspan>`
      + `<tspan fill="${C.txt2}">${esc(` \u00b7 ${dir90} over ${n} days`)}`
      + `${flip ? esc(' \u00b7 higher score = more decline') : ''}</tspan></text>`
    + `<text x="${(xCut + 6).toFixed(2)}" y="17" font-size="10"`
    + ` font-family="system-ui, sans-serif" fill="${C.txt2}">${esc(`last ${recent} days`)}</text>`
    + `<path d="${linePath(pts, X, Y)}" fill="none" stroke="${C.s1}" stroke-width="2"`
    + ` stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`
    + refLabels
    + hits
    + `</svg>`;
}

/* ================= 3. sensorConditionChart (HTML) ================= */
/** Magnitude, not alarm state: the bar length carries the level and the word
 *  carries the judgement. No status hue, so red stays the severity column's. */
function batteryState(pct) {
  if (!Number.isFinite(pct)) return { word: 'Unknown', pct: null };
  if (pct < 15) return { word: 'Very low', pct };
  if (pct < 40) return { word: 'Low', pct };
  return { word: 'Good', pct };
}
function signalState(rssi) {
  if (!Number.isFinite(rssi)) return { word: 'Unknown', bars: 0 };
  if (rssi > -80) return { word: 'Strong', bars: 3 };
  if (rssi >= -95) return { word: 'Fair', bars: 2 };
  return { word: 'Weak', bars: 1 };
}
function lastSeenWords(h) {
  if (!Number.isFinite(h)) return 'Last seen: unknown';   // unknown freshness is not freshness
  if (h < 1) return 'Seen within the hour';
  if (h < 2) return 'Seen 1 hour ago';
  if (h < 24) return `Seen ${Math.round(h)} hours ago`;
  const d = Math.floor(h / 24);
  return d === 1 ? 'Last seen yesterday' : `Last seen ${d} days ago`;
}
export function sensorConditionChart(node, opts = {}) {
  const nd = node || {};
  const b = batteryState(toNum(nd.batteryPct));
  const rssi = toNum(nd.rssi);
  const sig = signalState(rssi);
  const hrs = toNum(nd.lastSeenHours);
  const stale = !Number.isFinite(hrs) || hrs > 24;        // unknown freshness is not freshness
  const up = toNum(nd.uptimePct30d);
  // Two columns: labels stay aligned in a narrow table cell, only values wrap.
  const grid = 'display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 8px;align-items:center';
  const val = 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0';
  const nw = 'white-space:nowrap';
  // Bar geometry borrowed from `.conf-bar`: 6px tall, 3px radius, rounded data end.
  const bar = 'flex:none;display:inline-block;width:44px;height:6px;border-radius:3px;background:var(--grid, #e7e7e7);overflow:hidden';
  const bars = [1, 2, 3].map(k =>
    `<i style="display:block;width:3px;height:${3 + k * 3}px;border-radius:1px;`
    + `background:${k <= sig.bars ? C.txt2 : C.grid}"></i>`).join('');

  return `<div class="${cls('gw-meta gw-sensor', opts.className)}" style="${grid}">`
    + (opts.showName && nd.name != null
        ? `<strong style="grid-column:1/-1;color:${C.txt1}">${esc(String(nd.name))}</strong>` : '')
    + `<span class="muted">Battery</span><span style="${val}">`
      + `<span style="${bar}"><i style="display:block;height:100%;border-radius:0 3px 3px 0;`
        + `min-width:${b.pct > 0 ? 3 : 0}px;width:${Math.max(0, Math.min(100, b.pct == null ? 0 : b.pct)).toFixed(0)}%;`
        + `background:${C.band}"></i></span>`
      + `<span style="${nw}"><span class="num">${b.pct == null ? '\u2014' : esc(fmt(b.pct, 0) + '%')}</span> ${esc(b.word)}</span>`
      + (clean(nd.batterySeries).length > 1 ? miniTrend(nd.batterySeries, { width: 48, height: 14 }) : '')
    + `</span>`
    + `<span class="muted">Signal</span><span style="${val}">`
      + `<span aria-hidden="true" style="flex:none;display:inline-flex;align-items:flex-end;gap:2px;width:44px">${bars}</span>`
      + `<span style="${nw}">${esc(sig.word)}`
      + `${Number.isFinite(rssi) ? ` <span class="muted num">${esc(fmt(rssi, 0))} dBm</span>` : ''}</span>`
    + `</span>`
    + `<span class="muted">Contact</span>`
    + `<span class="${stale ? 'is-stale' : ''}">${esc(lastSeenWords(hrs))}`
      + `${stale && Number.isFinite(hrs) ? ' \u2014 stale' : ''}</span>`
    + `<span class="muted">Uptime</span>`
    + `<span style="${nw}"><span class="num">${Number.isFinite(up) ? esc(fmt(up, 1) + '%') : '\u2014'}</span>`
      + ` <span class="muted">over 30 days</span></span>`
  + `</div>`;
}

/* ================= 4. miniTrend ================= */
/**
 * Inline table-row sparkline. Fixed px size, so nothing can distort.
 * Accessibility is DECLARED, not implied: pass `opts.ariaLabel` to give it a
 * real description, otherwise it is explicitly role="presentation".
 * `opts.higherIsWorse` flips the vertical mapping so visual up = better. Use it
 * for the decline index rather than transforming the data at the call site: the
 * convention then reads in the call, and the numbers stay the real numbers.
 */
export function miniTrend(series, opts = {}) {
  const W = Number(opts.width) > 0 ? Number(opts.width) : 60;
  const H = Number(opts.height) > 0 ? Number(opts.height) : 18;
  const pad = 2;
  const pts = clean(series);
  const a11y = opts.ariaLabel
    ? ` role="img" aria-label="${esc(opts.ariaLabel)}"`
    : ` role="presentation" aria-hidden="true" focusable="false"`;
  // Inline width/height beat `.chart-card svg { width:100%; height:auto }`.
  const open = `<svg class="${cls('gw-mini', opts.className)}" width="${W}" height="${H}"`
    + ` viewBox="0 0 ${W} ${H}"${a11y}`
    + ` style="width:${W}px;height:${H}px;display:inline-block;vertical-align:middle;flex:none;overflow:visible">`;
  if (!pts.length) {
    return open + `<line x1="${pad}" x2="${W - pad}" y1="${H / 2}" y2="${H / 2}" stroke="${C.grid}"`
      + ` stroke-width="1.5" stroke-dasharray="2 2" vector-effect="non-scaling-stroke"/></svg>`;
  }
  const vals = pts.map(p => p.v);
  const lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
  const span = (hi - lo) || Math.max(Math.abs(hi), 1);
  const Y0 = mkY(lo - span * 0.1, hi + span * 0.1, pad, H - pad);
  const Y = opts.higherIsWorse ? (v => H - Y0(v)) : Y0;   // up = better, to match the row's arrow
  const n = Math.max((Array.isArray(series) ? series.length : 0), 1);
  const X = i => n === 1 ? W / 2 : pad + i * (W - 2 * pad) / (n - 1);
  /* Redundant encoding: the trend column already states direction in words with a
     coloured glyph. Texture, not signal — so --series-1 does exactly one job on the
     page (the confidence tick). Agreed by the visual-system and charts engineers. */
  return open + `<path d="${linePath(pts, X, Y)}" fill="none" stroke="${C.sec}" stroke-width="1.5"`
    + ` stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>`;
}

/* ================= 5. tableView / tableViewFor ================= */
/** #57: every chart gets a table view — accessibility, and a precision tool. */
function declineTable(series, opts = {}) {
  const label = opts.label == null ? 'Decline index' : String(opts.label);
  const pts = clean(series);
  const head = `<details class="tableview tblview"><summary>View as table</summary>`;
  if (!pts.length) return head + `<p class="muted">No ${esc(label)} readings yet.</p></details>`;
  const n = Math.max((Array.isArray(series) ? series.length : 0), 1);
  const recent = Math.min(Number(opts.recentDays) > 0 ? Number(opts.recentDays) : 30, n);
  const cut = n - recent;
  const rows = pts.map(p => `<tr><td class="num">${p.i + 1}</td>`
    + `<td class="num">${esc(fmt(p.v, 0))}</td>`
    + `<td>${p.i >= cut ? esc(`Last ${recent} days`) : 'Earlier'}</td></tr>`).join('');
  return head + `<table><caption class="muted" style="text-align:left;padding:6px 0">`
    + `${esc(`${label} \u00b7 ${n} days, scored 0 to 100, where a higher score means more decline`)}</caption>`
    + `<thead><tr><th scope="col">Day</th><th scope="col">Score</th>`
    + `<th scope="col">Window</th></tr></thead><tbody>${rows}</tbody></table></details>`;
}
/**
 * Table view for either chart shape.
 *   tableViewFor('baseline', metric)
 *   tableViewFor('decline', series, { recentDays: 30, label: 'Decline index' })
 */
export function tableViewFor(kind, data, opts = {}) {
  return String(kind) === 'decline' ? declineTable(data, opts) : tableView(data);
}

export function tableView(metric) {
  const m = metric || {};
  const name = m.name == null ? 'Metric' : String(m.name);
  const unit = m.unit == null ? '' : String(m.unit);
  const pts = clean(m.series);
  const vals = pts.map(p => p.v);
  const med = Number.isFinite(Number(m.median)) ? Number(m.median) : median(vals);
  const madRaw = Number.isFinite(Number(m.mad)) ? Math.abs(Number(m.mad)) : median(vals.map(v => Math.abs(v - med)));
  const half = 2 * (Number.isFinite(madRaw) ? madRaw : 0);
  const bLo = med - half, bHi = med + half;
  const head = `<details class="tableview tblview"><summary>View as table</summary>`;
  if (!pts.length) return head + `<p class="muted">No readings for ${esc(name)} yet.</p></details>`;

  const cap = half > 0
    ? `${name} \u00b7 usual range ${fmt(bLo)} to ${fmt(bHi)}${unit ? ' ' + unit : ''}`
    : `${name} \u00b7 usual value ${fmt(med)}${unit ? ' ' + unit : ''} (no variation recorded)`;
  const rows = pts.map(p => {
    const state = half <= 0 ? (p.v === med ? 'Inside' : p.v > med ? 'Above' : 'Below')
      : p.v > bHi ? 'Above' : p.v < bLo ? 'Below' : 'Inside';
    return `<tr><td class="num">${p.i + 1}</td><td class="num">${esc(fmt(p.v))}</td><td>${state}</td></tr>`;
  }).join('');
  return head
    + `<table><caption class="muted" style="text-align:left;padding:6px 0">${esc(cap)}</caption>`
    + `<thead><tr><th scope="col">Day</th><th scope="col">Value${unit ? ' (' + esc(unit) + ')' : ''}</th>`
    + `<th scope="col">Against usual range</th></tr></thead><tbody>${rows}</tbody></table></details>`;
}
