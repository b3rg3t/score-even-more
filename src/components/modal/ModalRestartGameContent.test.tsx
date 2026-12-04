// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { ModalRestartGameContent } from "./ModalRestartGameContent";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("ModalRestartGameContent", () => {
  setupComponentTest();

  test("confirms a game restart and closes the drawer", () => {
    const handleRestartGame = vi.fn(),
      handleCloseDrawer = vi.fn();
    renderWithStore(
      <ModalRestartGameContent
        handleRestartGame={handleRestartGame}
        handleCloseDrawer={handleCloseDrawer}
      />,
    );
    fireEvent.click(screen.getByTitle("Restart game"));
    fireEvent.click(screen.getByTitle("Close"));
    expect(handleRestartGame).toHaveBeenCalled();
    expect(handleCloseDrawer).toHaveBeenCalled();
  });
});
