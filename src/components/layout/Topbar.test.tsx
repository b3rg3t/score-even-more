// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Topbar } from "./Topbar";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("Topbar", () => {
  setupComponentTest();

  test("Topbar renders game actions and opens game settings menu", () => {
    const { store } = renderWithStore(<Topbar />);
    fireEvent.click(screen.getByRole("button", { name: "open menu" }));
    expect(screen.getByText("Game players")).toBeTruthy();
    fireEvent.click(screen.getByTitle("Finish game"));
    expect(store.getState().game.activeGame.gameFinished).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "open menu" }));
    fireEvent.click(screen.getAllByRole("button", { name: "Remove game" })[0]);
    expect(document.body.textContent).toContain(
      "Are you sure you want to delete",
    );
  });
});
