import { describe, expect, test } from "vitest";
import { TPlayer } from "../../../models/type/players/TPlayer";
import { EPlayerIcon } from "../../../models/enum/EPlayerIcon";
import { createGameAction } from "../combinedAction";
import {
  addOnePlayer,
  filledPlayerState,
  removeOnePlayer,
  selectAll,
  selectAllEntities,
  selectAllPlayers,
  selectById,
  selectIds,
  selectTotal,
  updateOnePlayer,
  playersSlice,
} from "./playersSlice";

const alex: TPlayer = {
  playerId: "player-1",
  name: "Alex",
  icon: EPlayerIcon.NINJA,
};

const sam: TPlayer = {
  playerId: "player-2",
  name: "Sam",
};

describe("playersSlice", () => {
  test("adds, updates, and removes players", () => {
    const withPlayer = playersSlice.reducer(
      filledPlayerState,
      addOnePlayer(alex),
    );
    const updated = playersSlice.reducer(
      withPlayer,
      updateOnePlayer({ id: alex.playerId, changes: { name: "Alexander" } }),
    );
    const removed = playersSlice.reducer(
      updated,
      removeOnePlayer(alex.playerId),
    );

    expect(updated.entities[alex.playerId]?.name).toBe("Alexander");
    expect(updated.ids).toContain(alex.playerId);
    expect(removed.ids).not.toContain(alex.playerId);
  });

  test("create-game action adds players only when players are provided", () => {
    const withPlayers = playersSlice.reducer(
      filledPlayerState,
      createGameAction({
        gameName: "Test",
        calcScoreBy: null,
        scoreToWin: null,
        players: [alex, sam],
      }),
    );
    const unchanged = playersSlice.reducer(
      withPlayers,
      createGameAction({
        gameName: "No players",
        calcScoreBy: null,
        scoreToWin: null,
      }),
    );

    expect(withPlayers.ids).toEqual([alex.playerId, sam.playerId]);
    expect(unchanged.ids).toEqual(withPlayers.ids);
  });

  test("sorts players alphabetically", () => {
    let state = playersSlice.reducer(filledPlayerState, addOnePlayer(sam));
    state = playersSlice.reducer(state, addOnePlayer(alex));

    expect(state.ids).toEqual([alex.playerId, sam.playerId]);
  });

  test("replaces all players when rounds are received", () => {
    const state = playersSlice.reducer(
      filledPlayerState,
      playersSlice.actions.roundsReceived({ round: [sam] }),
    );

    expect(state.ids).toEqual([sam.playerId]);
    expect(state.entities[sam.playerId]).toEqual(sam);
  });

  test("entity selectors expose player state", () => {
    const state = playersSlice.reducer(filledPlayerState, addOnePlayer(alex));
    const rootState = { game: {} as never, players: state };

    expect(selectAll(rootState)).toEqual([alex]);
    expect(selectById(rootState, alex.playerId)).toEqual(alex);
    expect(selectIds(rootState)).toEqual([alex.playerId]);
    expect(selectTotal(rootState)).toBe(1);
    expect(selectAllEntities(rootState)).toEqual({
      [alex.playerId]: alex,
    });
    expect(selectAllPlayers.selectAll(rootState)).toEqual([alex]);
  });
});
