// Sequence-diagram builder shared by the animated figures in this set.
//
// Per .claude/skills/ascii-diagrams: no hand-typed columns and no hand-typed
// dash runs. Every cell goes through put(), which places text at an absolute
// column and throws when two cells collide. Every arrow is computed from the
// two lifelines it joins.
//
// var/temp-creds-diagrams.mjs cannot import this file (the figures that use
// it are JSX). It strips the import from each figure and prepends this file
// with its `export` keywords removed, so keep this file plain JavaScript.

export function sequence({ name, lanes, first, gap }) {
  const COL = lanes.map((_, i) => first + i * gap);

  // A row is a Map from column to { ch, style }. A style is "" for plain
  // structure, a color name, or a "#tag" for a segment that the steps control.
  const TAG_COLOR = {};

  function put(row, col, text, style) {
    for (let i = 0; i < text.length; i++) {
      const old = row.get(col + i);
      if (old && old.ch !== " ") {
        throw new Error(`${name}: "${text}" collides at ${col + i}`);
      }
      row.set(col + i, { ch: text[i], style });
    }
  }

  // A row of lifelines. `skip` lists the lanes an arrow passes over.
  function life(skip = []) {
    const row = new Map();
    COL.forEach((c, i) => skip.includes(i) || put(row, c, "│", "gray"));
    return row;
  }

  function header() {
    const rows = [new Map(), new Map(), new Map()];
    lanes.forEach((lane, i) => {
      const w = lane.length + 4;
      const at = COL[i] - Math.floor(w / 2) - 1;
      const left = COL[i] - at - 1;
      put(rows[0], at, "┌" + "─".repeat(w) + "┐", "gray");
      put(rows[1], at, "│", "gray");
      put(rows[1], at + 3, lane, "base");
      put(rows[1], at + w + 1, "│", "gray");
      put(
        rows[2],
        at,
        "└" + "─".repeat(left) + "┬" + "─".repeat(w - left - 1) + "┘",
        "gray"
      );
    });
    return rows;
  }

  // One message is one row: the label rides inside the arrow. An arrow may
  // pass over the lanes between its ends; their lifelines break for that row.
  function msg(tag, from, to, label, color) {
    TAG_COLOR[tag] = color;
    const lo = Math.min(from, to);
    const hi = Math.max(from, to);
    const between = lanes.map((_, i) => i).filter((i) => i > lo && i < hi);
    const row = life(between);
    const n = COL[hi] - COL[lo] - 1;
    const dashes = n - label.length - 5;
    if (dashes < 2) throw new Error(`${name}: "${label}" is too long`);
    const arrow =
      to > from
        ? "── " + label + " " + "─".repeat(dashes) + "▶"
        : "◀" + "─".repeat(dashes) + " " + label + " ──";
    put(row, COL[lo] + 1, arrow, tag);
    return row;
  }

  // A note sits beside one lifeline. It must not cross any other lifeline.
  function note(tag, lane, text, color, side = "right") {
    TAG_COLOR[tag] = color;
    const row = life();
    const at = side === "right" ? COL[lane] + 2 : COL[lane] - 2 - text.length;
    if (at < 0) throw new Error(`${name}: "${text}" runs off the left edge`);
    for (const c of COL) {
      if (c >= at - 1 && c <= at + text.length && c !== COL[lane]) {
        throw new Error(`${name}: "${text}" crosses a lifeline`);
      }
    }
    put(row, at, text, tag);
    return row;
  }

  // Group runs of cells that share a style into segments.
  function render(rows) {
    return rows.map((row) => {
      const end = Math.max(-1, ...row.keys()) + 1;
      const segs = [];
      let style = null;
      let buf = "";
      const flush = () => {
        if (!buf) return;
        if (style === "") segs.push(buf);
        else if (style.startsWith("#"))
          segs.push([style, buf, TAG_COLOR[style]]);
        else segs.push([style, buf]);
        buf = "";
      };
      for (let c = 0; c < end; c++) {
        const cell = row.get(c) || { ch: " ", style: "" };
        const s = cell.ch === " " ? "" : cell.style;
        if (s !== style) {
          flush();
          style = s;
        }
        buf += cell.ch;
      }
      flush();
      return segs;
    });
  }

  return { COL, header, life, msg, note, render };
}

// Every tag a figure declares, read back off its lines so the last frame
// cannot drift out of step with them.
export function allTags(lines) {
  return [
    ...new Set(
      lines
        .flat()
        .filter((s) => Array.isArray(s) && s[0].startsWith("#"))
        .map((s) => s[0].slice(1))
    ),
  ];
}
