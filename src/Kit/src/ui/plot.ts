import { useEffect, useRef, useState } from 'react';

/*
 * What the column charts of the editor and the panel are drawn with: the
 * width they have, a round top for their axis, and the shape of a column.
 */

/**
 * The width an element is laid out at, measured as it changes - so a chart
 * is drawn at the width it is given and its labels stay the size of text on
 * a phone, rather than shrinking with a drawing made for a desk.
 */
export function useWidth(initial: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(initial);

  useEffect(() => {
    const element = ref.current;

    if (!element || typeof ResizeObserver === 'undefined') {
      return;
    }

    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(280, Math.round(entry.contentRect.width))));

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return [ref, width] as const;
}

/**
 * A round number at or above the largest value, so the axis reads 0, 50, 100
 * rather than 0, 43.5, 87.
 *
 * @param whole Whether the values are counts: a few of them keep a whole
 * number at the line half way up (0, 1, 2 rather than 0, 0.25, 0.5). An
 * average is not a count, and a small one is drawn against a small axis.
 */
export function niceCeiling(value: number, whole = false): number {
  if (value <= 0) {
    return whole ? 2 : 1;
  }

  if (whole && value <= 10) {
    return Math.max(2, Math.ceil(value / 2) * 2);
  }

  const power = 10 ** Math.floor(Math.log10(value));

  for (const step of [1, 2, 2.5, 5, 10]) {
    if (step * power >= value) {
      return step * power;
    }
  }

  return 10 * power;
}

/** A column grown from the baseline: its top rounded, square where it stands. */
export function columnPath(x: number, y: number, width: number, height: number): string {
  const r = Math.min(4, height, width / 2);
  const bottom = y + height;

  return `M ${x},${bottom} V ${y + r} Q ${x},${y} ${x + r},${y} H ${x + width - r} Q ${x + width},${y} ${x + width},${y + r} V ${bottom} Z`;
}
