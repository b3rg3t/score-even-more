import { cleanup, render } from "@testing-library/react";
import { Provider } from "react-redux";
import type { ReactNode } from "react";
import { afterEach, beforeEach, vi } from "vitest";
import { EStoreKeys } from "../models/enum/EStoreKeys";
import { playersMock } from "../__mocks__/data/PlayersMock";
import { gameInitialState } from "../store/reducers/game/gameInitialState";
import { setupStore } from "../store/redux/store";

export const setupComponentTest = () => {
  beforeEach(() => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    if (!HTMLElement.prototype.setPointerCapture) {
      HTMLElement.prototype.setPointerCapture = vi.fn();
    }

    const values = new Map<string, string>([
      [EStoreKeys.GAME, JSON.stringify(gameInitialState)],
      [
        EStoreKeys.PLAYERS,
        JSON.stringify({
          ids: playersMock.map((player) => player.playerId),
          entities: Object.fromEntries(
            playersMock.map((player) => [player.playerId, player]),
          ),
        }),
      ],
    ]);
    vi.stubGlobal("localStorage", {
      getItem: vi.fn((key: string) => values.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        values.set(key, value);
      }),
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });
};

export const renderWithStore = (component: ReactNode) => {
  const store = setupStore();
  return {
    store,
    ...render(<Provider store={store}>{component}</Provider>),
  };
};
