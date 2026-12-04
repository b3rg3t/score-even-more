// @vitest-environment jsdom
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { EditGameSettings } from "./EditGameSettings";
import { renderWithStore, setupComponentTest } from "../../componentTestUtils";

describe("EditGameSettings", () => {
  setupComponentTest();

  test("EditGameSettings updates settings and supports reset", async () => {
    const { store, container } = renderWithStore(<EditGameSettings />);
    const nameInput = screen.getByRole("textbox");
    fireEvent.change(nameInput, { target: { value: "Updated game" } });
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => {
      expect(store.getState().game.activeGame.gameSettings.gameName).toBe(
        "Updated game",
      );
    });
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(
      "GameOne",
    );
  });
});
