// @vitest-environment jsdom
import { fireEvent, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { gameInitialState } from "../../../store/reducers/game/gameInitialState";
import { NewRoundButton } from "./NewRoundButton";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("NewRoundButton", () => {
  setupComponentTest();

  test("dispatches a new round", () => {
    const { store, container } = renderWithStore(<NewRoundButton />);
    const newRoundButton = within(container).getByTitle("New round");
    fireEvent.click(newRoundButton);
    expect(store.getState().game.activeGame.rounds.length).toBeGreaterThan(
      gameInitialState.activeGame.rounds.length,
    );
  });
});
