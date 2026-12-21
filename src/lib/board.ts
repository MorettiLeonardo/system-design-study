import type { Cells, Columns, Lang, Node, Run, Scene, Timeline } from '../../topics/types.ts';
import { format } from '../../topics/format.ts';

type Palette = ReturnType<typeof readPalette>;
type Point = [x: number, y: number];
type Box = { x: number; y: number; w: number; h: number };

const FONT = "'Instrument Sans Variable', sans-serif";
/** Labels get smaller first, and then narrower, before they give up. */
const LABEL = ['600 16px', '600 14px', '600 semi-condensed 14px', '600 condensed 13px'];
const NOTE = ['400 14px', '400 13px', '400 condensed 13px', '400 condensed 12px'];
const CAPTION = ['600 14px', '600 13px'];
const MARGIN = 20;
const PADDING = 14;
const GAP = 10;
const CORNER = 12;
const WIRE = 2;
const WIDE = 560;
const CAPTION_LINE = 18;
/** On wide screens and on phones, where captions take two lines and cells take four rows. */
const EXTRA_HEIGHT = { cells: [122, 174], timeline: [260, 260], columns: [186, 204] } as const;

export function readPalette(element: Element) {
  const css = getComputedStyle(element);
  const read = (token: string) => css.getPropertyValue(`--${token}`).trim();
  return {
    ink: read('ink'),
    muted: read('muted'),
    line: read('line'),
    node: read('node'),
    a: read('a'),
    b: read('b'),
    c: read('c'),
    bad: read('bad'),
    tile: read('tile'),
    wire: read('wire'),
    strain: read('strain'),
    over: read('over'),
  };
}

const extraHeight = (width: number, { extra }: Scene): number =>
  extra ? EXTRA_HEIGHT[extra.kind][width < WIDE ? 1 : 0] : 0;

export function boardHeight(width: number, scene: Scene): number {
  const extra = extraHeight(width, scene);
  const lanes = Math.max(...countBy(scene.nodes, 0).values());
  const timeline = scene.extra?.kind === 'timeline';
  if (width < WIDE) return (timeline ? 210 : 340) + extra;
  return (timeline ? 170 : 290 + Math.max(0, lanes - 4) * 44) + extra;
}

export function drawBoard(
  ctx: CanvasRenderingContext2D,
  size: { width: number; height: number },
  scene: Scene,
  dots: Run['dots'],
  colors: Palette,
  lang: Lang,
): void {
  const extra = extraHeight(size.width, scene);
  const flowArea = { x: 0, y: 0, w: size.width, h: size.height - extra };
  ctx.clearRect(0, 0, size.width, size.height);
  drawFlow(ctx, flowArea, scene, dots, colors, lang);

  if (!scene.extra) return;
  const sheet = { x: MARGIN, y: flowArea.h, w: size.width - 2 * MARGIN, h: extra - GAP };
  drawBox(ctx, sheet, colors.node);
  const area = {
    x: sheet.x + PADDING,
    y: sheet.y + PADDING,
    w: sheet.w - 2 * PADDING,
    h: sheet.h - 2 * PADDING,
  };
  if (scene.extra.kind === 'cells') drawCells(ctx, area, scene.extra, colors, lang);
  if (scene.extra.kind === 'timeline') drawTimeline(ctx, area, scene.extra, colors, lang);
  if (scene.extra.kind === 'columns') drawColumns(ctx, area, scene.extra, colors, lang);
}

function drawBox(ctx: CanvasRenderingContext2D, { x, y, w, h }: Box, color: string): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, CORNER);
  ctx.fillStyle = color;
  ctx.fill();
}

function countBy(nodes: Node[], axis: 0 | 1): Map<number, number> {
  const counts = new Map<number, number>();
  for (const { at } of nodes) counts.set(at[axis], (counts.get(at[axis]) ?? 0) + 1);
  return counts;
}

