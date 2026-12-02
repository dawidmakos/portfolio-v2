const TABS = 4;
const RUBBER = 0.25;

export const dragTarget = (x: number, width: number) => {
  const cell = width / TABS;
  const lo = cell / 2;
  const hi = width - lo;
  const centre =
    x < lo ? lo - (lo - x) * RUBBER : x > hi ? hi + (x - hi) * RUBBER : x;
  const over = Math.min(TABS - 1, Math.max(0, Math.floor(x / cell)));
  return { centre, over };
};
