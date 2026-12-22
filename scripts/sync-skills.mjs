// Copies the canonical skills from .agents/skills to the folders other agents read.
// Run after editing a skill:  node scripts/sync-skills.mjs
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const source = join(process.cwd(), ".agents", "skills");
const targets = [
  join(process.cwd(), ".claude", "skills"), // Claude Code
];

if (!existsSync(source)) {
  console.error(`Missing ${source} - run this from the repository root.`);
  process.exit(1);
}

for (const target of targets) {
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
  console.log(`Synced skills -> ${target}`);
}
