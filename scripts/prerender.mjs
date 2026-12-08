import { mkdir, readFile, writeFile, readdir } from "node:fs/promises";
import { build } from "vite";
import { pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

// Render the same React Router routes at build time. No runtime server is needed.
await build({
  mode: "production",
  build: { ssr: "src/entry-server.tsx", outDir: ".prerender", emptyOutDir: false },
  logLevel: "error",
});
const { render, INDEXABLE_PATHS, renderSeoHead } = await import(
  pathToFileURL(resolve(".prerender/entry-server.js")).href
);
const template = await readFile("dist/index.html", "utf8");
const assets = await readdir("dist/assets");
const fontHints = ["cormorant-garamond-latin-600-normal-", "inter-latin-400-normal-"]
  .map((prefix) => assets.find((file) => file.startsWith(prefix) && file.endsWith(".woff2")))
  .filter(Boolean)
  .map((file) => '<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/' + file + '">')
  .join("");

for (const path of [...INDEXABLE_PATHS, "/404"]) {
  const root = await render("https://yhanscatering.online" + path);
  const file = path === "/404" ? "dist/404.html" : "dist" + path + (path === "/" ? "" : "/") + "index.html";
  const html = template
    .replace(/<!--site-seo-start-->[\s\S]*?<!--site-seo-end-->/, () => renderSeoHead(path) + fontHints)
    .replace(/<div id="root">[\s\S]*?<\/div>\s*<!--app-root-end-->/, () =>
      '<div id="root" data-prerendered="true" data-route="' + path + '">' + root + '</div><!--app-root-end-->');
  if (html.includes("<!--site-seo-start-->") || !html.includes(root))
    throw new Error("Static template replacement failed: " + path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  console.log("Prerendered " + path);
}
