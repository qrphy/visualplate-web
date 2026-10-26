import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";

const source = (await readFile(new URL("../src/web-analytics.js", import.meta.url), "utf8"))
  .replace(/^import .*;\n/gm, "");
function initialize(hostname) {
  const calls = [];
  runInNewContext(source, {
    URL,
    location: { hostname },
    config: null,
    inject: (...args) => calls.push(args),
  });
  return calls;
}
for (const host of ["localhost", "127.0.0.1", "visual-plate-preview.vercel.app"]) {
  assert.equal(initialize(host).length, 0, `${host} must not load analytics`);
}
for (const host of ["visualplate.app", "www.visualplate.app", "visual-plate.vercel.app"]) {
  assert.equal(initialize(host).length, 1);
}
const [[options]] = initialize("visualplate.app");
assert.equal(options.mode, "production");
assert.equal(options.beforeSend({ type: "pageview", url: "https://visualplate.app/support/?email=private%40example.com#token" }).url, "https://visualplate.app/support/");
assert.equal(options.beforeSend({ type: "pageview", url: "https://visualplate.app/" }).url, "https://visualplate.app/");
assert.equal(options.beforeSend({ type: "pageview", url: "https://visualplate.app/users/private@example.com" }), null);
assert.equal(options.beforeSend({ type: "pageview", url: "https://visualplate.app/legal/2026-10-21/privacy/" }), null);
console.log("Web analytics checks passed: production hosts, URL redaction, unknown paths, pinned notices.");
