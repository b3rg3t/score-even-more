// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { ModalDeleteGame } from "./ModalDeleteGame";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("ModalDeleteGame", () => {
  setupComponentTest();

  test("delete-game modal confirms and closes through its ref", () => {
    const closeDrawer = vi.fn();
    const modalRef = { current: { openDrawer: vi.fn(), closeDrawer } };
    const { store } = renderWithStore(<ModalDeleteGame modalRef={modalRef} />);
    fireEvent.click(screen.getByRole("button", { name: "Remove game" }));

    expect(store.getState().game.games).toHaveLength(0);
    expect(closeDrawer).toHaveBeenCalledOnce();
  });
});
