// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { UserImage } from "./UserImage";
import { setupComponentTest } from "../componentTestUtils";

describe("UserImage", () => {
  setupComponentTest();

  test("renders image variants", () => {
    const { container, rerender } = render(
      <UserImage icon={undefined} border size={32} />,
    );
    expect(container.firstElementChild).not.toBeNull();
    rerender(<UserImage devilHorns size={40} />);
    expect(container.querySelector(".user-image--devil-horns")).not.toBeNull();
  });
});
