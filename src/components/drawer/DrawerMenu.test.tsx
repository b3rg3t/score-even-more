// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { DrawerMenu } from "./DrawerMenu";
import { setupComponentTest } from "../componentTestUtils";

describe("DrawerMenu", () => {
  setupComponentTest();

  test("DrawerMenu closes, drags, and handles outside clicks", () => {
    const setDisplayModal = vi.fn();
    const onDragOffsetChange = vi.fn();
    const { container } = render(
      <DrawerMenu
        displayModal
        setDisplayModal={setDisplayModal}
        onDragOffsetChange={onDragOffsetChange}
        header="Menu"
      >
        <span>Drawer content</span>
      </DrawerMenu>,
    );

    fireEvent.click(screen.getByTitle("Close"));
    expect(setDisplayModal).toHaveBeenCalledWith(false);

    const handle = container.querySelector(".drawer__dragHandle");
    expect(handle).not.toBeNull();
    fireEvent.pointerDown(handle!, { button: 0, clientY: 10, pointerId: 1 });
    fireEvent.pointerMove(handle!, { clientY: 120 });
    fireEvent.pointerUp(handle!, { clientY: 120 });
    expect(onDragOffsetChange).toHaveBeenCalled();

    fireEvent.click(document.body, { target: document.body });
  });
});
