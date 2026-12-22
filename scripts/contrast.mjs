// Check WCAG contrast for the text/background pairs of the palette in
// [params.theme.colors] in hugo.toml. No dependencies.
// Usage: node scripts/contrast.mjs
import { readFileSync } from "node:fs";

// [foreground, background, minimum ratio, what it is]
const PAIRS = [
  ["gray900", "gray50", 4.5, "headings on page"],
  ["gray900", "white", 4.5, "headings on cards"],
  ["gray700", "gray50", 4.5, "body text on page"],
  ["gray700", "white", 4.5, "body text on cards"],
  ["gray600", "gray50", 4.5, "meta text on page"],
  ["gray600", "white", 4.5, "meta text on cards"],
  ["gray500", "gray50", 4.5, "muted text on page"],
  ["link", "gray50", 4.5, "links on page"],
  ["link", "white", 4.5, "links on cards"],
  ["linkHover", "gray50", 4.5, "hovered links"],
  ["white", "primary", 4.5, "button labels"],
  ["white", "primaryDark", 4.5, "hovered button labels"],
  ["white", "accent", 4.5, "accent button labels"],
  ["heroText", "heroBg", 4.5, "banner text"],
  ["linkOnDark", "heroBg", 4.5, "links on banners"],
  ["gray900", "secondary", 4.5, "text on highlights"],
  ["neutral", "gray50", 3, "icons and dividers"],
];

function readColors(path) {
  const toml = readFileSync(path, "utf8");
  const section = toml.split(/^\s*\[params\.theme\.colors\]\s*$/m)[1];
  if (!section) throw new Error("No [params.theme.colors] in " + path);
  const colors = {};
  for (const line of section.split("\n")) {
    if (/^\s*\[/.test(line)) break;
    const m = line.match(/^\s*(\w+)\s*=\s*"(#[0-9a-fA-F]{6})"/);
    if (m) colors[m[1]] = m[2];
  }
  return colors;
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const colors = readColors(new URL("../hugo.toml", import.meta.url));
let failed = 0;
for (const [fg, bg, min, label] of PAIRS) {
  if (!colors[fg] || !colors[bg]) {
    console.log(`SKIP  ${fg} on ${bg}: not set in hugo.toml`);
    continue;
  }
  const r = ratio(colors[fg], colors[bg]);
  const ok = r >= min;
  if (!ok) failed++;
  const tag = ok ? "PASS" : "FAIL";
  console.log(`${tag}  ${r.toFixed(1)}:1 (min ${min})  ${fg} on ${bg}` +
    `  (${label})`);
}
console.log(failed ? `\n${failed} pairs fail.` : "\nAll pairs pass.");
process.exit(failed ? 1 : 0);
