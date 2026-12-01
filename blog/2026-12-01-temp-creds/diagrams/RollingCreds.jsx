// FIG 04 — credentials that roll over before they run out
//
// Hand-written animated figure. var/temp-creds-diagrams.mjs does NOT generate
// this file; it only re-exports it from index.js and checks every frame of it.
// Columns come from ./seq, which places every cell at an absolute column.

import { AnimatedAsciiFigure } from "@site/src/components/AnimatedAsciiFigure";
import { sequence, allTags } from "./seq";

const SERVICE = 0;
const BROKER = 1;
const TIGRIS = 2;

const { header, life, msg, note, render } = sequence({
  name: "RollingCreds",
  lanes: ["service", "cred broker", "Tigris"],
  first: 8,
  gap: 30,
});

// cyan: minting and handing over. green: the credential in use. red: expiry.
const LINES = render([
  ...header(),
  life(),
  msg("#mint1", BROKER, TIGRIS, "mint, valid 1h", "cyan"),
  msg("#cred1", TIGRIS, BROKER, "cred #1", "cyan"),
  msg("#give1", BROKER, SERVICE, "cred #1", "cyan"),
  msg("#use1", SERVICE, TIGRIS, "S3 calls with cred #1", "green"),
  life(),
  note("#later", BROKER, "45 minutes later", "gray"),
  msg("#mint2", BROKER, TIGRIS, "mint, valid 1h", "cyan"),
  msg("#cred2", TIGRIS, BROKER, "cred #2", "cyan"),
  msg("#give2", BROKER, SERVICE, "cred #2", "cyan"),
  msg("#use2", SERVICE, TIGRIS, "S3 calls with cred #2", "green"),
  life(),
  note("#exp", TIGRIS, "cred #1 expires", "red", "left"),
  life(),
]);

const ALL = allTags(LINES);

const STEPS = [
  {
    show: ["mint1", "cred1"],
    caption: "the broker mints a credential that is good for one hour",
    ms: 2600,
  },
  {
    show: ["give1", "use1"],
    caption: "the service uses it like any other access key",
    ms: 2600,
  },
  {
    show: ["later", "mint2", "cred2"],
    caption: "before it runs out, the broker mints the next one",
    ms: 2800,
  },
  {
    show: ["give2", "use2"],
    caption: "the service switches over without a restart",
    ms: 2600,
  },
  {
    show: ["exp"],
    caption: "the old credential expires on its own. nobody has to revoke it",
    ms: 2800,
  },
  // The figure as a still, which is where it stops.
  {
    show: ALL,
    focus: ALL,
    caption: "no credential the service holds is ever more than an hour old",
    ms: 4000,
  },
];

const LABEL = "FIG 04";
const TITLE = "credentials that roll over before they run out";

// 42rem is Tailwind's max-w-2xl; the site does not ship Tailwind, so the
// value is inlined. Auto side margins center the block in the column.
const WRAP_STYLE = { maxWidth: "42rem", margin: "0 auto" };

export default function RollingCreds({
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
