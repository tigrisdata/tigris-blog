// FIG 01 — one fork, one credential, one agent run
//
// Hand-written animated figure. var/temp-creds-diagrams.mjs does NOT generate
// this file; it only re-exports it from index.js and checks every frame of it.
// Columns come from ./seq, which places every cell at an absolute column.

import { AnimatedAsciiFigure } from "@site/src/components/AnimatedAsciiFigure";
import { sequence, allTags } from "./seq";

const RUNTIME = 0;
const TIGRIS = 1;
const AGENT = 2;

const { header, life, msg, render } = sequence({
  name: "ForkRun",
  lanes: ["runtime", "Tigris", "agent"],
  first: 8,
  gap: 30,
});

// cyan: the credential. green: what it allows. red: what it does not.
const LINES = render([
  ...header(),
  life(),
  msg("#fork", RUNTIME, TIGRIS, "fork models as run-42", "cyan"),
  msg("#mint", RUNTIME, TIGRIS, "mint cred: run-42, 1h", "cyan"),
  msg("#cred", TIGRIS, RUNTIME, "tsid + tssec + token", "cyan"),
  msg(
    "#handoff",
    RUNTIME,
    AGENT,
    "start the agent with the credential",
    "cyan"
  ),
  life(),
  msg("#put", AGENT, TIGRIS, "PUT run-42/out.json", "green"),
  msg("#putOk", TIGRIS, AGENT, "200 OK", "green"),
  msg("#peek", AGENT, TIGRIS, "GET models/weights", "red"),
  msg("#peekNo", TIGRIS, AGENT, "403 AccessDenied", "red"),
  life(),
  msg("#del", RUNTIME, TIGRIS, "delete fork run-42", "red"),
  msg("#late", AGENT, TIGRIS, "PUT run-42/late.json", "red"),
  msg("#lateNo", TIGRIS, AGENT, "403, fork is gone", "red"),
  life(),
]);

const ALL = allTags(LINES);

const STEPS = [
  {
    show: ["fork"],
    caption: "the runtime forks the models bucket for this one run",
    ms: 2400,
  },
  {
    show: ["mint", "cred"],
    caption: "it mints a temporary credential scoped to the fork, good for 1h",
    ms: 2800,
  },
  {
    show: ["handoff"],
    caption: "the agent gets that credential and nothing else",
    ms: 2400,
  },
  {
    show: ["put", "putOk"],
    caption: "inside the fork, the agent can do its job",
    ms: 2600,
  },
  {
    show: ["peek", "peekNo"],
    caption: "outside the fork, the credential gets it nothing",
    ms: 2800,
  },
  {
    show: ["del"],
    caption: "the run ends, so the runtime deletes the fork",
    ms: 2400,
  },
  {
    show: ["late", "lateNo"],
    caption: "the credential died with the fork",
    ms: 2800,
  },
  // The figure as a still, which is where it stops.
  {
    show: ALL,
    focus: ALL,
    caption: "one fork, one credential, one run, and nothing left to revoke",
    ms: 4000,
  },
];

const LABEL = "FIG 01";
const TITLE = "one fork, one credential, one agent run";

// 42rem is Tailwind's max-w-2xl; the site does not ship Tailwind, so the
// value is inlined. Auto side margins center the block in the column.
const WRAP_STYLE = { maxWidth: "42rem", margin: "0 auto" };

export default function ForkRun({ label = LABEL, title = TITLE, fontSize }) {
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
