#!/usr/bin/env node
/* ── ONE FILE FOR MANY, IN VERCEL'S COPY ONLY (23 Dec 2026) ──
   The homepage (public/lab/density/crossref2.html) names about 90 small
   scripts and sheets, each served max-age=0. This runs after minify-lab.mjs
   on Vercel and joins them into a few files named by a hash of what is in
   them (/lab/built/<name>.<hash>.js), so they can be kept for a year, and
   points the built copy of the page at those. The files keep their own
   names beside them, so every other page that loads one still finds it.

   What it joins: a run of <script src> or <link> tags with nothing but
   space or comments between them, and a list of paths inside an inline
   script (["/lab/a.js", "/lab/b.js"], or css.push("/lab/a.css", ...)).
   An inline script ends a run, so the order things run in is the page's
   own. Each script stays in its own try, so one that throws does not stop
   the next (the error is still reported).

   The page is written last, so if this fails partway the page still names
   the single files and the site works as it did. The files in the repo and
   the dev server are untouched. --strip drops the page's HTML comments.

       node scripts/bundle-lab.mjs --public <dir> --out <dir>   (a test copy)
       node scripts/bundle-lab.mjs                              (on Vercel, in place)
*/
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto"; import { createRequire } from "node:module";
const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? path.resolve(process.argv[i + 1]) : null; };
const ROOT = arg("--root") || process.cwd(), PUB = arg("--public") || path.join(ROOT, "public"), BASE = arg("--base") || PUB, OUT = arg("--out") || PUB;
if (!process.env.VERCEL && !arg("--out")) { console.log("bundle-lab: not a Vercel build, nothing done"); process.exit(0); }
const STRIP = process.argv.includes("--strip");
let ts; try { ts = createRequire(path.join(ROOT, "package.json"))("typescript"); } catch { console.log("bundle-lab: typescript is not installed, nothing done"); process.exit(0); }

const PAGE = "/lab/density/crossref2.html", DIR = "/lab/built/";
const find = (u) => [PUB, BASE].map((d) => path.join(d, u)).find((f) => fs.existsSync(f));
const made = new Map(), report = [];

/* what cannot go in a try block with others: a file whose top level holds let, const or class (they would stop being shared)
   or that opens with "use strict" (the string would do nothing there) */
