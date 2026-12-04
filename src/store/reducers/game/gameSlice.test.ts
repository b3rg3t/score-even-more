import { describe, expect, test } from "vitest";
import { createGameAction, removeOnePlayerAction } from "../combinedAction";
import { playersMock } from "../../../__mocks__/data/PlayersMock";
import { gameMock } from "../../../__mocks__/data/GameMock";
import { RootState } from "../../redux/store";
import {
  addOnePlayer,
  filledPlayerState,
  playersSlice,
} from "../players/playersSlice";
import { gameInitialState } from "./gameInitialState";
import {
  addOneRound,
  addPlayerId,
  clearRounds,
  copyGameToNewGame,
  gameSlice,
  removeGameById,
  removeOneRound,
  removePlayerId,
  scoreAdded,
  selectActiveDrawer,
  selectActiveGame,
  selectActiveGameId,
  selectActiveGameLockRound,
  selectAllGameIds,
  selectAllRounds,
  selectByGameId,
  selectGameFinished,
  selectGameName,
  selectIsDemoGame,
  selectMenuOpen,
  selectPlayerId,
  selectPlayerIds,
  selectPlayerSize,
  selectPlayersProfile,
  selectRoundById,
  selectRoundsOrderByCreatedASC,
  selectRoundsOrderByCreatedDESC,
  selectScoreByPlayer,
  selectScoreboardOpen,
  selectSlideRound,
  selectSortedScoreByPlayer,
  selectSpecificRound,
  selectTotalRounds,
  setActiveDrawer,
  setActiveGame,
  setAllPlayerIds,
  setDeleteGame,
  setDeletePlayer,
  setGameFinished,
  setGameSettings,
  setIsMenuOpen,
  setRoundLock,
  setScoreByValue,
  setScoreboardOpen,
  togglePlayerDevilHorns,
  updateGameSettings,
} from "./gameSlice";

const playersState = playersMock.reduce(
  (state, player) => playersSlice.reducer(state, addOnePlayer(player)),
  filledPlayerState,
);
const rootState: RootState = {
  game: gameInitialState,
  players: playersState,
};

