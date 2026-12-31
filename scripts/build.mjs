import { createHash } from "node:crypto";
import { cp, mkdir, readFile, rm, writeFile, mkdtemp, unlink, rmdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import sharp from "sharp";
import tailwindConfig from "../tailwind.config.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(resolve(root, "src"), dist, { recursive: true });
// Only the loading diagram belongs in the portfolio, including in the full-size gallery.
const worksheet = resolve(root, "public/images/countershaft-analysis.png");
await cp(resolve(root, "public"), dist, { recursive: true, filter: path => path !== worksheet });
await sharp(worksheet).extract({ left: 224, top: 101, width: 572, height: 434 })
  .toFile(resolve(dist, "images/countershaft-diagram.png"));

const version = (content) => createHash("sha256").update(content).digest("hex").slice(0, 10);
// Generate lightweight covers while preserving original images for the galleries.
let source = await readFile(resolve(root, "src/app.js"), "utf8");
const coverPaths = [...source.matchAll(/\n    image: "([^"]+)"/g)].map((match) => match[1]);
await mkdir(resolve(dist, "images/covers"), { recursive: true });
let originalBytes = 0;
let coverBytes = 0;
for (const [index, asset] of coverPaths.entries()) {
  const input = await readFile(resolve(dist, asset));
  originalBytes += input.length;
  const paths = [];
  for (const width of [600, 1200]) {
    const { data: buffer, info } = await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 85 }).toBuffer({ resolveWithObject: true });
    const output = `images/covers/${index + 1}-${width}-${version(buffer)}.webp`;
    await writeFile(resolve(dist, output), buffer);
    paths.push({ src: output, width: info.width });
    if (width === 1200) coverBytes += buffer.length;
  }
  const candidates = [...new Map(paths.map((path) => [path.width, path])).values()];
  source = source.replace(`image: "${asset}",`, `image: "${paths[1].src}", imageSet: "${candidates.map((path) => `${path.src} ${path.width}w`).join(", ")}",`);
}
const compiled = await build({
  stdin: { contents: source, loader: "jsx", resolveDir: resolve(root, "src"), sourcefile: "app.js" },
  bundle: true, minify: true, write: false, platform: "browser", format: "iife",
  target: ["es2020", "safari15.4"], define: { "process.env.NODE_ENV": '"production"' }
});
await writeFile(resolve(dist, "app.js"), compiled.outputFiles[0].contents);
const customCss = await readFile(resolve(root, "src/styles.css"), "utf8");
const generatedCss = await postcss([tailwindcss({
  ...tailwindConfig,
  content: [{ raw: source, extension: "jsx" }, { raw: await readFile(resolve(root, "src/index.html"), "utf8"), extension: "html" }]
})]).process("@tailwind base;\n@tailwind components;\n@tailwind utilities;", { from: undefined });
await writeFile(resolve(dist, "styles.css"), `${generatedCss.css}\n${customCss}`);
const css = await readFile(resolve(dist, "styles.css"));
const app = await readFile(resolve(dist, "app.js"));
const favicon = await readFile(resolve(dist, "favicon.svg"));
const indexPath = resolve(dist, "index.html");
let html = await readFile(indexPath, "utf8");

// Render the same components and optimized assets used by the browser bundle.
const serverBuild = await build({
  stdin: { contents: `${source}\nimport { renderToString } from "react-dom/server";\nexport const renderedHtml = renderToString(<App />);`, loader: "jsx", resolveDir: resolve(root, "src"), sourcefile: "prerender.jsx" },
  bundle: true, write: false, platform: "node", format: "cjs",
  define: { "process.env.NODE_ENV": '"production"' }
});
const temporaryDirectory = await mkdtemp(resolve(tmpdir(), "portfolio-prerender-"));
const serverPath = resolve(temporaryDirectory, "render.cjs");
try {
  await writeFile(serverPath, serverBuild.outputFiles[0].contents);
  const { renderedHtml } = createRequire(import.meta.url)(serverPath);
  html = html.replace('<div id="root"></div>', () => `<div id="root">${renderedHtml}</div>`);
} finally {
  await unlink(serverPath);
  await rmdir(temporaryDirectory);
}

html = html
  .replace(/href="favicon\.svg(?:\?v=[^"]+)?"/, `href="favicon.svg?v=${version(favicon)}"`)
  .replace(/href="styles\.css(?:\?v=[^"]+)?"/, `href="styles.css?v=${version(css)}"`)
  .replace(/src="app\.js(?:\?v=[^"]+)?"/, `src="app.js?v=${version(app)}"`);

await writeFile(indexPath, html);
console.log(`Built publishable site at ${dist}`);
console.log(`Cover image payload: ${(originalBytes / 1e6).toFixed(2)} MB → ${(coverBytes / 1e6).toFixed(2)} MB at maximum card resolution.`);
