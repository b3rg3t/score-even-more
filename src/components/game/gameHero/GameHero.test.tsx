// @vitest-environment jsdom
import { describe, expect, test } from "vitest";
import { GameHero } from "./GameHero";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("GameHero", () => {
  setupComponentTest();

  test("renders the game hero", () => {
    const { container } = renderWithStore(<GameHero />);
    expect(container.querySelector("main")).not.toBeNull();
  });
});
