// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Counter } from "./Counter";
import { setupComponentTest } from "../../componentTestUtils";

describe("Counter", () => {
  setupComponentTest();

  test("counter handles empty and grouped tallies", () => {
    const { container, rerender } = render(<Counter value={0} />);
    expect(container.querySelectorAll(".counter__group")).toHaveLength(0);

    rerender(<Counter value={11} />);
    expect(container.querySelectorAll(".counter__group")).toHaveLength(3);
    expect(container.querySelectorAll(".counter__stroke--slash")).toHaveLength(
      2,
    );
  });
});
