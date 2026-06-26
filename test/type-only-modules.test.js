const test = require("node:test");
const assert = require("node:assert/strict");

const apiResponse = require("../dist/common/api-response.js");
const jsonValue = require("../dist/common/json-value.js");
const pagination = require("../dist/common/pagination.js");

test("type-only common modules compile to empty runtime exports", () => {
  assert.deepEqual(apiResponse, {});
  assert.deepEqual(jsonValue, {});
  assert.deepEqual(pagination, {});
});
