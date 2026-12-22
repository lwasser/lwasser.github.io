// Shared helpers for the browser checks: serve public/ and list key pages.
// No dependencies beyond Node.
import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, readdirSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = new URL("../public/", import.meta.url).pathname;
const TYPES = {
  ".html": "text/html", ".css": "text/css", ".js": "text/javascript",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".json": "application/json",
  ".woff2": "font/woff2", ".xml": "application/xml",
};

// Start a static server on a free port. Returns { url, close }.
export function serve() {
  if (!existsSync(ROOT)) {
    throw new Error("public/ not found. Run scripts/build.sh first.");
  }
  const server = createServer((req, res) => {
    let path = join(ROOT, decodeURIComponent(req.url.split("?")[0]));
    if (existsSync(path) && statSync(path).isDirectory()) {
      path = join(path, "index.html");
    }
    if (!existsSync(path)) {
      res.writeHead(404);
      return res.end("Not found");
    }
    res.writeHead(200, {
      "Content-Type": TYPES[extname(path)] || "application/octet-stream",
    });
    res.end(readFileSync(path));
  });
  return new Promise((resolve) => {
    server.listen(0, () => resolve({
      url: `http://localhost:${server.address().port}`,
      close: () => server.close(),
    }));
  });
}

// Key pages to check. Pass extra paths on the command line to add more.
export function pages() {
  const list = ["/", "/blog/", "/fitness/", "/plants/", "/license/"];
  const post = firstPost();
  if (post) list.splice(2, 0, post);
  return [...list, ...process.argv.slice(2)];
}

function firstPost() {
  const blog = join(ROOT, "blog");
  if (!existsSync(blog)) return null;
  for (const year of readdirSync(blog).sort().reverse()) {
    const dir = join(blog, year);
    if (!statSync(dir).isDirectory()) continue;
    for (const slug of readdirSync(dir)) {
      if (existsSync(join(dir, slug, "index.html"))) {
        return `/blog/${year}/${slug}/`;
      }
    }
  }
  return null;
}

// Import Playwright (and optional extras) or exit with install help.
export async function load(...mods) {
  try {
    return await Promise.all(mods.map((m) => import(m)));
  } catch {
    console.error("Missing dev dependencies. Install with:\n" +
      "  npm i -D playwright @axe-core/playwright\n" +
      "  npx playwright install chromium");
    process.exit(2);
  }
}
