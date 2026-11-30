// FIG 03 — at human speed, replication wins the race
//
// Hand-written animated figure. var/temp-creds-diagrams.mjs does NOT generate
// this file; it only re-exports it from index.js and checks every frame of it.
// Columns come from ./seq, which places every cell at an absolute column.
// FIG 04 (MachineSpeed) uses the same lanes and geometry on purpose, so the
// two read as the same race with a different runner.

import { AnimatedAsciiFigure } from "@site/src/components/AnimatedAsciiFigure";
import { sequence, allTags } from "./seq";

const YOU = 0;
const A = 1;
const B = 2;

const { header, life, msg, note, render } = sequence({
  name: "HumanSpeed",
  lanes: ["you", "region A", "region B"],
  first: 8,
  gap: 30,
});

// cyan: the key. amber: replication. green: the request that works.
const LINES = render([
  ...header(),
  life(),
  msg("#mint", YOU, A, "create access key", "cyan"),
  msg("#key", A, YOU, "tid_… + secret", "cyan"),
  msg("#repl", A, B, "replicate the key", "amber"),
  note("#deploy", YOU, "paste it into config", "gray"),
  note("#deploy", YOU, "open a PR, wait for CI", "gray"),
  note("#deploy", YOU, "deploy, get coffee", "gray"),
  life(),
  msg("#use", YOU, B, "PUT with tid_…", "green"),
  msg("#ok", B, YOU, "200 OK", "green"),
  life(),
]);

const ALL = allTags(LINES);

const STEPS = [
  {
    show: ["mint", "key"],
    caption: "you make an access key, and region A answers",
    ms: 2600,
  },
  {
    show: ["repl"],
    caption: "region A starts copying the key to every other region",
    ms: 2600,
  },
  {
    show: ["deploy"],
    caption: "meanwhile, you spend minutes getting the key into your app",
    ms: 3000,
  },
  {
    show: ["use", "ok"],
    caption: "your first request lands in region B, which has the key by now",
    ms: 3000,
  },
  // The figure as a still, which is where it stops.
  {
    show: ALL,
    focus: ALL,
    caption: "replication finished long before anyone could notice the gap",
    ms: 4000,
  },
];

const LABEL = "FIG 03";
const TITLE = "at human speed, replication wins the race";

// 42rem is Tailwind's max-w-2xl; the site does not ship Tailwind, so the
// value is inlined. Auto side margins center the block in the column.
const WRAP_STYLE = { maxWidth: "42rem", margin: "0 auto" };

export default function HumanSpeed({ label = LABEL, title = TITLE, fontSize }) {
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
