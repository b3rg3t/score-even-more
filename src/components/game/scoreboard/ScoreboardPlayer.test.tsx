// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { ScoreboardPlayer } from "./ScoreboardPlayer";
import { setupComponentTest } from "../../componentTestUtils";

describe("ScoreboardPlayer", () => {
  setupComponentTest();

  test("scoreboard player omits missing names and renders tally details", () => {
    const { container, rerender } = render(
      <ScoreboardPlayer
        player={{ name: undefined, playerId: "unknown", totalScore: 0 }}
      />,
    );
    expect(container.querySelector("li")).toBeNull();

    rerender(
      <ScoreboardPlayer
        player={{ name: "Bert", playerId: "bert", totalScore: 5 }}
      />,
    );
    expect(screen.getByText("Bert")).toBeTruthy();
    expect(container.querySelector(".counter__stroke--slash")).not.toBeNull();
  });
});
