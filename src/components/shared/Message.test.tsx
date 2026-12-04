// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Message } from "./Message";
import { setupComponentTest } from "../componentTestUtils";

describe("Message", () => {
  setupComponentTest();

  test("renders its message", () => {
    render(<Message text="Saved" />);
    expect(screen.getByText("Saved")).toBeTruthy();
  });
});
