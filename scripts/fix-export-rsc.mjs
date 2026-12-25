import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const copies = [
  ["out/solutions/__next.solutions/__PAGE__.txt", "out/solutions/__next.solutions.__PAGE__.txt"],
];

for (const [from, to] of copies) {
  if (!existsSync(from)) {
    throw new Error(`Missing export payload: ${from}`);
  }
  mkdirSync(dirname(to), { recursive: true });
  copyFileSync(from, to);
  console.log(`copied ${from} -> ${to}`);
}
