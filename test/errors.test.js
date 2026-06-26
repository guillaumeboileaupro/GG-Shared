const test = require("node:test");
const assert = require("node:assert/strict");

const { ERROR_CODES } = require("../dist/common/errors.js");

test("ERROR_CODES exposes the full shared error catalog", () => {
  assert.deepEqual(ERROR_CODES, {
    UNAUTHORIZED: "UNAUTHORIZED",
    FORBIDDEN: "FORBIDDEN",
    NOT_FOUND: "NOT_FOUND",
    VALIDATION_ERROR: "VALIDATION_ERROR",
    CONFLICT: "CONFLICT",
    EXPIRED: "EXPIRED",
    RATE_LIMITED: "RATE_LIMITED"
  });
});

test("ERROR_CODES values stay aligned with their keys", () => {
  for (const [key, value] of Object.entries(ERROR_CODES)) {
    assert.equal(value, key);
  }
});
