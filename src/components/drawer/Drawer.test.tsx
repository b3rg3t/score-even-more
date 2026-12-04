// @vitest-environment jsdom
import { act, render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { createRef } from "react";
import { Drawer, type IDrawerRef } from "./Drawer";
import { setupComponentTest } from "../componentTestUtils";

describe("Drawer", () => {
  setupComponentTest();

  test("Drawer can be opened and closed through its imperative ref", () => {
    const drawerRef = createRef<IDrawerRef>();
    const { container } = render(
      <Drawer ref={drawerRef} header="Imperative drawer">
        <span>Drawer body</span>
      </Drawer>,
    );

    act(() => drawerRef.current?.openDrawer());
    expect(document.body.textContent).toContain("Imperative drawer");
    expect(
      document.body
        .querySelector(".drawer__menu")
        ?.classList.contains("drawer-active"),
    ).toBe(true);

    act(() => drawerRef.current?.closeDrawer());
    expect(
      document.body
        .querySelector(".drawer__menu")
        ?.classList.contains("drawer-active"),
    ).toBe(false);
    expect(container).toBeTruthy();
  });
});
