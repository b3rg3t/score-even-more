// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Provider } from "react-redux";
import { gameInitialState } from "../../../store/reducers/game/gameInitialState";
import { setupStore } from "../../../store/redux/store";
import { RoundItem } from "./RoundItem";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("RoundItem", () => {
  setupComponentTest();

  test("RoundItem toggles historical round locks and supports non-list mode", () => {
    const roundId = gameInitialState.activeGame.rounds[0].roundId;
    const { container, rerender } = renderWithStore(
      <RoundItem roundId={roundId} roundPos={0} isLatestRound={false} />,
    );
    fireEvent.click(screen.getByTitle("Locked"));
    expect(screen.getByTitle("Unlock")).toBeTruthy();

    rerender(
      <Provider store={setupStore()}>
        <RoundItem
          roundId={roundId}
          roundPos={0}
          isLatestRound
          listItem={false}
        />
      </Provider>,
    );
    expect(container.querySelector(":scope > div")).not.toBeNull();
  });
});
