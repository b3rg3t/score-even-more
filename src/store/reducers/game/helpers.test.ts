import { describe, expect, test } from "vitest";
import { TRound } from "../../../models/type/TRound";
import { TPlayer } from "../../../models/type/players/TPlayer";
import {
  calcPositionByScore,
  calcScoreByPlayer,
  calcTotalScore,
  copyGame,
  generateNewGame,
  generateNewRound,
  getDefaultScore,
  updateGameRemovePlayer,
} from "./helpers";
import { gameMock } from "../../../__mocks__/data/GameMock";

const players: TPlayer[] = [
  { playerId: "player-1", name: "Alex" },
  { playerId: "player-2", name: "Sam" },
  { playerId: "player-3", name: "Taylor" },
];

const rounds: TRound[] = [
  {
    roundId: "round-1",
    round: 1,
    created: 1,
    score: { "player-1": 8, "player-2": 3 },
  },
  {
    roundId: "round-2",
    round: 2,
    created: 2,
    score: { "player-1": 2, "player-2": 7, "player-3": 4 },
  },
];

describe("game helpers", () => {
  test("calcTotalScore sums scores across rounds and defaults missing scores to zero", () => {
    expect(calcTotalScore(rounds, players)).toEqual({
      "player-1": 10,
      "player-2": 10,
      "player-3": 4,
    });
  });

  test("calcScoreByPlayer includes player names and icons", () => {
    expect(calcScoreByPlayer(rounds, players)).toEqual([
      { playerId: "player-1", totalScore: 10, name: "Alex", icon: undefined },
      { playerId: "player-2", totalScore: 10, name: "Sam", icon: undefined },
      { playerId: "player-3", totalScore: 4, name: "Taylor", icon: undefined },
    ]);
  });

  test("calcPositionByScore sorts players from highest to lowest total score", () => {
    expect(calcPositionByScore(rounds, players)).toEqual([
      { playerId: "player-1", totalScore: 10, position: 1, name: "Alex" },
      { playerId: "player-2", totalScore: 10, position: 2, name: "Sam" },
      { playerId: "player-3", totalScore: 4, position: 3, name: "Taylor" },
    ]);
  });

  test("generateNewRound initializes each player's score and advances the round number", () => {
    const round = generateNewRound(["player-1", "player-2"], true, 3);

    expect(round).toMatchObject({
      round: 4,
      score: { "player-1": 0, "player-2": 0 },
      isRoundLocked: true,
      isNew: true,
    });
    expect(round.roundId).toBeTruthy();
    expect(round.created).toBeGreaterThan(0);
  });

  test("getDefaultScore creates zero values for each player id", () => {
    expect(getDefaultScore(["player-1", "player-2"])).toEqual({
      "player-1": 0,
      "player-2": 0,
    });
  });

  test("generateNewGame builds a fresh game from the supplied settings and players", () => {
    const game = generateNewGame({
      gameName: "Test game",
      calcScoreBy: null,
      scoreToWin: 50,
      lockOnNewRound: true,
      players: players.slice(0, 2),
    });

    expect(game).toMatchObject({
      playerIds: ["player-1", "player-2"],
      gameFinished: false,
      scoreboardOpen: false,
      gameSettings: {
        gameName: "Test game",
        calcScoreBy: null,
        scoreToWin: 50,
        lockOnNewRound: true,
      },
      rounds: [
        {
          round: 1,
          score: { "player-1": 0, "player-2": 0 },
          isRoundLocked: true,
        },
      ],
    });
    expect(game.gameId).toBeTruthy();
  });

  test("generateNewGame creates an empty-player game when players are omitted", () => {
    const game = generateNewGame({
      gameName: "Solo",
      calcScoreBy: null,
      scoreToWin: null,
    });

    expect(game.playerIds).toEqual([]);
    expect(game.rounds[0].score).toEqual({});
  });

  test("updateGameRemovePlayer removes the player and their scores without mutating the source game", () => {
    const game = {
      ...gameMock,
      playerIds: ["player-1", "player-2"],
      rounds: [
        {
          roundId: "round-1",
          round: 1,
          created: 1,
          score: { "player-1": 0, "player-2": 7 },
        },
      ],
    };

    const updated = updateGameRemovePlayer(game, "player-1");

    expect(updated.playerIds).toEqual(["player-2"]);
    expect(updated.rounds[0].score).toEqual({ "player-2": 7 });
    expect(game.rounds[0].score?.["player-1"]).toBe(0);
  });

  test("updateGameRemovePlayer preserves non-finite scores", () => {
    const game = {
      ...gameMock,
      rounds: [
        {
          roundId: "round-1",
          round: 1,
          created: 1,
          score: { "player-1": Number.POSITIVE_INFINITY },
        },
      ],
    };

    expect(updateGameRemovePlayer(game, "player-1").rounds[0].score).toEqual({
      "player-1": Number.POSITIVE_INFINITY,
    });
  });

  test("copyGame creates a fresh game and numbers subsequent copies", () => {
    const firstCopy = copyGame(gameMock);
    const nextCopy = copyGame({ ...gameMock, copiedIds: ["copy-1", "copy-2"] });

    expect(firstCopy.gameId).not.toBe(gameMock.gameId);
    expect(firstCopy.copiedFrom).toBe(gameMock.gameId);
    expect(firstCopy.gameSettings.gameName).toBe("GameOne - copy (1)");
    expect(firstCopy.rounds).toHaveLength(1);
    expect(firstCopy.gameFinished).toBe(false);
    expect(nextCopy.gameSettings.gameName).toBe("GameOne - copy (3)");
  });
});
