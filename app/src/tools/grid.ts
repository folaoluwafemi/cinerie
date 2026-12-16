/** Pads the last row of a grid with nulls so its items keep the width of the others. */
export function padRows<T>(items: T[], columns: number): (T | null)[] {
  const rest = items.length % columns;
  return rest === 0 ? items : [...items, ...Array<null>(columns - rest).fill(null)];
}
