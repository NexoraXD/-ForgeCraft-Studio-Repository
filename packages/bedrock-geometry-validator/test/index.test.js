import test from "node:test";
import assert from "node:assert/strict";
import { validateGeometry } from "../src/index.js";

const validFixture = {
  format_version: "1.12.0",
  "minecraft:geometry": [{
    description: {
      identifier: "geometry.forgecraft.test",
      texture_width: 64,
      texture_height: 64,
      visible_bounds_width: 2,
      visible_bounds_height: 3,
      visible_bounds_offset: [0, 1, 0]
    },
    bones: [
      { name: "root", pivot: [0, 0, 0], cubes: [] },
      { name: "body", parent: "root", pivot: [0, 12, 0], cubes: [
        { origin: [-4, 0, -2], size: [8, 12, 4], uv: [0, 0] }
      ]}
    ]
  }]
};

test("accepts a structurally valid geometry document", () => {
  const result = validateGeometry(validFixture);
  assert.equal(result.valid, true);
  assert.equal(result.geometryCount, 1);
  assert.equal(result.errors.length, 0);
});

test("reports malformed JSON", () => {
  const result = validateGeometry("{not json");
  assert.equal(result.valid, false);
  assert.equal(result.errors[0].code, "JSON_PARSE_ERROR");
});

test("reports missing bone parents", () => {
  const fixture = structuredClone(validFixture);
  fixture["minecraft:geometry"][0].bones[1].parent = "missing";
  const result = validateGeometry(fixture);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((entry) => entry.code === "MISSING_BONE_PARENT"));
});

test("reports duplicate bone names and parent cycles", () => {
  const fixture = structuredClone(validFixture);
  fixture["minecraft:geometry"][0].bones = [
    { name: "root", parent: "child" },
    { name: "child", parent: "root" },
    { name: "root" }
  ];
  const result = validateGeometry(fixture);
  assert.ok(result.errors.some((entry) => entry.code === "DUPLICATE_BONE_NAME"));
  assert.ok(result.errors.some((entry) => entry.code === "BONE_PARENT_CYCLE"));
});

test("reports invalid cube dimensions and face UVs", () => {
  const fixture = structuredClone(validFixture);
  fixture["minecraft:geometry"][0].bones[1].cubes[0] = {
    origin: [0, 0],
    size: [1, -1, 1],
    uv: { north: { uv: [0], uv_size: [1, 1] } }
  };
  const result = validateGeometry(fixture);
  assert.ok(result.errors.some((entry) => entry.code === "INVALID_CUBE_VECTOR"));
  assert.ok(result.errors.some((entry) => entry.code === "NEGATIVE_CUBE_SIZE"));
  assert.ok(result.errors.some((entry) => entry.code === "INVALID_FACE_UV"));
});
