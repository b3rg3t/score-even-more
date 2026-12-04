import { describe, expect, test } from "vitest";
import type { TRound } from "../../models/type/TRound";
import { sortByCreated } from "./SortByCreated";

describe("sortByCreated", () => {
  test("returns a descending copy", () => {
    const rounds: TRound[] = [
      { roundId: "older", round: 1, created: 100 },
      { roundId: "newer", round: 2, created: 300 },
      { roundId: "middle", round: 3, created: 200 },
    ];

    const sorted = sortByCreated(rounds);

    expect(sorted.map((round) => round.roundId)).toEqual([
      "newer",
      "middle",
      "older",
    ]);
    expect(rounds.map((round) => round.roundId)).toEqual([
      "older",
      "newer",
      "middle",
    ]);
  });
});
