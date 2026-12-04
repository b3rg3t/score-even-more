// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { PlayerItem as PlayerListItem } from "./PlayerItem";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("PlayerItem", () => {
  setupComponentTest();

  test("opens the player profile", () => {
    const onInspect = vi.fn();
    renderWithStore(
      <PlayerListItem {...playersMock[0]} onInspect={onInspect} />,
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: `View profile: ${playersMock[0].name}`,
      }),
    );
    expect(onInspect).toHaveBeenCalled();
  });

  test("PlayerListItem edits and requests deletion", () => {
    const { store } = renderWithStore(
      <PlayerListItem {...playersMock[0]} onInspect={vi.fn()} />,
    );
    fireEvent.click(
      screen.getByRole("button", {
        name: `Edit player: ${playersMock[0].name}`,
      }),
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Bert Edited" },
    });
    fireEvent.submit(screen.getByRole("textbox").closest("form")!);

    expect(
      store.getState().players.entities[playersMock[0].playerId]?.name,
    ).toBe("Bert Edited");
    fireEvent.click(
      screen.getByRole("button", {
        name: `Remove player: ${playersMock[0].name}`,
      }),
    );
    expect(store.getState().game.activeGame.playerId).toBe(
      playersMock[0].playerId,
    );
  });
});
