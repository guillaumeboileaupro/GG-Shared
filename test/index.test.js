const test = require("node:test");
const assert = require("node:assert/strict");

const packageRoot = require("../dist/index.js");
const errorsModule = require("../dist/common/errors.js");

test("package root re-exports runtime shared constants", () => {
  assert.equal(packageRoot.ERROR_CODES, errorsModule.ERROR_CODES);
});

test("package root only exposes intentional runtime exports", () => {
  assert.deepEqual(Object.keys(packageRoot).sort(), ["ERROR_CODES"]);
});
