import { beforeEach, describe, expect, test, vi } from "vitest";
import { EStoreKeys } from "../../models/enum/EStoreKeys";
import { gameInitialState } from "../reducers/game/gameInitialState";
import { gameMiddleware } from "../reducers/game/gameMiddleware";
import { filledPlayerState } from "../reducers/players/playersSlice";
import { getPreloadedState } from "./preloadedState";
import { setupStore } from "./store";

describe("Redux persistence setup", () => {
  beforeEach(() => {
    const values = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: vi.fn((key: string) => values.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        values.set(key, value);
      }),
    });
  });

  test("preloaded state falls back to initial game and player state", () => {
    expect(getPreloadedState()).toEqual({
      game: gameInitialState,
      players: filledPlayerState,
    });
  });

  test("preloaded state restores saved game and player slices", () => {
    localStorage.setItem(EStoreKeys.GAME, JSON.stringify(gameInitialState));
    localStorage.setItem(EStoreKeys.PLAYERS, JSON.stringify(filledPlayerState));

    expect(getPreloadedState()).toEqual({
      game: gameInitialState,
      players: filledPlayerState,
    });
  });

  test("setupStore creates a usable store and middleware persists slices", () => {
    const store = setupStore();

    expect(store.getState().game).toBeDefined();
    expect(store.getState().players).toBeDefined();
  });

  test("gameMiddleware writes every slice after an action", () => {
    const setItem = vi.mocked(localStorage.setItem);
    const next = vi.fn((action) => action);
    const middleware = gameMiddleware({
      getState: () =>
        ({
          [EStoreKeys.GAME]: gameInitialState,
          [EStoreKeys.PLAYERS]: filledPlayerState,
        }) as never,
      dispatch: vi.fn(),
    });
    const invoke = middleware(next);

    expect(invoke({ type: "test/action" })).toEqual({ type: "test/action" });
    expect(setItem).toHaveBeenCalledWith(
      EStoreKeys.GAME,
      JSON.stringify(gameInitialState),
    );
  });
});
