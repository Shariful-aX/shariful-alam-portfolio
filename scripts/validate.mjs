import { readFile, readdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const html = await readFile(resolve(root, "dist", "index.html"), "utf8");
const app = await readFile(resolve(root, "src", "app.js"), "utf8");
const builtApp = await readFile(resolve(root, "dist", "app.js"), "utf8");
new Script(builtApp);
if (/text\/babel|cdn.tailwindcss.com|unpkg.com/.test(html)) throw new Error("Runtime compilation must not be present in the publish build.");
const css = await readFile(resolve(root, "dist", "styles.css"), "utf8");
const required = ["About", "Projects", "Skills", "Experience", "Contact", "Shariful Alam"];
const missing = required.filter((value) => !html.includes(value));
if (missing.length) {
  console.error(`Missing required content: ${missing.join(", ")}`);
  process.exit(1);
}
if ((html.match(/<h1\b/g) || []).length !== 1) {
  console.error("The page must contain exactly one h1 element.");
  process.exit(1);
}
const content = [html, app, builtApp, css].join("\n");
const assets = new Set([...content.matchAll(/["']((?:images|profile|resume)\/[^"']+)["']/g)].map((match) => match[1]));
for (const asset of assets) {
  if (asset.includes("/bone-screw-gallery/") && /\.(png|gif)$/.test(asset)) assets.add(asset.replace(/\.(png|gif)$/, "-thumb.webp"));
  if (asset.includes("/bone-screw-gallery/") && asset.endsWith(".gif")) assets.add(asset.replace(/\.gif$/, "-poster.webp"));
}
for (const asset of [...assets, "favicon.svg", "og-shariful-alam.png"]) {
  if (/\s\d+w(?:,|$)/.test(asset)) continue; // srcset is checked by its individual generated paths.
  const file = await readFile(resolve(root, "dist", asset));
  if (!file.length) throw new Error(`Empty portfolio asset: ${asset}`);
  if (asset.endsWith(".pdf") && file.toString("ascii", 0, 5) !== "%PDF-") throw new Error(`Invalid PDF: ${asset}`);
  if (asset.endsWith(".mp4") && file.toString("ascii", 4, 8) !== "ftyp") throw new Error(`Invalid MP4: ${asset}`);
}
const images = await readdir(resolve(root, "dist/images"));
if (images.includes("countershaft-analysis.png") || content.includes("countershaft-analysis.png")) {
  throw new Error("Publish the countershaft loading diagram without the calculation sheet.");
}
for (const match of builtApp.matchAll(/images\/covers\/[\w.-]+\.webp/g)) await readFile(resolve(root, "dist", match[0]));
for (const id of ["top", "about", "projects", "stack", "experience", "contact", "main-content"]) {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing prerendered navigation destination: ${id}`);
}
const ids = [...html.matchAll(/<article id="(project-[a-z0-9-]+)"/g)].map(match => match[1]);
const projectCount = (html.match(/class="project-card /g) || []).length;
if (!projectCount || ids.length !== projectCount || new Set(ids).size !== projectCount) {
  throw new Error("Each project needs a unique shareable URL.");
}
if (ids[0] !== "project-bone-screw" || ids[1] !== "project-headband") throw new Error("Check the two featured projects.");
if ((html.match(/class="project-title"/g) || []).length !== projectCount) throw new Error("All project titles must be present in the initial HTML.");
for (const href of ["mailto:ae.shariful@gmail.com", "resume/Shariful-Alam-Resume.pdf", "tel:+15168083987", "https://www.linkedin.com/in/sharifulalam1"]) {
  if (!html.includes(`href="${href}"`)) throw new Error(`Missing static contact or resume link: ${href}`);
}
for (const marker of [
  '<link rel="canonical" href="https://sharifulalam.dev/"',
  '<meta property="og:url" content="https://sharifulalam.dev/"',
  '<meta property="og:image" content="https://sharifulalam.dev/og-shariful-alam.png"',
  '<meta name="twitter:image" content="https://sharifulalam.dev/og-shariful-alam.png"'
]) if (!html.includes(marker)) throw new Error(`Missing canonical or preview metadata: ${marker}`);
console.log(`Validation passed: required sections, single h1, navigation destinations, and ${assets.size + 2} local assets.`);
