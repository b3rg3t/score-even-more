// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Portal } from "./Portal";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("Portal", () => {
  setupComponentTest();

  test("Portal toggles its menu state", () => {
    renderWithStore(
      <Portal menuHeader="Test menu">
        <span>Portal content</span>
      </Portal>,
    );
    fireEvent.click(screen.getByRole("button", { name: "open menu" }));
    expect(document.body.textContent).toContain("Test menu");
  });
});
