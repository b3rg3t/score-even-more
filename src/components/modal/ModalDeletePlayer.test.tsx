// @vitest-environment jsdom
import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { setDeletePlayer } from "../../store/reducers/game/gameSlice";
import { ModalDeletePlayer } from "./ModalDeletePlayer";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("ModalDeletePlayer", () => {
  setupComponentTest();

  test("delete-player modal confirms removal and handles missing player", () => {
    const { store } = renderWithStore(<ModalDeletePlayer />);
    expect(document.body.textContent).not.toContain("Remove player Bert");

    act(() => store.dispatch(setDeletePlayer(playersMock[0].playerId)));
    fireEvent.click(screen.getByRole("button", { name: "Remove player Bert" }));
    expect(
      store.getState().players.entities[playersMock[0].playerId],
    ).toBeUndefined();
  });
});
