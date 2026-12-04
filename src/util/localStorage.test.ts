import { beforeEach, describe, expect, test, vi } from "vitest";
import { getLocalStorage, setLocalStorage } from "./localStorage";

describe("localStorage helpers", () => {
  beforeEach(() => {
    const values = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: vi.fn((key: string) => values.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => {
        values.set(key, value);
      }),
      removeItem: vi.fn((key: string) => values.delete(key)),
      clear: vi.fn(() => values.clear()),
    });
  });

  test("stores and retrieves typed JSON values", () => {
    setLocalStorage("test-key", { name: "Alex" });

    expect(getLocalStorage<{ name: string }>("test-key")).toEqual({
      name: "Alex",
    });
  });

  test("returns undefined for missing values", () => {
    expect(getLocalStorage("missing")).toBeUndefined();
  });
});
