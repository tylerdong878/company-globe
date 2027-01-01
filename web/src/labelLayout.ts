/**
 * Boundary labelling for the city logo map: logo chips sit in one column down each side (plus a row along the top
 * when needed), and a leader line joins each chip to its office. More columns were tried; their leader lines have to
 * pass under the inner chips and the result is unreadable, so dense cities label the top firms and zooming in
 * labels the rest.
 *
 * Points and slots are both sorted by angle around the map centre, then matched with an order-preserving DP over
 * every cyclic offset. Keeping the angular order means leader lines rarely cross.
 */

export interface Item {
  id: string;
  x: number;
  y: number;
}

export interface Slot {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Where the leader line leaves the chip. */
  ax: number;
  ay: number;
  side: 'l' | 'r' | 't' | 'b';
}

export interface Frame {
  slots: Slot[];
  /** The region inside the chips, where the map's points should sit. */
  inner: { l: number; t: number; r: number; b: number };
  compact: boolean;
}

interface Box {
  width: number;
  height: number;
  top: number;
  right: number;
  bottom: number;
  left: number;
}

const GAP_X = 8;
const GAP_Y = 6;

function frame(box: Box, cols: number, rows: boolean, chipW: number, chipH: number): Frame {
  const slots: Slot[] = [];
  const x0 = box.left;
  const x1 = box.width - box.right;
  const y0 = box.top;
  const y1 = box.height - box.bottom;
  const nRows = Math.max(0, Math.floor((y1 - y0 + GAP_Y) / (chipH + GAP_Y)));
  // Centre the column vertically in the space it has.
  const used = nRows * (chipH + GAP_Y) - GAP_Y;
  const yStart = y0 + Math.max(0, (y1 - y0 - used) / 2);
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < nRows; r++) {
      const y = yStart + r * (chipH + GAP_Y);
      const lx = x0 + c * (chipW + GAP_X);
      slots.push({ x: lx, y, w: chipW, h: chipH, ax: lx + chipW, ay: y + chipH / 2, side: 'l' });
      const rx = x1 - chipW - c * (chipW + GAP_X);
      slots.push({ x: rx, y, w: chipW, h: chipH, ax: rx, ay: y + chipH / 2, side: 'r' });
    }
  }
  const innerL = x0 + cols * (chipW + GAP_X) + 12;
  const innerR = x1 - cols * (chipW + GAP_X) - 12;
  let innerT = y0 + 12;
  let innerB = y1 - 12;
  if (rows) {
    const nAcross = Math.max(0, Math.floor((innerR - innerL + GAP_X) / (chipW + GAP_X)));
    const usedX = nAcross * (chipW + GAP_X) - GAP_X;
    const xStart = innerL + (innerR - innerL - usedX) / 2;
    for (let i = 0; i < nAcross; i++) {
      const x = xStart + i * (chipW + GAP_X);
      slots.push({ x, y: y0, w: chipW, h: chipH, ax: x + chipW / 2, ay: y0 + chipH, side: 't' });
    }
    innerT = y0 + chipH + 24;
  }
  return { slots, inner: { l: innerL, t: innerT, r: innerR, b: innerB }, compact: chipH < 28 };
}

/** The smallest frame that fits `n` labels while leaving the map at least ~35% of the width. */
export function chooseFrame(box: Box, n: number): Frame {
  const narrow = box.width - box.left - box.right < 720;
  const configs: [number, boolean, number, number][] = narrow
    ? [
        [1, false, 118, 26],
        [1, true, 112, 24],
      ]
    : [
        [1, false, 176, 30],
        [1, true, 176, 30],
        [1, true, 164, 24],
      ];
  let best: Frame | null = null;
  for (const [cols, rows, w, h] of configs) {
    const f = frame(box, cols, rows, w, h);
    const innerW = f.inner.r - f.inner.l;
    if (innerW < (box.width - box.left - box.right) * 0.3 && best) break;
    best = f;
    if (f.slots.length >= n) break;
  }
  return best!;
}

/** Match items to slots (items.length <= slots.length). Returns slot index per item id. */
export function assign(items: Item[], slots: Slot[], cx: number, cy: number): Map<string, number> {
  const out = new Map<string, number>();
  const P = items.length;
  const S = slots.length;
  if (!P || !S) return out;
  const ang = (x: number, y: number) => Math.atan2(y - cy, x - cx);
  const its = [...items].sort((a, b) => ang(a.x, a.y) - ang(b.x, b.y));
  const order = slots.map((_, i) => i).sort((a, b) => ang(slots[a].ax, slots[a].ay) - ang(slots[b].ax, slots[b].ay));

  const W = S + 1;
  const dp = new Float64Array((P + 1) * W);
  const take = new Uint8Array((P + 1) * W);
  let bestCost = Infinity;
  let bestPick: number[] = [];
  const offsets = Math.min(S, 96);
  for (let k = 0; k < offsets; k++) {
    const off = Math.floor((k * S) / offsets);
    const slotAt = (j: number) => slots[order[(j + off) % S]];
    for (let j = 0; j <= S; j++) dp[j] = 0;
    for (let i = 1; i <= P; i++) {
      dp[i * W + (i - 1)] = Infinity;
      for (let j = i; j <= S; j++) {
        const skip = dp[i * W + j - 1];
        const s = slotAt(j - 1);
        const it = its[i - 1];
        const d = Math.hypot(s.ax - it.x, s.ay - it.y);
        const use = dp[(i - 1) * W + j - 1] + d;
        if (use <= skip) {
          dp[i * W + j] = use;
          take[i * W + j] = 1;
        } else {
          dp[i * W + j] = skip;
          take[i * W + j] = 0;
        }
      }
    }
    const cost = dp[P * W + S];
    if (cost < bestCost) {
      bestCost = cost;
      const pick: number[] = new Array(P);
      let i = P;
      let j = S;
      while (i > 0) {
        if (take[i * W + j]) {
          pick[i - 1] = order[(j - 1 + off) % S];
          i--;
        }
        j--;
      }
      bestPick = pick;
    }
  }
  its.forEach((it, i) => out.set(it.id, bestPick[i]));
  return out;
}
