import { copyFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const distDir = fileURLToPath(new URL("../dist/", import.meta.url));
const indexPath = join(distDir, "index.html");
const fallbackPath = join(distDir, "404.html");
const noJekyllPath = join(distDir, ".nojekyll");

await copyFile(indexPath, fallbackPath);
await writeFile(noJekyllPath, "");

console.log("Prepared GitHub Pages fallback: dist/404.html and dist/.nojekyll");