function drawFlow(
  ctx: CanvasRenderingContext2D,
  area: Box,
  scene: Scene,
  dots: Run['dots'],
  colors: Palette,
  lang: Lang,
): void {
  // The flow runs left to right on wide screens and top to bottom on phones.
  const wide = area.w >= WIDE;
  const stages = countBy(scene.nodes, 0);
  const lanes = Math.max(...stages.values());
  /** On phones a stage shares one row, so its boxes are as wide as its closest two allow. */
  const widthOf = ({ at: [stage] }: Node): number => {
    if (wide) return Math.min(150, ((area.w - 2 * MARGIN) / stages.size) * 0.62);
    const row = scene.nodes.filter(({ at }) => at[0] === stage).map(({ at }) => at[1]);
    const gap = Math.min(
      1,
      ...row.toSorted((a, b) => a - b).map((x, i, all) => (all[i + 1] ?? 9) - x),
    );
    return Math.min(124, (gap * (area.w - 2 * MARGIN) - 8) / (1 + gap));
  };
  const h = wide
    ? Math.min(72, (area.h - 2 * MARGIN) / lanes - 10)
    : Math.min(60, ((area.h - 2 * MARGIN) / stages.size) * 0.58);

  const place = (node: Node): Point => {
    const [main, cross] = node.at;
    const [u, v] = wide ? [main, cross] : [cross, main];
    const w = widthOf(node);
    return [
      MARGIN + w / 2 + u * (area.w - w - 2 * MARGIN),
      MARGIN + h / 2 + v * (area.h - h - 2 * MARGIN),
    ];
  };
  const centers = new Map(scene.nodes.map((node) => [node.id, place(node)]));

  /** Wires bend at right angles halfway, so parallel ones share a main wire. */
  const wire = (from: string, to: string): Point[] => {
    const start = centers.get(from);
    const end = centers.get(to);
    if (!start || !end) return [];
    if (wide) {
      const middle = (start[0] + end[0]) / 2;
      return [start, [middle, start[1]], [middle, end[1]], end];
    }
    const middle = (start[1] + end[1]) / 2;
    return [start, [start[0], middle], [end[0], middle], end];
  };

  const strokeWires = (closed: boolean) => {
    ctx.beginPath();
    for (const link of scene.links) {
      if ((link.closed ?? false) !== closed) continue;
      wire(link.from, link.to).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    }
    ctx.stroke();
  };
  ctx.lineJoin = 'round';
  ctx.lineWidth = WIRE;
  ctx.strokeStyle = colors.wire;
  strokeWires(false);
  ctx.setLineDash([2, 6]);
  strokeWires(true);
  ctx.setLineDash([]);

  for (const { path, age, seconds, color } of dots) {
    const route = path.slice(1).flatMap((id, i) => wire(path[i] ?? '', id));
    const point = along(route, age / seconds);
    if (!point) continue;
    // The rim keeps a bead apart from its neighbours.
    drawBead(ctx, point, colors.tile, false, 1.5);
    drawBead(ctx, point, colors[color], color === 'bad', 0);
  }
  for (const node of scene.nodes) {
    const [x, y] = place(node);
    const w = widthOf(node);
    drawNode(ctx, { x: x - w / 2, y: y - h / 2, w, h }, node, colors, lang);
  }
}

function along(route: Point[], share: number): Point | undefined {
  const lengths = route
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - (route[i]?.[0] ?? x), y - (route[i]?.[1] ?? y)));
  let left = share * lengths.reduce((sum, length) => sum + length, 0);
  for (const [i, length] of lengths.entries()) {
    const from = route[i];
    const to = route[i + 1];
    if (left <= length && length > 0 && from && to) {
      const part = left / length;
      return [from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part];
    }
    left -= length;
  }
  return route.at(-1);
}

