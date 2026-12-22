// Screenshot key pages at common widths and fail on horizontal overflow.
// Screenshots go to _law_tests/screenshots/ (not committed).
// Usage: node scripts/responsive.mjs [/extra/page/ ...]
import { mkdirSync } from "node:fs";
import { serve, pages, load } from "./serve.mjs";

const WIDTHS = [320, 375, 640, 768, 1024, 1280, 1536];
const OUT = new URL("../_law_tests/screenshots/", import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const [{ chromium }] = await load("playwright");
const site = await serve();
const browser = await chromium.launch();
let failed = 0;

for (const path of pages()) {
  const name = path.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home";
  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const res = await page.goto(site.url + path);
    if (!res || !res.ok()) {
      await page.close();
      continue;
    }
    // Elements wider than the viewport cause sideways scrolling.
    const wide = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth <= vw) return [];
      return [...document.querySelectorAll("body *")]
        .filter((el) => el.getBoundingClientRect().right > vw + 1)
        .slice(0, 5)
        .map((el) => el.tagName.toLowerCase() +
          (el.className && typeof el.className === "string"
            ? "." + el.className.trim().split(/\s+/).join(".") : ""));
    });
    await page.screenshot({ path: `${OUT}${name}-${width}.png`,
      fullPage: true });
    await page.close();
    if (wide.length) {
      failed++;
      console.log(`FAIL  ${path} @ ${width}px overflows: ${wide.join(", ")}`);
    }
  }
  console.log(`done  ${path}`);
}

await browser.close();
site.close();
console.log(`\nScreenshots: ${OUT}`);
console.log(failed ? `${failed} overflow issues.` : "No overflow.");
process.exit(failed ? 1 : 0);
