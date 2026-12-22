// Run axe accessibility checks on key pages of the built site.
// Fails on serious or critical issues; lists minor ones.
// Usage: node scripts/a11y.mjs [/extra/page/ ...]
import { serve, pages, load } from "./serve.mjs";

const [{ chromium }, { default: AxeBuilder }] =
  await load("playwright", "@axe-core/playwright");

const site = await serve();
const browser = await chromium.launch();
const page = await browser.newPage();
let blocking = 0;

for (const path of pages()) {
  const res = await page.goto(site.url + path);
  if (!res || !res.ok()) {
    console.log(`SKIP  ${path} (${res ? res.status() : "no response"})`);
    continue;
  }
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  if (!violations.length) {
    console.log(`PASS  ${path}`);
    continue;
  }
  console.log(`\n${path}`);
  for (const v of violations) {
    const bad = ["serious", "critical"].includes(v.impact);
    if (bad) blocking++;
    console.log(`  ${bad ? "FAIL" : "warn"} [${v.impact}] ${v.id}: ` +
      `${v.help} (${v.nodes.length})`);
    for (const n of v.nodes.slice(0, 3)) {
      console.log(`       ${n.target.join(" ")}`);
    }
  }
}

await browser.close();
site.close();
console.log(blocking ? `\n${blocking} blocking issues.` : "\nNo blocking issues.");
process.exit(blocking ? 1 : 0);
