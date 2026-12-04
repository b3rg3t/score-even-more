// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { PlayerList } from "./PlayerList";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("PlayerList", () => {
  setupComponentTest();

  test("PlayerList opens a profile, edits identity, and returns to list", () => {
    const { store } = renderWithStore(<PlayerList onGameSelect={vi.fn()} />);
    fireEvent.click(
      screen.getByRole("button", {
        name: `View profile: ${playersMock[0].name}`,
      }),
    );

    expect(screen.getByText("Games")).toBeTruthy();
    const playerNameInput = screen.getByLabelText("Player name");
    fireEvent.change(playerNameInput, { target: { value: "Profile name" } });
    fireEvent.click(screen.getByRole("button", { name: /save/i }));
    expect(
      store.getState().players.entities[playersMock[0].playerId]?.name,
    ).toBe("Profile name");

    const unselectedAvatar = document.querySelector<HTMLButtonElement>(
      ".player-profile__avatar-option:not(.player-profile__avatar-option--selected)",
    );
    expect(unselectedAvatar).not.toBeNull();
    fireEvent.click(unselectedAvatar!);
    fireEvent.click(screen.getByRole("button", { name: /back to players/i }));
    expect(screen.getByText("Profile name")).toBeTruthy();
  });
});
