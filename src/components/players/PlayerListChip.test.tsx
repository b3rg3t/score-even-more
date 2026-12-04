// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { PlayerListChip } from "./PlayerListChip";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("PlayerListChip", () => {
  setupComponentTest();

  test("removes a player from Redux state", () => {
    const { store } = renderWithStore(<PlayerListChip />);
    fireEvent.click(screen.getAllByTitle("Remove player")[0]);
    expect(store.getState().players.ids).toHaveLength(playersMock.length - 1);
  });
});
