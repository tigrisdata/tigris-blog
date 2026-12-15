import React from "react";
import { AsciiFigure } from "@site/src/components/AsciiFigure";

const path = "/getting-started.md";
const border = "─".repeat(path.length + 2);
const stem = " ".repeat(3);
const lines = [
  [`┌${border}┐`],
  ["│ ", ["green", path], " │"],
  [`└──┬${"─".repeat(border.length - 3)}┘`],
  [stem, "├─ Browser"],
  [stem, "│  └─ ", ["cyan", "HTML + navigation"]],
  [stem, "└─ Accept: text/markdown"],
  [stem, "   └─ ", ["cyan", "Original .md file"]],
];

export default function Representations() {
  return (
    <AsciiFigure label="FIG 01" title="One URL, two responses" lines={lines} />
  );
}
