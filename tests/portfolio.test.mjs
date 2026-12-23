import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const page = new URL("../dist/client/index.html", import.meta.url);
const html = await readFile(page, "utf8");

test("the static page contains all projects and working-format HTTPS destinations", () => {
  const names = [...html.matchAll(/<h3>(.*?)<\/h3>/g)].map(match => match[1]);
  assert.deepEqual(names, [
    "简红", "RepoMind", "MPM", "Insight a16z",
    "Gap Memo", "WeReadBar", "Stillish", "Wallframe", "微小读",
  ]);
  const destinations = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(match => new URL(match[1]));
  assert.equal(destinations.length, names.length + 1);
  assert.equal(new Set(destinations.map(url => url.href)).size, destinations.length);
  assert.ok(destinations.every(url => url.protocol === "https:"));
});

test("images, fonts, JavaScript and CSS resolve under the static directory", async () => {
  const assets = [...html.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)].map(match => new URL(match[1], page));
  const stylesheet = assets.find(url => url.pathname.endsWith(".css"));
  const css = await readFile(stylesheet, "utf8");
  for (const match of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    assets.push(new URL(match[1], stylesheet));
  }
  for (const asset of assets) {
    assert.ok(asset.href.startsWith(new URL(".", page).href), asset.href);
    await access(asset);
  }
});

test("简红 has a static screenshot and both optional video sizes", async () => {
  assert.match(html, /data-jianhong-demo=""[^>]*>\s*<img [^>]*src="\.\/images\/jianhong\.webp"/);
  assert.doesNotMatch(html, /<video\b/);
  await access(new URL("media/jianhong-desktop.mp4", page));
  await access(new URL("media/jianhong-mobile.mp4", page));
});
