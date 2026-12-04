// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { playersMock } from "../../../__mocks__/data/PlayersMock";
import { GameSettings } from "./GameSettings";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("GameSettings", () => {
  setupComponentTest();

  test("GameSettings renders player selection and editable settings", () => {
    const { store } = renderWithStore(<GameSettings />);
    expect(screen.getByText("Game players")).toBeTruthy();
    expect(screen.getByRole("textbox")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Update" })).toBeTruthy();

    fireEvent.click(screen.getAllByTitle("Remove player")[0]);
    expect(store.getState().game.activeGame.playerIds).toHaveLength(
      playersMock.length - 1,
    );
  });
});
