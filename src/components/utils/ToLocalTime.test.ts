import { describe, expect, test } from "vitest";
import { toLocalTime } from "./ToLocalTime";

describe("toLocalTime", () => {
  test("converts a timestamp into a locale string", () => {
    expect(toLocalTime(0)).toBe(new Date(0).toLocaleString());
  });
});
