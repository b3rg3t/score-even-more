// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { gameInitialState } from "../../../store/reducers/game/gameInitialState";
import { playersMock } from "../../../__mocks__/data/PlayersMock";
import { RoundForm } from "./RoundForm";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("RoundForm", () => {
  setupComponentTest();

  test("RoundForm scores, edits, and toggles player decoration", async () => {
    const roundId = gameInitialState.activeGame.rounds[0].roundId;
    const { store } = renderWithStore(
      <RoundForm roundId={roundId} player={playersMock[0]} />,
    );
    fireEvent.click(screen.getByTitle("Increase score"));
    fireEvent.click(
      screen.getByTitle(`Toggle devil horns for ${playersMock[0].name}`),
    );

    expect(
      store.getState().game.activeGame.rounds[0].score?.[
        playersMock[0].playerId
      ],
    ).toBe(1);
    expect(
      store.getState().game.activeGame.rounds[0].devilHorns?.[
        playersMock[0].playerId
      ],
    ).toBe(true);

    fireEvent.click(screen.getByText("1"));
    await new Promise((resolve) => setTimeout(resolve, 110));
    fireEvent.change(screen.getByRole("spinbutton"), {
      target: { value: "5" },
    });
    fireEvent.submit(screen.getByRole("spinbutton").closest("form")!);
    expect(
      store.getState().game.activeGame.rounds[0].score?.[
        playersMock[0].playerId
      ],
    ).toBe(5);
  });
});
