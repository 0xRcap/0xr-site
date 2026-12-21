/* ── rows: pictures of any shape, set in rows of one height ──
   Takes tiles that carry their width over height in --r, sets each one's
   width, and returns how many sit in each row. A row closes at whichever
   length lands nearer `target`, so one wide film never squeezes two tall ones
   down to thumbnails on a phone. `fill` stretches the last row to the edge too (the
   films wall); without it a short last row keeps a sane height and sits left. */
function fillRows(tiles, width, gap, target, fill) {
  width = Math.floor(width);   /* clientWidth rounds up, and half a pixel over wraps the row */
  const ratio = (t) => parseFloat(t.style.getPropertyValue("--r")) || 16 / 9;
  const height = (row) => (width - gap * (row.length - 1)) / row.reduce((s, t) => s + ratio(t), 0);
  const rows = [];
  let row = [];
  for (const t of tiles) {
    const before = row.length ? height(row) : Infinity;
    row.push(t);
    const after = height(row);
    if (after > target) continue;
    if (before / target < target / after) { row.pop(); rows.push(row); row = [t]; if (height(row) > target) continue; }
    rows.push(row); row = [];
  }
  if (row.length) {
    if (fill && rows.length && height(row) > target * 1.3) rows.at(-1).push(...row);
    else rows.push(row);
  }
  for (const r of rows) {
    const h = fill ? height(r) : Math.min(height(r), target * 1.3);
    for (const t of r) t.style.width = Math.floor(h * ratio(t) * 100) / 100 + "px";
  }
  return rows.map((r) => r.length);
}
