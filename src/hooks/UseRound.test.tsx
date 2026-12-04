// @vitest-environment jsdom
import { renderHook } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useGame } from "./UseRound";
import { setupComponentTest } from "../components/componentTestUtils";

describe("UseRound", () => {
  setupComponentTest();

  test("useGame creates a uniquely identified player", () => {
    const { result } = renderHook(() => useGame());
    const player = result.current.newPlayer("Hook player");

    expect(player.name).toBe("Hook player");
    expect(player.playerId).toBeTruthy();
    expect(player.icon).toBeTruthy();
  });
});
