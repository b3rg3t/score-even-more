import { describe, expect, test } from "vitest";
import { gameSettingsDefaultValues } from "./gameSettingsDefaultValues";

describe("gameSettingsDefaultValues", () => {
  test("game settings defaults are available to callers", () => {
    expect(gameSettingsDefaultValues.gameName).toBe("GameOne");
  });
});
