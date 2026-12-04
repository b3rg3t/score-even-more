// @vitest-environment jsdom
import { screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { SwipeRound } from "./SwipeRound";
import {
  renderWithStore,
  setupComponentTest,
} from "../../../componentTestUtils";

describe("SwipeRound", () => {
  setupComponentTest();

  test("SwipeRound renders round navigation", () => {
    renderWithStore(<SwipeRound />);
    expect(
      screen.getByRole("navigation", { name: "Round pagination" }),
    ).toBeTruthy();
    expect(screen.getByRole("button", { name: "Round 1" })).toBeTruthy();
  });
});
