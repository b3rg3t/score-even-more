// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { EStoreKeys } from "../../../models/enum/EStoreKeys";
import { gameInitialState } from "../../../store/reducers/game/gameInitialState";
import { GameList } from "./GameList";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("GameList", () => {
  setupComponentTest();

  test("GameList renders games and the empty state", () => {
    renderWithStore(<GameList />);
    expect(screen.getByText("No games yet")).toBeTruthy();
    expect(
      screen.getByText("Create your first game to see it here."),
    ).toBeTruthy();
  });

  test("GameList displays saved games and selects an inactive game", () => {
    const game = {
      ...gameInitialState.activeGame,
      gameSettings: {
        ...gameInitialState.activeGame.gameSettings,
        isDemo: false,
      },
    };
    const gameState = {
      ...gameInitialState,
      activeGame: { ...game, gameId: "active-game" },
      games: [
        { ...game, gameId: "active-game" },
        {
          ...game,
          gameId: "saved-game",
          gameSettings: { ...game.gameSettings, gameName: "Saved game" },
        },
      ],
    };
    localStorage.setItem(EStoreKeys.GAME, JSON.stringify(gameState));
    const callBackFunction = vi.fn();
    const { container } = renderWithStore(
      <GameList callBackFunction={callBackFunction} />,
    );

    expect(screen.getByText("Saved game")).toBeTruthy();
    fireEvent.click(container.querySelector("#saved-game button")!);
    expect(callBackFunction).toHaveBeenCalledOnce();
  });
});
