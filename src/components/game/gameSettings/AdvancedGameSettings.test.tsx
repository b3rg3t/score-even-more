// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { useForm } from "react-hook-form";
import { type ICreateGameExtended } from "../../../models/interface/ICreateGame";
import { AdvancedGameSettings } from "./AdvancedGameSettings";
import { setupComponentTest } from "../../componentTestUtils";

describe("AdvancedGameSettings", () => {
  setupComponentTest();

  test("renders its numeric settings", () => {
    const Harness = () => {
      const { register, control } = useForm<ICreateGameExtended>();
      return <AdvancedGameSettings register={register} control={control} />;
    };
    render(<Harness />);
    expect(screen.getAllByRole("spinbutton")).toHaveLength(5);
  });
});
