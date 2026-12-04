// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { gameInitialState } from "../../../store/reducers/game/gameInitialState";
import { playersMock } from "../../../__mocks__/data/PlayersMock";
import { RoundInput } from "./RoundInput";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("RoundInput", () => {
  setupComponentTest();

  test("submits the score and closes the input", () => {
    const onCloseInput = vi.fn();
    renderWithStore(
      <RoundInput
        score={10}
        roundId={gameInitialState.activeGame.rounds[0]?.roundId ?? "round"}
        playerId={playersMock[0].playerId}
        inputWidth={50}
        onCloseInput={onCloseInput}
      />,
    );
    const input = screen.getByRole("spinbutton");
    fireEvent.change(input, { target: { value: "25" } });
    fireEvent.submit(input.closest("form")!);
    expect(onCloseInput).toHaveBeenCalled();
  });
});
