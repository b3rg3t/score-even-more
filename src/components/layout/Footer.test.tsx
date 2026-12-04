// @vitest-environment jsdom
import { act, fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { setDeletePlayer } from "../../store/reducers/game/gameSlice";
import { Footer } from "./Footer";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("Footer", () => {
  setupComponentTest();

  test("Footer opens restart confirmation and handles adding a round", () => {
    const { store } = renderWithStore(<Footer />);
    const initialRounds = store.getState().game.activeGame.rounds.length;

    fireEvent.click(screen.getByTitle("Add round"));
    expect(store.getState().game.activeGame.rounds.length).toBe(
      initialRounds + 1,
    );
    fireEvent.click(screen.getByText("Restart game", { selector: "span" }));
    expect(screen.getByText(/Are you sure/i)).toBeTruthy();
    fireEvent.click(screen.getByText("Yes"));
    expect(store.getState().game.activeGame.rounds).toHaveLength(1);

    fireEvent.click(screen.getByText("Show players", { selector: "span" }));
    expect(screen.getByText("Player list")).toBeTruthy();
    fireEvent.click(screen.getByText("Show games", { selector: "span" }));
    expect(screen.getByText("Games")).toBeTruthy();
    fireEvent.click(screen.getByText("Create game", { selector: "span" }));
    expect(screen.getByPlaceholderText("Lord of the rings...")).toBeTruthy();

    act(() => store.dispatch(setDeletePlayer(playersMock[0].playerId)));
    expect(screen.getByText("Delete player")).toBeTruthy();
  });
});
