// @vitest-environment jsdom
import { describe, expect, test } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { DisplayPlayers } from "./DisplayPlayers";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("DisplayPlayers", () => {
  setupComponentTest();

  test("renders the number of players", () => {
    const { container } = renderWithStore(<DisplayPlayers />);
    expect(container.textContent).toContain(String(playersMock.length));
  });
});
