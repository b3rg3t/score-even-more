// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { FooterButton } from "./FooterButton";
import { setupComponentTest } from "../componentTestUtils";

describe("FooterButton", () => {
  setupComponentTest();

  test("FooterButton invokes the requested drawer", () => {
    const handelOpenDrawer = vi.fn();
    const { container } = render(
      <FooterButton
        modalType="showPlayers"
        text="Players"
        icon={<span>icon</span>}
        handelOpenDrawer={handelOpenDrawer}
      />,
    );
    fireEvent.click(container.querySelector("button")!);
    expect(handelOpenDrawer).toHaveBeenCalledWith("showPlayers");
  });
});
