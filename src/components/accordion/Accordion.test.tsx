// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { Accordion } from "./Accordion";
import { setupComponentTest } from "../componentTestUtils";

describe("Accordion", () => {
  setupComponentTest();

  test("renders its content when open", () => {
    render(
      <Accordion id="test-accordion" title="Details" defaultOpen>
        <span>Accordion content</span>
      </Accordion>,
    );
    expect(screen.getByText("Accordion content")).toBeTruthy();
  });
});
