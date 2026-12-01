// The Dinner Table Argument Line — one sharp, unpopular food opinion.
// A guest blurts this mid-meal: mashed potatoes, the sacred side dish,
// are really just baby food that grew up, hired a publicist, and got a
// gravy budget. Everyone at the table has a stake in it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

type ArgumentConfig = {
  // Note: the gate counts characters, so the em dash counts as one.
  opinionText: string;
  maxChars: number;
  minChars: number;
  outPath: string;
};

const argumentConfig: ArgumentConfig = {
  opinionText:
    "Mashed potatoes are just baby food with better PR and a gravy budget.",
  maxChars: 180,
  minChars: 1,
  outPath: process.argv[2] ?? "/output/entry.txt",
};

function validate(candidate: string, cfg: ArgumentConfig): string {
  const trimmed = candidate.trim();
  if (trimmed.length < cfg.minChars) {
    throw new Error(`entry is empty after trimming (min ${cfg.minChars} char)`);
  }
  if ([...trimmed].length > cfg.maxChars) {
    throw new Error(
      `entry is ${[...trimmed].length} chars, over the ${cfg.maxChars} cap`,
    );
  }
  if (!/\S/.test(trimmed)) {
    throw new Error("entry must contain non-whitespace text");
  }
  // Guard: a dinner-table opinion is one sentence — reject a second one.
  if ((trimmed.match(/\./g) ?? []).length > 1) {
    throw new Error("entry must be a single sentence");
  }
  if (/[\r\n]/.test(candidate)) {
    throw new Error("entry must be a single line");
  }
  return trimmed;
}

function serveOpinion(cfg: ArgumentConfig): void {
  const line = validate(cfg.opinionText, cfg);
  const target = resolve(cfg.outPath);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, line, "utf8");
  console.log(`wrote ${[...line].length} chars to ${target}`);
}

serveOpinion(argumentConfig);
