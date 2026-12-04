// @vitest-environment jsdom
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { playersMock } from "../../__mocks__/data/PlayersMock";
import { ActivePlayerList } from "./ActivePlayerList";
import { setupComponentTest } from "../componentTestUtils";

describe("ActivePlayerList", () => {
  setupComponentTest();

  test("ActivePlayerList removes and reorders players", () => {
    const onRemovePlayer = vi.fn();
    const onReorderPlayers = vi.fn();
    const { container } = render(
      <ActivePlayerList
        playerList={playersMock}
        onRemovePlayer={onRemovePlayer}
        onReorderPlayers={onReorderPlayers}
      />,
    );

    fireEvent.click(container.querySelector("button")!);
    expect(onRemovePlayer).toHaveBeenCalledWith(playersMock[0].playerId);

    const items = container.querySelectorAll("li");
    fireEvent.dragStart(items[0], {
      dataTransfer: {
        effectAllowed: "",
        setData: vi.fn(),
      },
    });
    fireEvent.dragOver(items[1], {
      preventDefault: vi.fn(),
      dataTransfer: { dropEffect: "" },
    });
    fireEvent.drop(items[1], {
      preventDefault: vi.fn(),
      dataTransfer: { getData: () => playersMock[0].playerId },
    });
    expect(onReorderPlayers).toHaveBeenCalled();
  });
});
