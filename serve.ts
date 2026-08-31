// Production server for the static barbershop site.
//
// Serves the files in ./www on port 3000 (the team's one public surface):
// static assets with correct MIME types, "/" -> index.html, and extensionless
// paths (e.g. /book) mapped to their .html file. Port 3000 is the ONLY public
// surface, so this MUST bind 0.0.0.0:3000 — never read PORT/HOST from the
// environment (a stray env var would silently move the site off the public
// port). Restart it anytime with `bun run publish`.
//
// Starting a new instance supersedes the old one: it frees the port no matter
// which user owns the current server (publish may run as a different user than
// the one that started the previous server), so publish never collides with an
// already-running server. Every sandbox user has passwordless sudo, so the
// takeover works across user boundaries.

import { join, normalize, extname } from "node:path";

const PORT = 3000;
const HOST = "0.0.0.0";
const WEB_ROOT = join(import.meta.dir, "www");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
};

// Free PORT regardless of which user owns the current listener. lsof runs under
// sudo so it can see (and the kill can signal) a process owned by another user;
// the loop waits for the socket to actually release before we bind.
const freePort =
  `for _ in $(seq 1 25); do ` +
  `pids=$(lsof -t -iTCP:${String(PORT)} -sTCP:LISTEN 2>/dev/null || true); ` +
  `if [ -z "$pids" ]; then exit 0; fi; ` +
  `kill $pids 2>/dev/null || true; sleep 0.2; ` +
  `done`;

// Resolve a request path to a file inside WEB_ROOT, or null when unsafe/missing.
// Rejects traversal (".."), dotfiles, and anything outside www/.
function resolveFile(urlPath: string): string | null {
  let p = urlPath.split("?")[0];
  if (p.endsWith("/")) p += "index.html";
  if (p === "") p = "index.html";
  // Extensionless path -> try the .html version (e.g. /book -> /book.html).
  const hasExt = extname(p) !== "";
  if (!hasExt && !p.endsWith(".html")) {
    const withHtml = p + ".html";
    const f = normalize(join(WEB_ROOT, withHtml));
    if (f.startsWith(WEB_ROOT + "/")) return f; // existence checked by caller
  }
  const file = normalize(join(WEB_ROOT, p));
  if (!file.startsWith(WEB_ROOT + "/")) return null; // traversal guard
  return file;
}

// Take over the port, re-freeing and retrying if another publish grabbed it in
// the gap between freeing and binding (last publish wins). Bun.serve throws
// EADDRINUSE synchronously, so without this a raced publish would die while the
// shell already reported success.
for (let attempt = 1; ; attempt++) {
  await Bun.$`sudo sh -c ${freePort}`.quiet().nothrow();
  try {
    Bun.serve({
      port: PORT,
      hostname: HOST,
      async fetch(req) {
        const { pathname } = new URL(req.url);
        const file = resolveFile(pathname);
        if (!file || !(await Bun.file(file).exists())) {
          return new Response("Not found", { status: 404 });
        }
        const f = Bun.file(file);
        return new Response(f, {
          headers: {
            "content-type": MIME[extname(file).toLowerCase()] ?? "application/octet-stream",
            "cache-control":
              extname(file) === ".html" ? "no-cache" : "public, max-age=604800",
          },
        });
      },
    });
    break;
  } catch (err) {
    if (attempt >= 10) throw err;
    await Bun.sleep(200);
  }
}

console.log(`barbershop site serving on http://${HOST}:${String(PORT)}`);
