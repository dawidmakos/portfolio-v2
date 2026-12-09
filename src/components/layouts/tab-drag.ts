const TABS = 4;
const RUBBER = 0.25;

export const dragTarget = (x: number, width: number) => {
  const cell = width / TABS;
  const lo = cell / 2;
  const hi = width - lo;
  const clamped = Math.min(hi, Math.max(lo, x));
  const centre = clamped + (x - clamped) * RUBBER;
  const over = Math.min(TABS - 1, Math.max(0, Math.floor(x / cell)));
  return { centre, over };
};
