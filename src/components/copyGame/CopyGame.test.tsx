// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { CopyGame } from "./CopyGame";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("CopyGame", () => {
  setupComponentTest();

  test("copy game invokes its callback", () => {
    const callbackFunc = vi.fn();
    renderWithStore(<CopyGame callbackFunc={callbackFunc} />);
    fireEvent.click(screen.getByRole("button", { name: /copy game/i }));
    expect(callbackFunc).toHaveBeenCalledOnce();
  });
});
