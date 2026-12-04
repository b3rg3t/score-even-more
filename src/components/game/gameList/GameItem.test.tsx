// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { Provider } from "react-redux";
import { gameInitialState } from "../../../store/reducers/game/gameInitialState";
import { setupStore } from "../../../store/redux/store";
import { GameItem } from "./GameItem";
import { setupComponentTest } from "../../componentTestUtils";

describe("GameItem", () => {
  setupComponentTest();

  test("GameItem supports active, completed, and selectable states", () => {
    const onSelect = vi.fn();
    const game = gameInitialState.activeGame;
    const { rerender } = render(
      <Provider store={setupStore()}>
        <GameItem game={game} isActive={false} onSelect={onSelect} />
      </Provider>,
    );

    fireEvent.click(screen.getByRole("button"));
    expect(onSelect).toHaveBeenCalledWith(game);

    rerender(
      <Provider store={setupStore()}>
        <GameItem game={{ ...game, gameFinished: true }} isActive />
      </Provider>,
    );
    expect(screen.getByText("1", { exact: false })).toBeTruthy();
  });
});
