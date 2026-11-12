import { describe, test } from "node:test";
import { deepStrictEqual } from "node:assert";
import { monthlyCapsule } from "../src/lib/monthly-capsule";

describe("October capsule preview", () => {
  test("includes exactly ten pieces numbered P1 through P10", () => {
    deepStrictEqual(monthlyCapsule.map(piece => piece.id), ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9", "P10"]);
  });
  test("only the aubergine coat and wide black belt are free samples", () => {
    deepStrictEqual(monthlyCapsule.filter(piece => piece.free).map(piece => piece.id), ["P1", "P8"]);
  });
  test("the remaining eight pieces are locked", () => {
    deepStrictEqual(monthlyCapsule.filter(piece => !piece.free).map(piece => piece.id), ["P2", "P3", "P4", "P5", "P6", "P7", "P9", "P10"]);
  });
});