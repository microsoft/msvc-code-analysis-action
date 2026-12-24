"use strict";

const assert = require("assert");
const { spawnSync } = require("child_process");
const path = require("path");

describe("bundled action", function () {
  it("loads the shipped entry point and validates the required build directory", function () {
    const entry = path.join(__dirname, "..", "dist", "index.js");
    const result = spawnSync(process.execPath, [entry], {
      encoding: "utf8",
      env: { ...process.env, INPUT_CMAKEBUILDDIRECTORY: "" }
    });

    assert.ifError(result.error);
    assert.strictEqual(result.status, 1, result.stderr);
    assert.ok(result.stdout.includes("cmakeBuildDirectory input path can not be empty"), result.stdout);
  });
});
