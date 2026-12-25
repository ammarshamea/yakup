import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

const nested = "out/solutions/__next.solutions/__PAGE__.txt";
const dotted = "out/solutions/__next.solutions.__PAGE__.txt";

function listFiles(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) listFiles(path, acc);
    else acc.push(path.replaceAll("\\", "/"));
  }
  return acc;
}

if (existsSync(nested)) {
  mkdirSync(dirname(dotted), { recursive: true });
  copyFileSync(nested, dotted);
  console.log(`copied ${nested} -> ${dotted}`);
} else if (existsSync(dotted)) {
  console.log(`RSC payload already present: ${dotted}`);
} else {
  const found = listFiles("out").filter((path) => path.endsWith("__PAGE__.txt"));
  const match = found.find((path) => path.includes("solutions") && path.includes("__next.solutions"));
  if (!match) {
    throw new Error(`Missing export payload: ${nested}\nFound: ${found.join(", ") || "(none)"}`);
  }
  mkdirSync(dirname(dotted), { recursive: true });
  copyFileSync(match, dotted);
  console.log(`copied ${match} -> ${dotted}`);
}
