// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Divider } from "./Divider";
import { setupComponentTest } from "../componentTestUtils";

describe("Divider", () => {
  setupComponentTest();

  test("renders a divider", () => {
    const { container } = render(<Divider />);
    expect(container.firstElementChild).not.toBeNull();
  });
});
