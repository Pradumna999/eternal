/**
 * Patch Next.js ResponseCache so it never hands one request's pending render
 * promise to another request.
 *
 * Upstream context:
 *   https://github.com/opennextjs/opennextjs-cloudflare/issues/1550
 *   https://github.com/opennextjs/opennextjs-cloudflare/pull/1554
 *
 * On Cloudflare Workers, a promise can only settle in the request context that
 * created it. If a page render is cancelled (for example by a resource limit),
 * the shared pending promise never settles; every later request that joins it
 * fails with "This promise was created by a request that has since ended" and
 * keeps failing until the isolate is recycled.
 *
 * The patch disables cross-request joining in Batcher.batch. Each request does
 * its own work, as requests already do across isolates. It runs after
 * `opennextjs-cloudflare build` and before `deploy` / `upload` / `preview`.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(".open-next");
const EXTENSIONS = new Set([".js", ".mjs", ".cjs"]);

// Matches readable and minified Batcher.batch code, including a braced if:
//   let pending = this.pending.get(cacheKey); if (pending) return pending;
//   const pending = this.pending.get(cacheKey);\nif (pending) {\n  return pending;\n}
//   let n10=this.pending.get(r10);if(n10)return n10;
const PENDING_SHARE =
  /(let|const|var)\s+([A-Za-z_$][\w$]*)\s*=\s*this\.pending\.get\(([^)]*)\)\s*;\s*if\s*\(\2\)\s*(?:\{\s*return\s+\2\s*;?\s*\}|return\s+\2\s*;)/g;

async function collectFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await collectFiles(full)));
    else if (entry.isFile() && EXTENSIONS.has(path.extname(entry.name))) files.push(full);
  }
  return files;
}

const files = await collectFiles(ROOT);
let patched = 0;
let remaining = 0;

for (const file of files) {
  let source = await readFile(file, "utf8");
  if (!source.includes("this.pending.get(")) continue;

  let count = 0;
  source = source.replace(PENDING_SHARE, (_match, keyword, variable) => {
    count += 1;
    return `${keyword} ${variable}=void 0;`;
  });

  if (count > 0) {
    await writeFile(file, source, "utf8");
    patched += count;
    console.log(
      `[patch-opennext] disabled cross-request batch join (${count}) in ${path.relative(ROOT, file)}`,
    );
  }

  remaining += (source.match(/this\.pending\.get\(/g) ?? []).length;
}

if (remaining > 0) {
  throw new Error(
    `[patch-opennext] ${remaining} this.pending.get() call(s) still exist in the built server. Update the patch for this OpenNext/Next version.`,
  );
}

if (patched === 0) {
  console.log(
    "[patch-opennext] no shared ResponseCache batcher found; the installed OpenNext version may already include the fix.",
  );
} else {
  console.log(
    `[patch-opennext] patched ${patched} ResponseCache batcher(s). Cross-request renders now run per request.`,
  );
}
