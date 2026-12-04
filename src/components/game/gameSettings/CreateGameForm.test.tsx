// @vitest-environment jsdom
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { CreateGame } from "./CreateGameForm";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("CreateGameForm", () => {
  setupComponentTest();

  test("CreateGame renders validation and reset controls", async () => {
    const { container } = renderWithStore(<CreateGame />);
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => {
      expect(screen.getByText("This field is required")).toBeTruthy();
    });
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  });

  test("CreateGame creates a game with selected players", async () => {
    const callbackFunc = vi.fn();
    const { store, container } = renderWithStore(
      <CreateGame callBackFunction={callbackFunc} />,
    );
    fireEvent.change(screen.getByPlaceholderText("Lord of the rings..."), {
      target: { value: "New table" },
    });
    const playerSelect = screen.getByRole("combobox");
    fireEvent.keyDown(playerSelect, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.keyDown(playerSelect, { key: "Enter", code: "Enter" });
    fireEvent.mouseDown(container.querySelector(".select-player__control")!, {
      button: 0,
    });
    fireEvent.click(
      screen.getByText("Bot", { selector: ".select-player__option" }),
    );
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => {
      expect(callbackFunc).toHaveBeenCalledOnce();
    });
    expect(store.getState().game.activeGame.gameSettings.gameName).toBe(
      "New table",
    );
    expect(store.getState().game.activeGame.playerIds).toHaveLength(2);
  });
});