describe("gameSlice", () => {
  test("scoreAdded accumulates points for a player in a round", () => {
    const round = gameInitialState.activeGame.rounds[0];
    const playerId = String(gameInitialState.activeGame.playerIds[0]);

    const afterFirstScore = gameSlice.reducer(
      gameInitialState,
      scoreAdded({
        roundId: round.roundId,
        score: { player: playerId, score: 5 },
      }),
    );
    const afterSecondScore = gameSlice.reducer(
      afterFirstScore,
      scoreAdded({
        roundId: round.roundId,
        score: { player: playerId, score: 3 },
      }),
    );

    expect(afterSecondScore.activeGame.rounds[0].score?.[playerId]).toBe(8);
  });

  test("addOneRound adds the next numbered round and marks the previous round as no longer new", () => {
    const nextState = gameSlice.reducer(gameInitialState, addOneRound());

    expect(nextState.activeGame.rounds).toHaveLength(
      gameInitialState.activeGame.rounds.length + 1,
    );
    expect(nextState.activeGame.rounds[0].isNew).toBe(false);
    expect(nextState.activeGame.rounds[1].round).toBe(2);
    expect(nextState.games[0].rounds).toHaveLength(
      gameInitialState.games[0].rounds.length + 1,
    );
  });

  test("round actions clear, lock, and remove rounds", () => {
    const withTwoRounds = gameSlice.reducer(gameInitialState, addOneRound());
    const locked = gameSlice.reducer(
      withTwoRounds,
      setRoundLock(withTwoRounds.activeGame.rounds[0].roundId),
    );
    expect(locked.activeGame.rounds[0].isRoundLocked).toBe(true);

    const removed = gameSlice.reducer(
      locked,
      removeOneRound(locked.activeGame.rounds[0].roundId),
    );
    expect(removed.activeGame.rounds).toHaveLength(1);

    const cleared = gameSlice.reducer(removed, clearRounds());
    expect(cleared.activeGame.rounds).toHaveLength(1);
    expect(cleared.activeGame.rounds[0].round).toBe(1);
  });

  test("reducers preserve saved games that are not the active game", () => {
    const unmatchedGame = { ...gameMock, gameId: "unmatched-game" };
    const state = {
      ...gameInitialState,
      games: [unmatchedGame],
    };

    expect(gameSlice.reducer(state, addOneRound()).games[0].rounds).toEqual(
      unmatchedGame.rounds,
    );
    expect(
      gameSlice.reducer(
        state,
        addPlayerId({ playerId: "extra", name: "Extra" }),
      ).games[0].playerIds,
    ).toEqual(unmatchedGame.playerIds);
    expect(
      gameSlice.reducer(state, removePlayerId("missing")).games[0].playerIds,
    ).toEqual(unmatchedGame.playerIds);
    expect(
      gameSlice.reducer(
        state,
        setAllPlayerIds([{ playerId: "replacement", name: "Replacement" }]),
      ).games[0].playerIds,
    ).toEqual(unmatchedGame.playerIds);
    expect(
      gameSlice.reducer(
        state,
        updateGameSettings({
          ...gameInitialState.activeGame.gameSettings,
          gameName: "Unmatched",
        }),
      ).games[0].gameSettings.gameName,
    ).toBe(unmatchedGame.gameSettings.gameName);
    expect(
      gameSlice.reducer(
        state,
        createGameAction({
          gameName: "New",
          calcScoreBy: null,
          scoreToWin: null,
        }),
      ).games[0].gameId,
    ).toBe(unmatchedGame.gameId);
  });

  test("player actions update active and saved game player ids", () => {
    const player = { playerId: "new-player", name: "New player" };
    const added = gameSlice.reducer(gameInitialState, addPlayerId(player));
    expect(added.activeGame.playerIds).toContain(player.playerId);
    expect(added.games[0].playerIds).toContain(player.playerId);

    const removed = gameSlice.reducer(added, removePlayerId(player.playerId));
    expect(removed.activeGame.playerIds).not.toContain(player.playerId);

    const replaced = gameSlice.reducer(removed, setAllPlayerIds([player]));
    expect(replaced.activeGame.playerIds).toEqual([player.playerId]);
    expect(replaced.games[0].playerIds).toEqual([player.playerId]);
  });

  test("round score and devil-horns actions update their matching player", () => {
    const round = gameInitialState.activeGame.rounds[0];
    const playerId = String(gameInitialState.activeGame.playerIds[0]);
    const scored = gameSlice.reducer(
      gameInitialState,
      setScoreByValue({
        roundId: round.roundId,
        score: { player: playerId, score: 9 },
      }),
    );
    expect(scored.activeGame.rounds[0].score?.[playerId]).toBe(9);
    const updatedScore = gameSlice.reducer(
      scored,
      setScoreByValue({
        roundId: round.roundId,
        score: { player: playerId, score: 11 },
      }),
    );
    expect(updatedScore.activeGame.rounds[0].score?.[playerId]).toBe(11);
    expect(
      gameSlice.reducer(
        updatedScore,
        setScoreByValue({
          roundId: "missing-round",
          score: { player: playerId, score: 4 },
        }),
      ),
    ).toEqual(updatedScore);
    expect(
      gameSlice.reducer(
        updatedScore,
        scoreAdded({
          roundId: "missing-round",
          score: { player: playerId, score: 4 },
        }),
      ),
    ).toEqual(updatedScore);

    const toggled = gameSlice.reducer(
      scored,
      togglePlayerDevilHorns({ roundId: round.roundId, playerId }),
    );
    expect(toggled.activeGame.rounds[0].devilHorns?.[playerId]).toBe(true);
    const toggledAgain = gameSlice.reducer(
      toggled,
      togglePlayerDevilHorns({ roundId: round.roundId, playerId }),
    );
    expect(toggledAgain.activeGame.rounds[0].devilHorns?.[playerId]).toBe(
      false,
    );
    expect(
      gameSlice.reducer(
        toggledAgain,
        togglePlayerDevilHorns({
          roundId: "missing-round",
          playerId,
        }),
      ),
    ).toEqual(toggledAgain);
  });

  test("game status, drawer, and settings actions update game state", () => {
    const finished = gameSlice.reducer(gameInitialState, setGameFinished());
    expect(finished.activeGame.gameFinished).toBe(true);
    const scoreboard = gameSlice.reducer(finished, setScoreboardOpen());
    expect(scoreboard.activeGame.scoreboardOpen).toBe(true);
    const menu = gameSlice.reducer(scoreboard, setIsMenuOpen(true));
    expect(menu.burgerMenuOpen).toBe(true);

    const settings = {
      ...gameInitialState.activeGame.gameSettings,
      gameName: "Updated",
      lockOnNewRound: true,
    };
    const directSettings = gameSlice.reducer(menu, setGameSettings(settings));
    expect(directSettings.activeGame.gameSettings).toEqual(settings);

    const updatedSettings = gameSlice.reducer(
      menu,
      updateGameSettings(settings),
    );
    expect(updatedSettings.activeGame.gameSettings.gameName).toBe("Updated");
    expect(
      updatedSettings.activeGame.rounds[
        updatedSettings.activeGame.rounds.length - 1
      ].isRoundLocked,
    ).toBe(true);
    expect(updatedSettings.burgerMenuOpen).toBe(false);
  });

  test("active game selection keeps the current game when the requested id is missing", () => {
    const otherGame = { ...gameMock, gameId: "other-game" };
    const state = {
      ...gameInitialState,
      games: [...gameInitialState.games, otherGame],
    };
    const switched = gameSlice.reducer(state, setActiveGame(otherGame));
    expect(switched.activeGame.gameId).toBe(otherGame.gameId);

    const unchanged = gameSlice.reducer(
      switched,
      setActiveGame({ ...otherGame, gameId: "missing" }),
    );
    expect(unchanged.activeGame.gameId).toBe(otherGame.gameId);
  });

  test("delete and copy actions update the active game and saved games", () => {
    const playerId = String(gameInitialState.activeGame.playerIds[0]);
    const marked = gameSlice.reducer(
      gameInitialState,
      setDeletePlayer(playerId),
    );
    expect(marked.activeGame.activeDrawer).toBe("deletePlayer");
    expect(marked.activeGame.playerId).toBe(playerId);

    const drawer = gameSlice.reducer(marked, setActiveDrawer("showPlayers"));
    expect(drawer.activeGame.activeDrawer).toBe("showPlayers");
    const deleteGame = gameSlice.reducer(drawer, setDeleteGame());
    expect(deleteGame.activeGame.gameIdToRemove).toBe(
      gameInitialState.activeGame.gameId,
    );

    const copied = gameSlice.reducer(gameInitialState, copyGameToNewGame());
    expect(copied.games).toHaveLength(gameInitialState.games.length + 1);
    expect(copied.activeGame.copiedFrom).toBe(
      gameInitialState.activeGame.gameId,
    );
    const copiedAgain = gameSlice.reducer(copied, copyGameToNewGame());
    expect(copiedAgain.activeGame.copiedFrom).toBe(copied.activeGame.gameId);
    expect(copiedAgain.activeGame.gameSettings.gameName).toBe(
      "GameOne - copy (1) - copy (1)",
    );

    const removed = gameSlice.reducer(
      copied,
      removeGameById(copied.activeGame.gameId),
    );
    expect(removed.activeGame.gameId).toBe(gameMock.gameId);
  });

  test("game creation and player removal update active and saved games", () => {
    const created = gameSlice.reducer(
      gameInitialState,
      createGameAction({
        gameName: "Created",
        calcScoreBy: null,
        scoreToWin: 30,
        players: playersMock.slice(0, 2),
      }),
    );
    expect(created.activeGame.gameSettings.gameName).toBe("Created");
    expect(created.games).toHaveLength(gameInitialState.games.length + 1);

    const playerId = String(created.activeGame.playerIds[0]);
    const removedPlayer = gameSlice.reducer(
      created,
      removeOnePlayerAction(playerId),
    );
    expect(removedPlayer.activeGame.playerIds).not.toContain(playerId);
    expect(removedPlayer.activeGame.playerId).toBeUndefined();
    expect(removedPlayer.activeGame.activeDrawer).toBe("showPlayers");
  });

  test("updating settings leaves earlier rounds unlocked state unchanged", () => {
    const state = gameSlice.reducer(gameInitialState, addOneRound());
    const firstRoundId = state.activeGame.rounds[0].roundId;
    const updated = gameSlice.reducer(
      state,
      updateGameSettings({
        ...state.activeGame.gameSettings,
        lockOnNewRound: true,
      }),
    );

    expect(updated.activeGame.rounds[0].roundId).toBe(firstRoundId);
    expect(updated.activeGame.rounds[0].isRoundLocked).toBeUndefined();
    expect(updated.activeGame.rounds[1].isRoundLocked).toBe(true);
  });

  test("selectors expose game, round, player, and score data", () => {
    const roundId = gameInitialState.activeGame.rounds[0].roundId;
    const gameId = gameInitialState.activeGame.gameId;

    expect(selectMenuOpen(rootState)).toBe(false);
    expect(selectIsDemoGame(rootState)).toBe(true);
    expect(selectAllRounds(rootState)).toEqual(
      gameInitialState.activeGame.rounds,
    );
    expect(selectTotalRounds(rootState)).toBe(1);
    expect(selectPlayerId(rootState)).toBeUndefined();
    expect(selectPlayerIds(rootState)).toEqual(
      gameInitialState.activeGame.playerIds,
    );
    expect(selectGameFinished(rootState)).toBe(false);
    expect(selectPlayerSize(rootState)).toBeUndefined();
    expect(selectScoreboardOpen(rootState)).toBeUndefined();
    expect(selectSlideRound(rootState)).toBeUndefined();
    expect(selectGameName(rootState)).toBe("GameOne");
    expect(selectActiveGame(rootState)).toBe(gameInitialState.activeGame);
    expect(selectAllGameIds(rootState)).toEqual([]);
    expect(selectActiveGameId(rootState)).toBe(gameId);
    expect(selectActiveGameLockRound(rootState)).toBeUndefined();
    expect(selectRoundById(roundId)(rootState)?.roundId).toBe(roundId);
    expect(selectSpecificRound(roundId)(rootState)?.roundId).toBe(roundId);
    expect(selectRoundsOrderByCreatedASC(rootState)).toEqual([roundId]);
    expect(selectRoundsOrderByCreatedDESC(rootState)).toEqual([roundId]);
    expect(selectScoreByPlayer(rootState)).toHaveLength(playersMock.length);
    expect(selectSortedScoreByPlayer(rootState)).toHaveLength(
      playersMock.length,
    );
    expect(selectPlayersProfile(rootState)).toHaveLength(playersMock.length);
    expect(selectByGameId(gameId)(rootState)?.gameId).toBe(gameId);
    expect(selectByGameId("missing")(rootState)).toBeUndefined();
    expect(selectActiveDrawer(rootState)).toBeUndefined();
  });
});