function plain(u, src) {
  const f = ts.createSourceFile(u, src, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS);
  if (f.parseDiagnostics.length) return "does not parse";
  for (const [i, n] of f.statements.entries()) {
    if (ts.isVariableStatement(n) && n.declarationList.flags & ts.NodeFlags.BlockScoped) return "top-level let/const";
    if (ts.isClassDeclaration(n)) return "top-level class";
    if (i === 0 && ts.isExpressionStatement(n) && ts.isStringLiteral(n.expression)) return "strict mode";
    if (ts.isImportDeclaration(n) || ts.isExportDeclaration(n)) return "a module";
  }
  if (/document\.currentScript/.test(src)) return "reads document.currentScript";
  return "";
}
function bundle(list, name) {
  const css = list[0].endsWith(".css"), key = list.join("|"); if (made.has(key)) return made.get(key);
  const parts = [];
  for (const u of list) {
    const f = find(u); if (!f) { report.push("left alone, missing: " + u); return null; }
    let src = fs.readFileSync(f, "utf8").replace(/^﻿/, "");
    if (css) {
      if (/@import|@charset|@namespace/.test(src) || [...src.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))/g)].some((m) => !/^(data:|\/|https?:|#|%23)/.test(m[1] ?? m[2] ?? m[3]))) { report.push("left alone, @import or a relative url(): " + u); return null; }
      let d = 0; for (const c of src.replace(/\/\*[\s\S]*?\*\//g, "").replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, "")) d += c === "{" ? 1 : c === "}" ? -1 : 0;
      if (d) { report.push("left alone, unbalanced braces: " + u); return null; }
      parts.push(src);
    } else {
      const why = list.length > 1 && plain(u, src); if (why) { report.push("run left alone, " + why + ": " + u); return null; }
      src = src.replace(/\n?\/\/# sourceMappingURL=.*\s*$/, "");
      parts.push(list.length > 1 ? "try{" + src + "\n}catch(e){reportError(e)}" : src);
    }
  }
  const body = parts.join("\n"), hash = crypto.createHash("sha256").update(body).digest("hex").slice(0, 10);
  const url = DIR + name + "." + hash + (css ? ".css" : ".js");
  fs.mkdirSync(path.join(OUT, DIR), { recursive: true }); fs.writeFileSync(path.join(OUT, url), body);
  report.push(url + "  " + list.length + " files, " + Math.round(body.length / 1024) + " KB"); made.set(key, url); return url;
}
const stem = (u) => path.basename(u).replace(/\.(js|css)$/, "");
let html = fs.readFileSync(find(PAGE), "utf8");
/* a bundle that is gone (a deploy landed between the page and its files): fetch the page again, at most once a minute
   (once a session left a tab that had lived through two deploys on the old study pages, 30 Dec 2026) */
const AGAIN = `<script>addEventListener("error",function(e){var u=e.target&&(e.target.src||e.target.href)||"";if(u.indexOf("${DIR}")>0&&!(Date.now()-sessionStorage.rhb<6e4)){sessionStorage.rhb=Date.now();location.reload()}},true)</script>`;
const urls = (s) => [...s.matchAll(/["'](\/lab\/[^"'?#]+\.(?:js|css))["']/g)].map((m) => m[1]);
/* the page as pieces: comments, scripts, links and the rest, so a run is only ever tags that really stand together */
const parts = html.split(/(<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<link\b[^>]*>)/);
const kind = (p) => { let m;
  if (/^\s*$/.test(p)) return ["gap"];
  if (p.startsWith("<!--")) return [p === "<!--card-->" ? "stop" : "gap"];
  if ((m = /^<script src="(\/lab\/[^"?]+\.js)"( fetchpriority="low")?(?: onerror="this\.remove\(\)")?><\/script>$/.exec(p))) return ["js", m[1], m[2] || ""];
  if ((m = /^<link rel="stylesheet" href="(\/lab\/[^"?]+\.css)"( fetchpriority="low")?(?: onerror="this\.remove\(\)")?>$/.exec(p))) return ["css", m[1], m[2] || ""];
  return [/^<script>/.test(p) ? "inline" : "stop"]; };
const out = []; let run = null, n = 0, tags = 0;
const flush = () => { if (!run) return; const { k, list, low, gaps } = run; run = null;
  const b = bundle(list, (k === "js" ? "s" : "c") + ++n + "-" + stem(list[list.length - 1]));
  const tag = (u, x) => (k === "js" ? `<script src="${u}"${x}></script>` : `<link rel="stylesheet" href="${u}"${x}>`);
  out.push(b ? tag(b, low) : list.map((u) => tag(u, low)).join("\n"), ...gaps); };
for (const p of parts) { const [k, u, low] = kind(p);
  if (k === "gap") { run ? run.gaps.push(p) : out.push(p); continue; }
  if (run && (run.k !== k || run.low !== low)) flush(); /* a file asked for quietly is joined with its own kind */
  if (k === "js" || k === "css") { tags++; run ? run.list.push(u) : (run = { k, list: [u], low, gaps: [] }); continue; }
  /* a list in an inline script becomes a list of one; then the names left standing alone */
  if (k === "inline") { const str = `"/lab/[^"?]+\\.(?:js|css)"`;
    out.push(p.replace(new RegExp(`(\\[|\\.push\\()\\s*(${str}(?:\\s*,\\s*${str})*)\\s*(\\]|\\))`, "g"), (m, a, l, z) => { const u = [...new Set(urls(l))], b = bundle(u, "x-" + stem(u[u.length - 1])); return b ? a + '"' + b + '"' + z : m; })
      .replace(new RegExp(str, "g"), (m) => { const u = m.slice(1, -1); if (u.startsWith(DIR)) return m; const b = bundle([u], "x-" + stem(u)); return b ? '"' + b + '"' : m; }));
    continue; }
  out.push(p);
}
flush(); html = out.join("");
html = html.replace(/(<meta name="viewport"[^>]*>)/, (x) => x + "\n" + AGAIN);
if (STRIP) html = html.replace(/<!--(?!card)[\s\S]*?-->\n?/g, "");
fs.mkdirSync(path.dirname(path.join(OUT, PAGE)), { recursive: true }); fs.writeFileSync(path.join(OUT, PAGE), html);
console.log("bundle-lab:\n  " + report.join("\n  "));
