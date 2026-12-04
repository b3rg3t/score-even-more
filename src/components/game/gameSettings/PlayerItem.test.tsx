// @vitest-environment jsdom
import { describe, expect, test } from "vitest";
import { playersMock } from "../../../__mocks__/data/PlayersMock";
import { PlayerItem as GameSettingsPlayerItem } from "./PlayerItem";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("PlayerItem", () => {
  setupComponentTest();

  test("renders the player's name", () => {
    const { container } = renderWithStore(
      <GameSettingsPlayerItem id={playersMock[0].playerId} />,
    );
    expect(container.textContent).toContain(playersMock[0].name);
  });
});
