import { readFile, writeFile, readdir } from "node:fs/promises";
import { build } from "vite";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

// Render the same React Router routes at build time; no new server or framework.
await build({
  build: {
    ssr: "src/entry-server.tsx",
    outDir: ".prerender",
    emptyOutDir: false,
  },
  logLevel: "error",
});
const { render } = await import(
  pathToFileURL(resolve(".prerender/entry-server.js")).href
);
const assets = await readdir("dist/assets");
const fontHints = [
  "cormorant-garamond-latin-600-normal-",
  "inter-latin-400-normal-",
]
  .map((prefix) =>
    assets.find((file) => file.startsWith(prefix) && file.endsWith(".woff2")),
  )
  .filter(Boolean)
  .map(
    (file) =>
      `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${file}">`,
  )
  .join("");
for (const route of ["", "packages", "events", "about-contact"]) {
  const root = await render("https://yhanscatering.online/" + route);
  const file = `dist/${route ? route + "/" : ""}index.html`;
  let html = await readFile(file, "utf8");
  html = html.replace("</head>", fontHints + "</head>");
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>\s*<!--app-root-end-->/,
    `<div id="root" data-prerendered="true" data-route="/${route}">${root}</div><!--app-root-end-->`,
  );
  if (!html.includes(root))
    throw new Error("Static root replacement failed: " + route);
  await writeFile(file, html);
  console.log("Prerendered /" + route);
}
