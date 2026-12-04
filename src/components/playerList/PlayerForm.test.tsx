// @vitest-environment jsdom
import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { PlayerForm } from "./PlayerForm";
import { renderWithStore, setupComponentTest } from "../componentTestUtils";

describe("PlayerForm", () => {
  setupComponentTest();

  test("player edit form dispatches an updated name", () => {
    const { store } = renderWithStore(
      <PlayerForm {...playersMock[0]} setEditPlayer={vi.fn()} />,
    );
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Renamed" },
    });
    fireEvent.submit(screen.getByRole("textbox").closest("form")!);

    expect(
      store.getState().players.entities[playersMock[0].playerId]?.name,
    ).toBe("Renamed");
  });
});
