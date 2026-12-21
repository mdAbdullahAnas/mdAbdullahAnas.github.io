import { constants } from "node:fs";
import { copyFile, readFile, readdir } from "node:fs/promises";
import path from "node:path";

// Some exports nest segment payloads while the router requests dot-separated names.
// Preserve both paths and fail on conflicts.
const root = path.resolve("out");
let copied = 0;
async function flatten(dir, route) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const source = path.join(dir, entry.name);
    if (entry.isDirectory()) { await flatten(source, route); continue; }
    if (!entry.isFile() || !entry.name.endsWith(".txt")) continue;
    const target = path.join(route, path.relative(route, source).split(path.sep).join("."));
    try {
      await copyFile(source, target, constants.COPYFILE_EXCL);
      copied++;
    } catch (error) {
      if (error.code !== "EEXIST") throw error;
      const [original, existing] = await Promise.all([readFile(source), readFile(target)]);
      if (!original.equals(existing)) throw new Error(`Conflicting segment alias: ${target}`);
    }
  }
}
async function visit(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const child = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) await flatten(child, dir);
    else if (entry.name !== "_next") await visit(child);
  }
}
await visit(root);
console.log(`Prepared ${copied} static segment aliases`);
