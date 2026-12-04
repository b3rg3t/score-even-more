// @vitest-environment jsdom
import { beforeAll, describe, expect, test, vi } from "vitest";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import App from "./App";
import { playersMock } from "./__mocks__/data/PlayersMock";
import { gameInitialState } from "./store/reducers/game/gameInitialState";
import { EStoreKeys } from "./models/enum/EStoreKeys";
import { setupStore } from "./store/redux/store";

describe("App", () => {
  beforeAll(() => {
    const values = new Map<string, string>();
    const activeGame = {
      ...gameInitialState,
      activeGame: {
        ...gameInitialState.activeGame,
        gameSettings: {
          ...gameInitialState.activeGame.gameSettings,
          isDemo: false,
        },
      },
    };
    values.set(EStoreKeys.GAME, JSON.stringify(activeGame));
    values.set(
      EStoreKeys.PLAYERS,
      JSON.stringify({
        ids: playersMock.map((player) => player.playerId),
        entities: Object.fromEntries(
          playersMock.map((player) => [player.playerId, player]),
        ),
      }),
    );
    vi.stubGlobal("localStorage", {
      getItem: vi.fn((key: string) => values.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => values.set(key, value)),
    });
  });

  test("renders the game page inside the Redux provider", () => {
    const { container } = render(
      <Provider store={setupStore()}>
        <App />
      </Provider>,
    );

    expect(container.querySelector("main")).not.toBeNull();
  });
});
