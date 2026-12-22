import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { test } from "node:test";

const dist = new URL("../dist/", import.meta.url);
const read = (path) => readFile(new URL(path, dist), "utf8");

test("the static product route has canonical metadata and ships its media", async () => {
  const home = await read("index.html");
  const product = await read("products/visual-manager/index.html");

  assert.match(home, /href="\/products\/visual-manager\/"[^>]*>\s*Explore Visual Manager/);
  assert.match(product, /<link rel="canonical" href="https:\/\/asynthetic\.io\/products\/visual-manager\/">/);
  assert.match(product, /<meta property="og:url" content="https:\/\/asynthetic\.io\/products\/visual-manager\/">/);
  assert.match(product, /href="https:\/\/github\.com\/Asynthetic\/visual-manager\/releases"/);
  assert.match(product, /Recorded in the Tauri desktop preview/);

  for (const asset of ["assets/visual-manager/titlemark.svg", "assets/sigma/sigma-demo-poster.jpg", "assets/sigma/sigma-demo.mp4", "assets/sigma/sigma-og.jpg"]) {
    assert.ok(product.includes(`/${asset}`), `Product references ${asset}`);
    await access(new URL(asset, dist));
  }

  assert.equal((await read("CNAME")).trim(), "asynthetic.io");
});

test("the old product URL relocates while the article keeps its historical URL", async () => {
  const oldProduct = await read("products/sigma/index.html");
  const article = await read("blog/sigma-canvas-vision/index.html");
  const sitemap = await read("sitemap-0.xml");

  assert.match(oldProduct, /<meta name="robots" content="noindex">/);
  assert.match(oldProduct, /<meta http-equiv="refresh" content="0; url=\/products\/visual-manager\/">/);
  assert.match(oldProduct, /<link rel="canonical" href="https:\/\/asynthetic\.io\/products\/visual-manager\/">/);
  assert.match(oldProduct, /href="\/products\/visual-manager\/"[^>]*>Continue to Visual Manager/);
  assert.match(article, /<link rel="canonical" href="https:\/\/asynthetic\.io\/blog\/sigma-canvas-vision\/">/);
  assert.match(article, /Sigma Canvas continues as <a href="\/products\/visual-manager\/">Visual Manager<\/a>/);
  assert.match(sitemap, /<loc>https:\/\/asynthetic\.io\/products\/visual-manager\/<\/loc>/);
  assert.doesNotMatch(sitemap, /\/products\/sigma\//);
});
