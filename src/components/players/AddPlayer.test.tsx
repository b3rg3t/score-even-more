// @vitest-environment jsdom
import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { AddPlayer } from "./AddPlayer";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("AddPlayer", () => {
  setupComponentTest();

  test("AddPlayer opens, submits, and closes its form", async () => {
    const { container } = renderWithStore(<AddPlayer />);

    fireEvent.click(container.querySelector("button")!);
    const input = screen.getByPlaceholderText("Name..");
    fireEvent.change(input, { target: { value: "New player" } });
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => {
      expect(container.querySelector("form")).toBeNull();
    });
  });
});
