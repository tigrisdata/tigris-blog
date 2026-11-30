// FIG 04 — at machine speed, the request beats replication
//
// Hand-written animated figure. var/temp-creds-diagrams.mjs does NOT generate
// this file; it only re-exports it from index.js and checks every frame of it.
// Columns come from ./seq, which places every cell at an absolute column.
// Same lanes and geometry as FIG 03 (HumanSpeed), so the rows line up.

import { AnimatedAsciiFigure } from "@site/src/components/AnimatedAsciiFigure";
import { sequence, allTags } from "./seq";

const AGENT = 0;
const A = 1;
const B = 2;

const { header, life, msg, render } = sequence({
  name: "MachineSpeed",
  lanes: ["agent", "region A", "region B"],
  first: 8,
  gap: 30,
});

// cyan: the key. amber: replication. red: the request that fails.
const LINES = render([
  ...header(),
  life(),
  msg("#mint", AGENT, A, "create access key", "cyan"),
  msg("#key", A, AGENT, "tid_… + secret", "cyan"),
  msg("#use", AGENT, B, "PUT with tid_…", "cyan"),
  msg("#nope", B, AGENT, "403 InvalidAccessKeyId", "red"),
  msg("#repl", A, B, "replicate the key", "amber"),
  life(),
]);

const ALL = allTags(LINES);

const STEPS = [
  {
    show: ["mint", "key"],
    caption: "an agent makes an access key, and region A answers",
    ms: 2600,
  },
  {
    show: ["use"],
    caption: "milliseconds later, it uses that key in region B",
    ms: 2600,
  },
  {
    show: ["nope"],
    caption: "region B has never heard of that key",
    ms: 2800,
  },
  {
    show: ["repl"],
    caption: "replication lands, but the request already failed",
    ms: 2800,
  },
  // The figure as a still, which is where it stops.
  {
    show: ALL,
    focus: ALL,
    caption: "replication is fast. it is not faster than a machine",
    ms: 4000,
  },
];

const LABEL = "FIG 04";
const TITLE = "at machine speed, the request beats replication";

// 42rem is Tailwind's max-w-2xl; the site does not ship Tailwind, so the
// value is inlined. Auto side margins center the block in the column.
const WRAP_STYLE = { maxWidth: "42rem", margin: "0 auto" };

export default function MachineSpeed({
  label = LABEL,
  title = TITLE,
  fontSize,
}) {
  return (
    <div style={WRAP_STYLE}>
      <AnimatedAsciiFigure
        label={label}
        title={title}
        lines={LINES}
        steps={STEPS}
        fontSize={fontSize}
      />
    </div>
  );
}
