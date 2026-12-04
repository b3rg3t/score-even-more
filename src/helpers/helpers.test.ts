import { describe, expect, test, vi } from "vitest";
import { getRandomNumber } from "./GetRandomNumber";
import { formatString } from "./stringFormat";

describe("helpers", () => {
  test("getRandomNumber includes zero and the maximum", () => {
    const random = vi.spyOn(Math, "random");

    random.mockReturnValueOnce(0);
    expect(getRandomNumber(10)).toBe(0);

    random.mockReturnValueOnce(0.999999);
    expect(getRandomNumber(10)).toBe(10);

    random.mockRestore();
  });

  test("formatString replaces supplied arguments and preserves missing placeholders", () => {
    expect(formatString("Hello {0}, you have {1}", "Alex", "3")).toBe(
      "Hello Alex, you have 3",
    );
    expect(formatString("Missing {0}", "Alex")).toBe("Missing Alex");
    expect(formatString("Missing {1}", "Alex")).toBe("Missing {1}");
  });
});
