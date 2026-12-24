// Serves the static export (the `out` folder) like the cPanel Apache setup,
// so the production build can be tested locally before uploading.
// No dependencies: Node.js built-ins only.
//
//   node scripts/serve-out.mjs            -> serves ./out on http://localhost:4000
//   node scripts/serve-out.mjs out-inline 4001
//
// Mirrors deploy/htaccess-for-cpanel.txt: 404.html for unknown paths (with a
// real 404 status), gzip for text files, a PNG content type for the
// extension-less opengraph-image, long caching for /_next/static/.

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve(process.argv[2] ?? "out");
const port = Number(process.argv[3] ?? 4000);

const types = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};
const compressible = /^(text\/|application\/(javascript|json|xml)|image\/svg)/;

async function findFile(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split("?")[0])).replace(/^([/\\])+/, "");
  const full = join(root, clean);
  if (!full.startsWith(root + sep) && full !== root) return null; // no ../ escapes
  for (const candidate of [full, join(full, "index.html"), full + ".html"]) {
    try {
      if ((await stat(candidate)).isFile()) return candidate;
    } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  let file = await findFile(req.url ?? "/");
  let status = 200;
  if (!file) {
    file = join(root, "404.html");
    status = 404;
  }
  const body = await readFile(file);
  const name = file.split(sep).pop();
  const type = name === "opengraph-image" ? "image/png" : (types[extname(file)] ?? "application/octet-stream");
  const headers = { "Content-Type": type };
  headers["Cache-Control"] = req.url?.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "no-cache";
  let out = body;
  if (compressible.test(type) && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "")) {
    out = gzipSync(body);
    headers["Content-Encoding"] = "gzip";
  }
  headers["Content-Length"] = out.length;
  res.writeHead(status, headers);
  res.end(req.method === "HEAD" ? undefined : out);
}).listen(port, () => {
  console.log(`Serving ${root} on http://localhost:${port}  (Ctrl+C to stop)`);
});