/** Failed requests are crosses, so they stand out without relying on colour. */
function drawBead(
  ctx: CanvasRenderingContext2D,
  [x, y]: Point,
  color: string,
  bad: boolean,
  rim: number,
): void {
  ctx.beginPath();
  if (bad) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.moveTo(x - 4, y - 4);
    ctx.lineTo(x + 4, y + 4);
    ctx.moveTo(x + 4, y - 4);
    ctx.lineTo(x - 4, y + 4);
    ctx.stroke();
  } else {
    ctx.fillStyle = color;
    ctx.arc(x, y, 4 + rim, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawNode(
  ctx: CanvasRenderingContext2D,
  { x, y, w, h }: Box,
  node: Node,
  colors: Palette,
  lang: Lang,
): void {
  const load = node.down ? undefined : node.load;
  const full = load !== undefined && load >= 1;
  if (node.down) {
    // Cut the wires away, so that only a dashed outline is left.
    ctx.clearRect(x, y, w, h);
    ctx.beginPath();
    ctx.roundRect(x + 1, y + 1, w - 2, h - 2, CORNER - 1);
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = colors.ink;
    ctx.stroke();
    ctx.setLineDash([]);
  } else drawBox(ctx, { x, y, w, h }, full ? colors.over : colors.node);

  const metered = load !== undefined && h >= 40;
  if (metered) {
    // A short box has two lines of text just above the meter.
    const meter = { x: x + 14, y: y + h - (h < 54 ? 7 : 11), w: w - 28, h: 4 };
    drawMeter(ctx, meter, load, full ? 'white' : load > 0.7 ? colors.strain : colors.ink);
  }

  const note = node.note?.[lang] ?? (load === undefined ? '' : format(load, 'percent', lang));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = full ? 'white' : colors.ink;
  const middle = y + h / 2 - (metered ? 3 : 0);
  const noteFits = h >= 34 && note !== '' && fit(ctx, [note], w - 10, NOTE);
  const lift = noteFits ? 9 : 0;
  const label = fit(ctx, [node.label[lang], node.short ?? ''], w - 8, LABEL);
  if (label) ctx.fillText(label, x + w / 2, middle - lift + 1);
  if (noteFits) {
    fit(ctx, [note], w - 10, NOTE);
    ctx.fillText(note, x + w / 2, middle + 9);
  }
}

function drawMeter(
  ctx: CanvasRenderingContext2D,
  { x, y, w, h }: Box,
  load: number,
  color: string,
): void {
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.15;
  ctx.fillRect(x, y, w, h);
  ctx.globalAlpha = 1;
  ctx.fillRect(x, y, w * Math.min(1, load), h);
}

/** Sets the first font in which one of the texts fits, and returns that text. */
function fit(
  ctx: CanvasRenderingContext2D,
  texts: string[],
  width: number,
  fonts: string[],
): string | undefined {
  for (const text of texts) {
    for (const font of fonts) {
      ctx.font = `${font} ${FONT}`;
      if (text && ctx.measureText(text).width <= width) return text;
    }
  }
  return undefined;
}

function drawCaption(
  ctx: CanvasRenderingContext2D,
  area: Box,
  text: string,
  colors: Palette,
): number {
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = colors.ink;
  let y = area.y;
  let line = '';
  fit(ctx, [text], area.w, CAPTION);
  for (const word of text.split(' ')) {
    const longer = line ? `${line} ${word}` : word;
    if (ctx.measureText(longer).width > area.w) {
      ctx.fillText(line, area.x, y);
      y += CAPTION_LINE;
      line = word;
    } else line = longer;
  }
  ctx.fillText(line, area.x, y);
  return y + 24;
}

function drawCells(
  ctx: CanvasRenderingContext2D,
  area: Box,
  cells: Cells,
  colors: Palette,
  lang: Lang,
): void {
  const top = drawCaption(ctx, area, cells.label[lang], colors);
  const perRow = area.w >= WIDE - 2 * (MARGIN + PADDING) ? 30 : 15;
  const rows = Math.ceil(cells.owners.length / perRow);
  const w = area.w / perRow;
  const h = Math.min(28, (area.y + area.h - top) / rows);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `600 13px ${FONT}`;
  cells.owners.forEach((owner, i) => {
    const x = area.x + (i % perRow) * w;
    const y = top + Math.floor(i / perRow) * h;
    ctx.fillStyle = cells.moved[i] ? colors.ink : colors.tile;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    ctx.fillStyle = cells.moved[i] ? colors.node : colors.ink;
    ctx.fillText(String(owner + 1), x + w / 2, y + h / 2 + 1);
  });
}

function drawTimeline(
  ctx: CanvasRenderingContext2D,
  area: Box,
  timeline: Timeline,
  colors: Palette,
  lang: Lang,
): void {
  const top = drawCaption(ctx, area, timeline.label[lang], colors);
  const left = area.x + (area.w >= WIDE ? 132 : 96);
  const width = area.x + area.w - left - 4;
  const bottom = area.y + area.h - 18;
  const row = Math.min(24, (bottom - top) / timeline.rows.length);
  const at = (ms: number) => left + (ms / timeline.end) * width;

  ctx.textBaseline = 'middle';
  timeline.rows.forEach(({ label, bars }, i) => {
    const y = top + i * row;
    ctx.textAlign = 'left';
    ctx.fillStyle = colors.ink;
    const text = fit(ctx, [label[lang]], left - area.x - 6, NOTE);
    if (text) ctx.fillText(text, area.x, y + row / 2);
    for (const bar of bars) {
      const x = at(bar.start);
      const full = Math.max(2, at(bar.end) - x - 2);
      const done = Math.max(0, Math.min(full, at(timeline.now) - x));
      ctx.fillStyle = colors.tile;
      ctx.fillRect(x, y + 3, full, row - 6);
      ctx.fillStyle = colors[bar.color];
      ctx.fillRect(x, y + 3, done, row - 6);
    }
  });

  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left, bottom + 0.5);
  ctx.lineTo(left + width, bottom + 0.5);
  ctx.stroke();
  ctx.font = `400 12px ${FONT}`;
  ctx.fillStyle = colors.muted;
  for (const share of [0, 0.5, 1]) {
    ctx.textAlign = share === 0 ? 'left' : share === 1 ? 'right' : 'center';
    ctx.fillText(format(timeline.end * share, 'ms', lang), left + width * share, bottom + 11);
  }
}

function drawColumns(
  ctx: CanvasRenderingContext2D,
  area: Box,
  columns: Columns,
  colors: Palette,
  lang: Lang,
): void {
  const top = drawCaption(ctx, area, columns.label[lang], colors);
  const bottom = area.y + area.h;
  const slot = area.w / columns.slots.length;
  const highest = Math.max(4, ...columns.slots.map(({ ok, refused }) => ok + refused));
  const height = (n: number) => (n / highest) * (bottom - top);
  columns.slots.forEach(({ ok, refused, edge }, i) => {
    const x = area.x + i * slot;
    if (edge) {
      ctx.fillStyle = colors.ink;
      ctx.fillRect(x - 1, top, 1.5, bottom - top);
    }
    const w = Math.min(24, slot - 2);
    ctx.fillStyle = colors.a;
    ctx.fillRect(x + 1, bottom - height(ok), w, height(ok));
    if (refused === 0) return;
    ctx.fillStyle = colors.bad;
    const y = bottom - height(ok) - height(refused);
    ctx.fillRect(x + 1, y, w, Math.max(2, height(refused) - (ok ? 2 : 0)));
  });
  ctx.fillStyle = colors.line;
  ctx.fillRect(area.x, bottom, area.w, 1);
}
